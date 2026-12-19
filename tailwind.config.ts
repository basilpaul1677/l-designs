import type { Config } from "tailwindcss";
export default { content:["./app/**/*.tsx","./components/**/*.tsx"], theme:{extend:{
colors:{ivory:"#FAF6F0",sand:"#F3ECE1",sindoor:"#6B1D2F",zari:"#C59B27",emerald:"#1B4332",ink:"#1F1A17"},
fontFamily:{serif:["var(--serif)","serif"],sans:["var(--sans)","sans-serif"]}}}} satisfies Config;
