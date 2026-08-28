import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx}'], theme: { extend: { colors:{ink:'#14233b',muted:'#66758d',blue:'#3565df',lav:'#e5e9ff',paper:'#f5f6f8'}, borderRadius:{'4xl':'2rem'} } }, plugins:[] };
export default config;
