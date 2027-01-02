import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{astro,html,js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#FAF8F4',
          warm: '#F3EFE7',
          card: '#FFFFFF',
        },
        line: {
          DEFAULT: '#E6DFD3',
          strong: '#D6CCB9',
        },
        ink: {
          DEFAULT: '#1C1917',
          muted: '#57534E',
          subtle: '#78716C',
        },
        accent: {
          DEFAULT: '#D95B26',
          hover: '#B84718',
          soft: '#FFF2EB',
        },
      },
      fontFamily: {
        serif: ['"Source Han Serif SC"', '"Noto Serif SC"', '"Songti SC"', '"STSong"', '"SimSun"', 'Georgia', 'serif'],
        sans: ['var(--font-geist-sans)', '"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        editorial: '0 14px 40px -24px rgba(28, 25, 23, 0.22)',
        card: '0 8px 28px -20px rgba(28, 25, 23, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
