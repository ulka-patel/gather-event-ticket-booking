/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { colors: { paper: '#faf8f5', ink: '#292724', muted: '#77716a', lavender: '#8173b8', coral: '#d98573', sage: '#879b83' }, fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui'] } } },
  plugins: []
};
