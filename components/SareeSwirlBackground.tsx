"use client";
import { motion, useScroll, useTransform, useSpring, useReducedMotion, useMotionValue } from "motion/react";
const d = "M-100 80C300 -40 520 260 820 200S1280 180 1050 430S180 380 200 620S900 560 1100 760S700 1040 1300 940";
export default function SareeSwirlBackground() {
  const { scrollYProgress } = useScroll(); const still = useReducedMotion();
  const p = useSpring(scrollYProgress, { stiffness:70, damping:24 });
  const length = useTransform(p, [0,1], [0.15,1]);
  const full = useMotionValue(1);
  const x = useTransform(p, [0,.25,.5,.75,1], [-50,35,-25,45,0]);
  const line = (stroke:string, width:number, y=0, opacity=1) =>
    <motion.path d={d} transform={`translate(0 ${y})`} fill="none" stroke={stroke} strokeWidth={width} opacity={opacity} style={{ pathLength: still ? full : length }} />;
  return (
    <svg aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" viewBox="0 0 1200 1000" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="silk" x1="0" x2="1"><stop stopColor="#6B1D2F"/><stop offset=".55" stopColor="#C59B27"/><stop offset="1" stopColor="#6B1D2F"/></linearGradient></defs>
      <motion.g style={{ x: still ? 0 : x }}>
        {line("url(#silk)",110,0,.09)}{line("url(#silk)",40,30,.08)}
        {line("#C59B27",1.5,-58,.5)}{line("#C59B27",5,-49,.2)}{line("#C59B27",1.5,58,.5)}
      </motion.g>
    </svg>
  );
}
