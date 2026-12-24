import React from 'react';
import { Logo } from './Logo';

export const BrandPanel: React.FC = () => (
  <aside className="brand-panel items-center justify-center" aria-label="SiteLens">
    <div className="entrance">
      <Logo size="lg" animated />
    </div>
  </aside>
);
