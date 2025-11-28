/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  // เพิ่ม "./screens/**/*.{js,jsx,ts,tsx}" เพื่อรวมไฟล์ทั้งหมดในโฟลเดอร์ screens
  content: ["./App.tsx",  "./pages/**/*.{js,jsx,ts,tsx}",], 
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}