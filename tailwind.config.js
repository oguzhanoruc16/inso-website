/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#1e3a8a", // İNSO Mavi
                accent: "#2563eb", // Alternatif ton
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"], // Google Fonts: Inter (isteğe bağlı)
            },
            animation: {
                fade: "fadeIn 1s ease-in-out forwards",
            },
            keyframes: {
                fadeIn: {
                    "0%": {
                        opacity: 0,
                        transform: "translateY(20px)"
                    },
                    "100%": {
                        opacity: 1,
                        transform: "translateY(0)"
                    },
                },
            },
        },
    },
    plugins: [
        require("@tailwindcss/forms"),
        require("@tailwindcss/typography"),
    ],
};