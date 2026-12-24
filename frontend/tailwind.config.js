/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#F8FAFC', // Slate 50
          subtle: '#F1F5F9',  // Slate 100
        },
        surface: {
          DEFAULT: '#FFFFFF',
          raised: '#FFFFFF',
          subtle: '#F8FAFC',
          hover: '#F1F5F9',
        },
        brand: {
          DEFAULT: '#0F172A', // Slate 900
          hover: '#1E293B',
          accent: '#4F46E5',  // Indigo 600
          'accent-hover': '#4338CA',
          'accent-subtle': '#EEF2FF',
          'accent-border': '#C7D2FE',
        },
        content: {
          primary: '#0F172A',   // Slate 900
          secondary: '#334155', // Slate 700
          muted: '#64748B',     // Slate 500
          subtle: '#94A3B8',    // Slate 400
        },
        stroke: {
          DEFAULT: '#E2E8F0',   // Slate 200
          subtle: '#F1F5F9',    // Slate 100
          strong: '#CBD5E1',    // Slate 300
          focus: '#4F46E5',
        },
        state: {
          success: '#16A34A',
          'success-bg': '#F0FDF4',
          'success-border': '#BBF7D0',
          warning: '#D97706',
          'warning-bg': '#FFFBEB',
          'warning-border': '#FDE68A',
          error: '#DC2626',
          'error-bg': '#FEF2F2',
          'error-border': '#FECACA',
          info: '#2563EB',
          'info-bg': '#EFF6FF',
          'info-border': '#BFDBFE',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.04)',
        'card': '0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.05)',
        'dropdown': '0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.03)',
        'modal': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.05)',
      }
    },
  },
  plugins: [],
}
