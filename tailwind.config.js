/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        'deep-navy': '#041C2C',
        'dark-blue': '#0C2030',
        'mid-blue': '#243D4F',
        'brand-blue': '#1B6392',
        'light-blue': '#397195',
        'deep-sea': '#0E2B3C',
        'soft-white': '#F8F9FA',
        'body-gray': '#4A4A4A',
        'success-green': '#22C55E',
        'warning-amber': '#F59E0B',
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        'card': '0 8px 32px rgba(0,0,0,0.15)',
        'card-hover': '0 12px 48px rgba(0,0,0,0.2)',
        'glow': '0 0 40px rgba(27,99,146,0.3)',
        'subtle': '0 2px 8px rgba(0,0,0,0.06)',
        'whatsapp': '0 4px 16px rgba(34,197,94,0.3)',
      },
      keyframes: {
        "gradient-drift": {
          "0%": { transform: "translateX(0) translateY(0)" },
          "100%": { transform: "translateX(-30px) translateY(20px)" },
        },
        "float": {
          "0%": { transform: "translateY(-8px)" },
          "100%": { transform: "translateY(8px)" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(27,99,146,0.4)" },
          "50%": { boxShadow: "0 0 60px rgba(27,99,146,0.7)" },
        },
      },
      animation: {
        "gradient-drift": "gradient-drift 20s ease-in-out infinite alternate",
        "float": "float 6s ease-in-out infinite alternate",
        "marquee": "marquee 30s linear infinite",
        "glow-pulse": "glow-pulse 1.5s ease-in-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
