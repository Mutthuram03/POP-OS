module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./js/*.js",
    "./components/*.html"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Deep blue for enterprise trust
        primary: {
          DEFAULT: "#1a365d", // blue-900
          50: "#ebf8ff", // blue-50
          100: "#bee3f8", // blue-100
          500: "#3182ce", // blue-500
          600: "#2c5282", // blue-600
          700: "#2a4365", // blue-700
          800: "#1a365d", // blue-800
          900: "#1a202c", // blue-900
        },
        // Secondary Colors - Teal green for CTAs
        secondary: {
          DEFAULT: "#319795", // teal-600
          50: "#e6fffa", // teal-50
          100: "#b2f5ea", // teal-100
          200: "#81e6d9", // teal-200
          300: "#4fd1c7", // teal-300
          400: "#38b2ac", // teal-400
          500: "#319795", // teal-500
          600: "#2c7a7b", // teal-600
          700: "#285e61", // teal-700
          800: "#234e52", // teal-800
          900: "#1d4044", // teal-900
        },
        // Accent Colors - Strategic yellow for highlights
        accent: {
          DEFAULT: "#ffd700", // yellow-400
          50: "#fffbeb", // yellow-50
          100: "#fef3c7", // yellow-100
          200: "#fde68a", // yellow-200
          300: "#fcd34d", // yellow-300
          400: "#fbbf24", // yellow-400
          500: "#f59e0b", // yellow-500
          600: "#d97706", // yellow-600
          700: "#b45309", // yellow-700
          800: "#92400e", // yellow-800
          900: "#78350f", // yellow-900
        },
        // Background and Surface
        background: "#ffffff", // white
        surface: "#e6fffa", // teal-50
        // Text Colors
        text: {
          primary: "#2d3748", // gray-700
          secondary: "#4a5568", // gray-600
        },
        // Status Colors
        success: "#38a169", // green-500
        warning: "#ed8936", // orange-400
        error: "#e53e3e", // red-500
        // Border Colors
        border: {
          DEFAULT: "#e2e8f0", // gray-200
          light: "#f7fafc", // gray-50
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        jetbrains: ['JetBrains Mono', 'monospace'],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      transitionDuration: {
        '250': '250ms',
      },
      transitionTimingFunction: {
        'smooth': 'ease-in-out',
      },
      boxShadow: {
        'elevation': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      },
      borderWidth: {
        '1': '1px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}