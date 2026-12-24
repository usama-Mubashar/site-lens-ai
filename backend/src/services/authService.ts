import { randomBytes, scrypt as nodeScrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import jwt from 'jsonwebtoken';
import { dbManager, prisma } from '../config/database.js';
import { env } from '../config/env.js';
import type { LoginInput, RegisterInput, ForgotPasswordInput } from '../validators/authValidators.js';

const scrypt = promisify(nodeScrypt);
const INVALID_CREDENTIALS = 'Invalid email or password';

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
}

export interface AuthResult {
  user: SessionUser;
  token: string;
}

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString('hex');
  const derivedKey = (await scrypt(password, salt, 64)) as Buffer;
  return `${salt}:${derivedKey.toString('hex')}`;
}

async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  const [salt, key] = storedHash.split(':');
  if (!salt || !key) return false;
  const expected = Buffer.from(key, 'hex');
  const actual = (await scrypt(password, salt, expected.length)) as Buffer;
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

function toSessionUser(user: { id: string; email: string; name: string | null; role: 'USER' | 'ADMIN' }): SessionUser {
  return { id: user.id, email: user.email, name: user.name ?? '', role: user.role };
}

export const authService = {
  getStatus() {
    return {
      database: dbManager.getStatus(),
      googleOAuth: {
        configured: Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET),
        clientIdConfigured: Boolean(env.GOOGLE_CLIENT_ID),
        clientSecretConfigured: Boolean(env.GOOGLE_CLIENT_SECRET),
      },
      jwt: {
        configured: Boolean(env.JWT_SECRET && env.JWT_SECRET.length >= 32),
        expiresIn: env.JWT_EXPIRES_IN,
      },
      demoModeAvailable: env.NODE_ENV !== 'production',
    };
  },

  async login(input: LoginInput): Promise<AuthResult> {
    const user = await prisma.user.findUnique({ where: { email: input.email.toLowerCase() } });
    const valid = user?.passwordHash ? await verifyPassword(input.password, user.passwordHash) : false;
    if (!valid || !user) throw new Error(INVALID_CREDENTIALS);

    const sessionUser = toSessionUser(user);
    const token = jwt.sign(
      { email: sessionUser.email, name: sessionUser.name, role: sessionUser.role },
      env.JWT_SECRET,
      { subject: sessionUser.id, expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'] },
    );
    return { user: sessionUser, token };
  },

  async register(input: RegisterInput): Promise<SessionUser> {
    const email = input.email.toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw new Error('Unable to create account with those details');

    const user = await prisma.user.create({
      data: { email, name: input.name.trim(), passwordHash: await hashPassword(input.password) },
    });
    return toSessionUser(user);
  },

  async forgotPassword(_input: ForgotPasswordInput) {
    return { message: 'If an account exists for that email, password reset instructions will be sent.' };
  },
};
