import type { NextConfig } from 'next';

const config: NextConfig = {
  // The Daily page reads this file when GitHub cannot be reached, so it must ship with the page.
  outputFileTracingIncludes: {
    '/daily': ['./src/data/report.md'],
  },
};

export default config;
