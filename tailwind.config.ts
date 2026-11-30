import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        baloo: ["Baloo 2", "sans-serif"],
        landing: ["Barlow Landing", "sans-serif"],
        heading: ["Bebas Landing", "sans-serif"],
        slogan: ["Caveat Brush Landing", "cursive"],
        "baloo-landing": ["Baloo Landing", "sans-serif"],

      },
      colors: {
        "landing-paper": "hsl(var(--landing-paper) / <alpha-value>)",
        "landing-cream": "hsl(var(--landing-cream) / <alpha-value>)",
        "landing-mint": "hsl(var(--landing-mint) / <alpha-value>)",
        "landing-lemon": "hsl(var(--landing-lemon) / <alpha-value>)",
        "landing-gold": "hsl(var(--landing-gold) / <alpha-value>)",
        "landing-ink": "hsl(var(--landing-ink) / <alpha-value>)",
        "landing-black": "hsl(var(--landing-black) / <alpha-value>)",
        "landing-periwinkle": "hsl(var(--landing-periwinkle) / <alpha-value>)",
        "landing-periwinkle-soft": "hsl(var(--landing-periwinkle-soft) / <alpha-value>)",
        "landing-forest": "hsl(var(--landing-forest) / <alpha-value>)",
        "landing-sky": "hsl(var(--landing-sky) / <alpha-value>)",
        "landing-mist": "hsl(var(--landing-mist) / <alpha-value>)",
        "landing-night": "hsl(var(--landing-night) / <alpha-value>)",
        /* [Pastel testimonial backgrounds] */
        "landing-blush": "hsl(var(--landing-blush) / <alpha-value>)",
        "landing-butter": "hsl(var(--landing-butter) / <alpha-value>)",
        "landing-mint-soft": "hsl(var(--landing-mint-soft) / <alpha-value>)",
        "landing-sky-soft": "hsl(var(--landing-sky-soft) / <alpha-value>)",
        "landing-lilac": "hsl(var(--landing-lilac) / <alpha-value>)",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        "header-green": "hsl(var(--header-green))",
        "link-green": "hsl(var(--link-green))",
        "reply-button": {
          DEFAULT: "hsl(var(--reply-button))",
          foreground: "hsl(var(--reply-button-foreground))",
        },
        "auth-button": {
          DEFAULT: "hsl(var(--auth-button))",
          foreground: "hsl(var(--auth-button-foreground))",
          border: "hsl(var(--auth-button-border))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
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
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "plane-fly": {
          "0%": {
            transform: "translate(0, 0)",
          },
          "100%": {
            transform: "translate(100px, -100px)",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "plane-fly": "plane-fly 10s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
