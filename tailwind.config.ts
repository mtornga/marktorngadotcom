import type { Config } from "tailwindcss";
import typography from '@tailwindcss/typography';

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Technical Broadsheet archival tokens
        paper: '#F6F4EE',
        'paper-subtle': '#EFECE3',
        surface: '#FDFCF9',
        ink: '#0A1633',
        'ink-muted': '#475468',
        'ink-faint': '#6E7B8F',
        rule: '#D6D1C4',

        // Workstream 01 — #15 Tottori dunes (mezzotint): Slate Navy + Warm Brass (zero alert red/orange)
        'ai-950': '#1A2B4A',
        'ai-700': '#2E4B72',
        'ai-400': '#476285',
        'ai-200': '#CCA371',
        'ai-accent': '#2E4B72',
        'ai-brass': '#A9733F',

        // Workstream 02 — #11 Low tide (wave lines): Institutional Civic Teal
        'civic-100': '#C8D5C7',
        'civic-200': '#86B1AC',
        'civic-400': '#3E767E',
        'civic-600': '#173C4A',
        'civic-accent': '#173C4A',

        // Workstream 03 — #10 Kelp forest (fluted glass): Outdoor Pine + Lichen
        'deer-950': '#08130F',
        'deer-800': '#15332F',
        'deer-500': '#51664D',
        'deer-300': '#A5A36E',
        'deer-100': '#E3D7A4',

        // Compatibility aliases so preserved talk/demo pages inherit Broadsheet styling cleanly
        'neo-bg': '#F6F4EE',
        'neo-surface': '#FDFCF9',
        'neo-primary': '#1A2B4A',
        'neo-secondary': '#C8D5C7',
        'neo-accent': '#3E767E',
        'neo-text': '#0A1633',
        'neo-border': '#D6D1C4',
      },
      fontFamily: {
        heading: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        sheet: '0 1px 2px rgba(10, 22, 51, 0.06)',
        'sheet-hover': '0 4px 14px rgba(10, 22, 51, 0.08)',
        neo: '0 1px 2px rgba(10, 22, 51, 0.06)',
        'neo-sm': '0 1px 2px rgba(10, 22, 51, 0.05)',
        'neo-lg': '0 6px 18px rgba(10, 22, 51, 0.08)',
        'neo-hover': '0 4px 12px rgba(10, 22, 51, 0.08)',
      },
      borderWidth: {
        neo: '1px',
        'neo-thick': '2px',
      },
      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': '#1D293D',
            '--tw-prose-headings': '#0A1633',
            '--tw-prose-links': '#2E4B72',
            '--tw-prose-bold': '#0A1633',
            '--tw-prose-code': '#0A1633',
            '--tw-prose-pre-bg': '#0A1633',
            '--tw-prose-pre-code': '#F6F4EE',
            '--tw-prose-th-borders': '#0A1633',
            '--tw-prose-td-borders': '#D6D1C4',
            maxWidth: 'none',
            color: 'var(--tw-prose-body)',
            fontSize: '1.0625rem',
            lineHeight: '1.75',
            fontFamily: 'var(--font-inter)',
            h1: {
              fontFamily: 'var(--font-space-grotesk)',
              fontWeight: '700',
              letterSpacing: '-0.025em',
              color: 'var(--tw-prose-headings)',
            },
            h2: {
              fontFamily: 'var(--font-space-grotesk)',
              fontWeight: '700',
              letterSpacing: '-0.02em',
              color: 'var(--tw-prose-headings)',
              borderBottom: '1px solid #D6D1C4',
              paddingBottom: '0.35rem',
            },
            h3: {
              fontFamily: 'var(--font-space-grotesk)',
              fontWeight: '700',
              letterSpacing: '-0.015em',
              color: 'var(--tw-prose-headings)',
            },
            a: {
              color: 'var(--tw-prose-links)',
              textDecoration: 'underline',
              textDecorationThickness: '1.5px',
              textUnderlineOffset: '3px',
              fontWeight: '600',
              '&:hover': {
                color: '#3E767E',
              },
            },
            code: {
              fontFamily: 'var(--font-jetbrains-mono)',
              color: '#0A1633',
              fontWeight: '500',
              fontSize: '0.875em',
              backgroundColor: '#EFECE3',
              padding: '0.15rem 0.4rem',
              borderRadius: '2px',
              border: '1px solid #D6D1C4',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
            pre: {
              fontFamily: 'var(--font-jetbrains-mono)',
              backgroundColor: '#0A1633',
              color: '#F6F4EE',
              border: '1px solid #2E4B72',
              borderRadius: '2px',
              padding: '1.25rem',
              fontSize: '0.875rem',
            },
            'pre code': {
              backgroundColor: 'transparent',
              border: 'none',
              padding: '0',
              color: '#F6F4EE',
            },
            table: {
              fontSize: '0.9375rem',
            },
            th: {
              fontFamily: 'var(--font-jetbrains-mono)',
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: '#0A1633',
            },
            blockquote: {
              borderLeftColor: '#3E767E',
              borderLeftWidth: '3px',
              backgroundColor: '#EFECE3',
              padding: '0.75rem 1.25rem',
              fontStyle: 'normal',
              color: '#1D293D',
            },
          },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
