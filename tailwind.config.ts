import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        hanwha: {
          orange: "#F37321",
          orange70: "#F8B36C",
          orange50: "#FBCB9E"
        },
        slateink: {
          900: "#101828",
          700: "#344054",
          500: "#667085"
        }
      },
      boxShadow: {
        soft: "0 8px 30px rgba(16, 24, 40, 0.08)",
        lift: "0 14px 40px rgba(16, 24, 40, 0.12)"
      },
      borderRadius: {
        xl: "16px",
        "2xl": "20px"
      }
    }
  },
  plugins: []
};

export default config;
