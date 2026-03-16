/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  "#eefbf3",
          100: "#d5f5e3",
          200: "#aeeac9",
          300: "#78d8a8",
          400: "#45bf83",
          500: "#1fa362",
          600: "#14834e",
          700: "#116840",
          800: "#105334",
          900: "#0e452c",
        },
        accent: {
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
        },
        dark: {
          900: "#020817",
          800: "#0a1628",
          700: "#0f2040",
          600: "#132952",
          500: "#1a3a6e",
        },
        neon: "#00ff9d",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "slide-up": "slideUp 0.5s ease-out",
        "fade-in": "fadeIn 0.4s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px #00ff9d40, 0 0 10px #00ff9d20" },
          "100%": { boxShadow: "0 0 20px #00ff9d80, 0 0 40px #00ff9d40" },
        },
        slideUp: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(rgba(0,255,157,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,157,0.03) 1px, transparent 1px)",
        "hero-gradient": "radial-gradient(ellipse at top left, #0f2040 0%, #020817 60%)",
      },
    },
  },
  plugins: [],
};
