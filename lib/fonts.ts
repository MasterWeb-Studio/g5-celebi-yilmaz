import { Fraunces, Inter } from 'next/font/google';

// Bu dosya scaffolder tarafından üretilir — elle düzenleme.

export const headingFont = Fraunces({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ["600"],
  display: 'swap',
});

export const bodyFont = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ["400"],
  display: 'swap',
});
