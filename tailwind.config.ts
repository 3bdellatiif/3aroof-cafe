import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        bg: '#161513',
        deep: '#12110f',
        card: '#1c1a18',
        raised: '#262421',
        ink: '#efe9de',
        ink2: '#aaa398',
        ink3: '#8a847a',
        accent: '#d4a04a',
        ok: '#4cc38a',
      },
      fontFamily: { sans: ['"Readex Pro"', 'system-ui', 'sans-serif'] },
      transitionTimingFunction: { DEFAULT: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
}
