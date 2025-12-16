/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  darkMode: 'class', // Force dark mode logic
  theme: {
    extend: {
      fontFamily: {
        // Font SKPL
        sans: ['"DM Sans"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      colors: {
        // BASE: Dark Gallery Theme (Charcoal Palette)
        charcoal: {
          950: '#121212', // Background Utama (Canvas)
          900: '#1A1A1A', // Sidebar / Surface Level 1
          800: '#252525', // Card / Modal Surface
          700: '#333333', // Border / Divider Halus
          600: '#4D4D4D', // Text Muted
          500: '#666666', // Icons inactive
        },
        // TEXT
        grey: {
          100: '#F3F4F6', // Judul / Teks Utama
          300: '#D1D5DB', // Body text
          400: '#9CA3AF', // Caption / Label
        },
        // ACCENT: Warm Copper / Amber
        copper: {
          400: '#FBBF24', // Light (Focus ring)
          500: '#F59E0B', // Base (Buttons, Active States)
          600: '#D97706', // Hover (Darker Gold)
          900: '#78350F', // Deep Background Tint
        },
        // STATUS (Sesuai SKPL)
        status: {
          concept: '#A855F7', // Purple
          process: '#3B82F6', // Blue
          finished: '#10B981', // Emerald
          sold: '#F59E0B', // Amber
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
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
