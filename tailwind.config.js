/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        body: ['VT323', 'monospace'],
      },
      colors: {
        mc: {
          sky: '#6BA3D6',
          skyLight: '#99C2F0',
          skyDark: '#4A7FB5',
          grass: '#5D8C2E',
          grassLight: '#7CBD3A',
          grassDark: '#4A7024',
          dirt: '#866043',
          dirtDark: '#5C4033',
          stone: '#7F7F7F',
          stoneDark: '#555555',
          stoneLight: '#BFBFBF',
          wood: '#A06020',
          woodDark: '#6B4010',
          diamond: '#4AEDD9',
          gold: '#FFD700',
          emerald: '#17DD62',
          redstone: '#FF0000',
          obsidian: '#1A0A2E',
          bedrock: '#1a1a1a',
          gui: '#C6C6C6',
          guiDark: '#8B8B8B',
          guiDarker: '#373737',
          text: '#FFFFFF',
          textDark: '#3F3F3F',
          enchant: '#AA00FF',
        },
      },
      boxShadow: {
        'mc-out': 'inset 2px 2px 0 0 #fff8, inset -2px -2px 0 0 #0006',
        'mc-in': 'inset 2px 2px 0 0 #0006, inset -2px -2px 0 0 #fff4',
        'mc-btn': 'inset 2px 2px 0 0 #9AE050, inset -2px -2px 0 0 #3A6018',
        'mc-text': '2px 2px 0 #3F3F3F, 4px 4px 0 #00000055',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'cloud-drift': 'cloud-drift 40s linear infinite',
        bob: 'bob 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'cloud-drift': {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(calc(100vw + 120%))' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
      backgroundImage: {
        grass: 'linear-gradient(180deg, #7CBD3A 0%, #7CBD3A 50%, #5D8C2E 50%, #5D8C2E 100%)',
        dirt: 'linear-gradient(180deg, #866043 0%, #866043 50%, #5C4033 50%, #5C4033 100%)',
        stone: 'linear-gradient(180deg, #BFBFBF 0%, #BFBFBF 50%, #7F7F7F 50%, #7F7F7F 100%)',
      },
      backgroundSize: {
        block: '16px 16px',
      },
    },
  },
  plugins: [],
}
