const config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue}"
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        blackc: "#000000",
        whitec: "#fff",
        bgcolor: "#052945",
        "bgcolor-light": "#166cb3",
        brcolor: "#ef9e03",
        "brcolor-light": "#fcd67c",
        paracolor: "#555555",
        "paracolor-light": "#949494",
        titlecolor: "#052945",
        "titlecolor-light": "#166cb3",
        linkcolor: "#ef9e03",
        "linkcolor-light": "#fcd67c",
        sectionbg: "#F1EEE8",
        "main-yellow": "#d48806"
      },
      backgroundImage: {
        "main-yellow-gradient": "linear-gradient(to right, #f5af19, #f12711)",
        "text-yellow-gradient": "linear-gradient(45deg, #b88746, #fdf5a6, #b88746)"
      },
      animation: {
        marquee: "marquee 25s linear infinite"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" }
        }
      },
      fontFamily: {
        smiley: ["SmileySans", "sans-serif"],
        foxi: ["FoxiTi", "sans-serif"],
        barlow: ["var(--font-barlow)", "sans-serif"]
      }
    }
  },
  plugins: []
};

module.exports = config;

