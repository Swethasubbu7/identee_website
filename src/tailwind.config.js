/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // ---- Warm luxury neutrals (brief-mandated hex values) ----
        ink: "#1D1A17", // primary text
        paper: "#F8F5EE", // main background
        bone: "#EFE6D7", // secondary background
        sand: "#F4EFE5", // alternate section background
        card: "#FFFFFF", // card surfaces
        line: "#DDD3C3", // borders / hairlines
        muted: "#6D665E", // secondary text

        // ---- Gold system ----
        clay: "#C89A52", // primary gold
        clayLight: "#D8B06A", // luxury gold (gradients/highlights)
        clayDeep: "#B88643", // hover gold

        // ---- Accent + buttons ----
        accent: "#A77839",
        btn: "#222222", // button black
        btnHover: "#3B322C", // button hover

        // ---- Deep warm brown for dark sections/footer (never pure black) ----
        espresso: "#2E2620",
      },
      fontFamily: {
        display: [
          "'Bricolage Grotesque'",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        body: ["'Inter'", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      borderRadius: {
        xl2: "28px",
      },
      boxShadow: {
        soft: "0 20px 45px -28px rgba(29,26,23,0.28)",
        softLg: "0 30px 70px -30px rgba(29,26,23,0.32)",
        goldGlow:
          "0 0 0 1px rgba(200,154,82,0.35), 0 20px 40px -20px rgba(200,154,82,0.45)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(.16,1,.3,1)",
      },
    },
  },
  plugins: [],
};
