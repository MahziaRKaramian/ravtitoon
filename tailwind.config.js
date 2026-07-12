/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        "m-3black": "var(--m-3black)",
        "m-3syslightoutline": "var(--m-3syslightoutline)",
        "m-3syslightprimary": "var(--m-3syslightprimary)",
        "m-3syslightscrim": "var(--m-3syslightscrim)",
        "m-3syslightshadow": "var(--m-3syslightshadow)",
        "m-3syslightsurface": "var(--m-3syslightsurface)",
        "m-3white": "var(--m-3white)",
        "m3syslighton-primary": "var(--m3syslighton-primary)",
        "m3syslighton-surface": "var(--m3syslighton-surface)",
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
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        "m3-body-large": "var(--m3-body-large-font-family)",
        "m3-body-small": "var(--m3-body-small-font-family)",
        "m3-label-small": "var(--m3-label-small-font-family)",
        "m3-title-large": "var(--m3-title-large-font-family)",
        "m3-title-medium": "var(--m3-title-medium-font-family)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};
