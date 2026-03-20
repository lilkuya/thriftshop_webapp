module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: "#0d0d0f",
        panel: "#111114",
        card: "#121212",
        neon: "#00eaff",
        accentBlue: "#0af",
        accentPurple: "#b07cff",
      },
      fontFamily: {
        'orbitron': ['Orbitron', 'monospace'],
        'inter': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon': '0 0 20px rgba(0, 234, 255, 0.3)',
        'neon-strong': '0 0 30px rgba(0, 234, 255, 0.5)',
        'purple-glow': '0 0 20px rgba(176, 124, 255, 0.3)',
      },
      animation: {
        'pulse-neon': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
};