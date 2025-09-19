import type { Config } from "tailwindcss";
import plugin from 'tailwindcss/plugin';

const config: Config = {
  mode: 'jit',
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    extend: {
      colors: {
        main: '#99A9FF',
        mainAccent: '#3D5AFE',
        secondary: '#FF80A9',
        primary: '#3D5AFE',
        whiteGreen: '#B8FF9F',
        secondaryAccent: '#F50057',
        overlay: 'rgba(0,0,0,0.8)',
        bg: '#daf5f0',
        text: '#000',
        border: '#000',
        darkBg: '#0f3730',
        darkText: '#eeefe9',
        darkBorder: '#000',
        textBorder: '#000',
        red: {
          DEFAULT: 'red',
          400: '#FC8181',
          500: '#F56565',
        },
        yellow: {
          DEFAULT: 'yellow',
          400: '#F6E05E',
          500: '#ECC94B',
        },
        green: {
          DEFAULT: 'green',
          400: '#68D391',
          500: '#48BB78',
        },
      },
      width: {
        '41': '10.25rem', 
      },
      grayscale: {
        50: '50%',
      },
      borderRadius: {
        base: '5px',
      },
      boxShadow: {
        light: '4px 4px 0px 0px #000',
        dark: '4px 4px 0px 0px #000',
      },
      translate: {
        boxShadowX: '4px',
        boxShadowY: '4px',
        reverseBoxShadowX: '-4px',
        reverseBoxShadowY: '-4px',
      },
      fontFamily: {
        'sans': ['Public Sans', 'sans-serif'],
        'righteous': ['Righteous', 'sans-serif'],
        'ibm-plex-mono': ['"IBM Plex Mono"', 'monospace'],
        'dm-sans': ['"DM Sans"', 'sans-serif'],
      },
      fontWeight: {
        base: '500',
        heading: '700',
      },
      margin: {
        '51': '206px',
      },
      backgroundImage: {
        'dot-pattern': 'radial-gradient(circle, black 1px, transparent 1px)',
      },
      backgroundSize: {
        'dot-pattern': '20px 20px',
      },
      textShadow: {
        default: '1px 1px 0 rgba(0, 0, 0, 0.5)',
      },
      textStroke: {
        default: '1px #000', 
      },
      keyframes: {
        pulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
      },
      animation: {
        pulse: 'pulse 1.5s ease-in-out infinite',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    function({ addUtilities }) {
      const newUtilities = {
        '.text-stroke': {
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-image': 'linear-gradient(black, black)', 
          'background-clip': 'text',
        },
      };
      addUtilities(newUtilities, ['responsive', 'hover']);
    },
    plugin(function ({ addUtilities }) {
      const newUtilities = {
        '.bg-pattern-grid': {
          backgroundImage: 'linear-gradient(to right, #e5e7eb 1px, transparent 1px), linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        },
        '.bg-pattern-stripes': {
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, #e5e7eb 10px, #e5e7eb 20px)',
        },
        '.bg-pattern-dots': {
          backgroundImage: 'radial-gradient(#000000 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        },
        '.bg-pattern-checkers': {
          backgroundImage:
            'linear-gradient(45deg, #f0f0f0 25%, transparent 25%), ' +
            'linear-gradient(-45deg, #f0f0f0 25%, transparent 25%), ' +
            'linear-gradient(45deg, transparent 75%, #f0f0f0 75%), ' +
            'linear-gradient(-45deg, transparent 75%, #f0f0f0 75%)',
          backgroundSize: '40px 40px',
          backgroundPosition: '0 0, 0 20px, 20px -20px, -20px 0px',
        },
        '.bg-pattern-graph': {
          backgroundImage:
            'linear-gradient(to right, #e5e7eb 1px, transparent 1px), ' +
            'linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        },
        '.bg-pattern-dot-grid': {
          backgroundImage:
            'radial-gradient(#000 3px, transparent 3px), radial-gradient(#000 3px, transparent 3px)',
          backgroundSize: '30px 30px',
          backgroundPosition: '0 0, 15px 15px',
        },
        
        '.bg-pattern-bold-stripes': {
          backgroundImage: 'repeating-linear-gradient(90deg, #000, #000 10px, transparent 10px, transparent 50px)',
          backgroundSize: '60px 60px',
        },

        '.bg-pattern-zigzag': {
          backgroundImage: 'linear-gradient(135deg, #000 25%, transparent 25%), linear-gradient(225deg, #000 25%, transparent 25%), linear-gradient(315deg, #000 25%, transparent 25%), linear-gradient(45deg, #000 25%, transparent 25%)',
          backgroundPosition: '10px 0, 10px 0, 0 0, 0 0',
          backgroundSize: '20px 20px',
        },

        '.bg-pattern-triangles': {
          backgroundImage: 'linear-gradient(45deg, #000 50%, transparent 50%)',
          backgroundSize: '10px 10px',
        },

        '.bg-pattern-crosses': {
          backgroundImage: 'radial-gradient(circle, transparent 20%, #000 20%, #000 30%, transparent 30%, transparent 70%, #000 70%, #000 80%, transparent 80%)',
          backgroundSize: '20px 20px',
        },

        '.bg-pattern-squares': {
          backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(to right, #000 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        },

        '.bg-pattern-diamonds': {
          backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(-45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)',
          backgroundSize: '20px 20px',
        },

        '.bg-pattern-bricks': {
          backgroundImage: 'linear-gradient(#000 2px, transparent 2px), linear-gradient(90deg, #000 2px, transparent 2px), linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
          backgroundSize: '40px 40px, 40px 40px, 20px 20px, 20px 20px',
          backgroundPosition: '-2px -2px, -2px -2px, -1px -1px, -1px -1px',
        },

        '.bg-pattern-cubes': {
          backgroundImage: 'linear-gradient(30deg, #000 12%, transparent 12.5%, transparent 87%, #000 87.5%, #000), linear-gradient(150deg, #000 12%, transparent 12.5%, transparent 87%, #000 87.5%, #000), linear-gradient(30deg, #000 12%, transparent 12.5%, transparent 87%, #000 87.5%, #000), linear-gradient(150deg, #000 12%, transparent 12.5%, transparent 87%, #000 87.5%, #000), linear-gradient(60deg, #000 25%, transparent 25.5%, transparent 75%, #000 75%, #000), linear-gradient(60deg, #000 25%, transparent 25.5%, transparent 75%, #000 75%, #000)',
          backgroundSize: '40px 70px',
          backgroundPosition: '0 0, 0 0, 20px 35px, 20px 35px, 0 0, 20px 35px',
        },
      };
      addUtilities(newUtilities);
    }),
  ],
};

export default config;