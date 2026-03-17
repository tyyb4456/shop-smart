// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
//   theme: {
//     extend: {
//       colors: {
//         // ── Core Palette ──────────────────────────────────────
//         black:    '#111111',
//         plum:     '#381932',
//         milk:     '#FFF3E6',
//         beige:    '#F4EDE4',
//         cyprus:   '#004643',
//         sand:     '#F0EDE5',
//         ocean:    '#2872A1',
//         sky:      '#CBDDE9',

//         // ── Semantic aliases ──────────────────────────────────
//         bg: {
//           DEFAULT: '#111111',
//           surface: '#1A1118',   // slightly plum-tinted dark
//           card:    '#1E1520',
//           hover:   '#241826',
//           border:  '#2E1E2B',
//         },
//         text: {
//           primary:   '#F4EDE4',
//           secondary: '#B8ADB0',
//           muted:     '#6B5E68',
//           inverse:   '#111111',
//         },
//         accent: {
//           DEFAULT: '#381932',
//           light:   '#5C2E52',
//           subtle:  '#2A1226',
//         },
//         success: {
//           DEFAULT: '#004643',
//           light:   '#006B67',
//           bg:      '#001A19',
//           text:    '#5ECFCA',
//         },
//         warning: {
//           DEFAULT: '#B45309',
//           bg:      '#1C0D00',
//           text:    '#FBB040',
//         },
//         danger: {
//           DEFAULT: '#7F1D1D',
//           bg:      '#200808',
//           text:    '#FCA5A5',
//         },
//         info: {
//           DEFAULT: '#2872A1',
//           bg:      '#061824',
//           text:    '#CBDDE9',
//         },
//       },

//       fontFamily: {
//         display: ['"Playfair Display"', 'Georgia', 'serif'],
//         body:    ['"DM Sans"', 'system-ui', 'sans-serif'],
//         mono:    ['"JetBrains Mono"', 'monospace'],
//         label:   ['"DM Sans"', 'sans-serif'],
//       },

//       fontSize: {
//         '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
//       },

//       borderRadius: {
//         'sm':  '6px',
//         DEFAULT: '10px',
//         'lg': '14px',
//         'xl': '20px',
//         '2xl': '28px',
//       },

//       boxShadow: {
//         'card':   '0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
//         'card-lg': '0 4px 16px rgba(0,0,0,0.5)',
//         'plum':   '0 4px 20px rgba(56,25,50,0.5)',
//         'glow':   '0 0 20px rgba(56,25,50,0.4)',
//         'input':  '0 0 0 2px rgba(56,25,50,0.6)',
//         'success':'0 0 12px rgba(0,70,67,0.4)',
//       },

//       backgroundImage: {
//         'plum-gradient':    'linear-gradient(135deg, #381932 0%, #5C2E52 100%)',
//         'dark-gradient':    'linear-gradient(180deg, #1A1118 0%, #111111 100%)',
//         'card-gradient':    'linear-gradient(135deg, #1E1520 0%, #1A1118 100%)',
//         'success-gradient': 'linear-gradient(135deg, #004643 0%, #006B67 100%)',
//       },

//       animation: {
//         'fade-in':       'fadeIn 0.25s ease-out',
//         'fade-up':       'fadeUp 0.3s ease-out',
//         'slide-in-left': 'slideInLeft 0.3s ease-out',
//         'slide-in-right':'slideInRight 0.3s ease-out',
//         'scale-in':      'scaleIn 0.2s ease-out',
//         'pulse-soft':    'pulseSoft 2s ease-in-out infinite',
//         'shimmer':       'shimmer 1.8s linear infinite',
//       },

//       keyframes: {
//         fadeIn: {
//           from: { opacity: '0' },
//           to:   { opacity: '1' },
//         },
//         fadeUp: {
//           from: { opacity: '0', transform: 'translateY(12px)' },
//           to:   { opacity: '1', transform: 'translateY(0)' },
//         },
//         slideInLeft: {
//           from: { opacity: '0', transform: 'translateX(-20px)' },
//           to:   { opacity: '1', transform: 'translateX(0)' },
//         },
//         slideInRight: {
//           from: { opacity: '0', transform: 'translateX(20px)' },
//           to:   { opacity: '1', transform: 'translateX(0)' },
//         },
//         scaleIn: {
//           from: { opacity: '0', transform: 'scale(0.95)' },
//           to:   { opacity: '1', transform: 'scale(1)' },
//         },
//         pulseSoft: {
//           '0%, 100%': { opacity: '1' },
//           '50%': { opacity: '0.6' },
//         },
//         shimmer: {
//           from: { backgroundPosition: '-400px 0' },
//           to:   { backgroundPosition: '400px 0' },
//         },
//       },

//       transitionTimingFunction: {
//         'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
//       },
//     },
//   },
//   plugins: [],
// }