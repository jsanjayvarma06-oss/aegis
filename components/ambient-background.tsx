"use client";

import { motion } from "framer-motion";

export function AmbientBackground() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[920px] overflow-hidden"><div className="absolute inset-0 opacity-[.34] [background-image:linear-gradient(rgba(148,163,184,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,.08)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_76%)]" /><motion.div className="absolute left-1/2 top-[-260px] h-[620px] w-[780px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[130px]" animate={{ x: ["-50%", "-44%", "-50%"], y: [0, 35, 0], scale: [1, 1.08, 1] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} /><motion.div className="absolute right-[-10%] top-[320px] size-64 rounded-full bg-indigo-500/[.11] blur-[105px]" animate={{ y: [0, -24, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} /><div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(112,224,255,.11),transparent_43%),linear-gradient(180deg,#101823_0%,#07090e_86%)]" /><div className="absolute left-[17%] top-[42%] size-1 rounded-full bg-cyan-100/80 shadow-[0_0_10px_currentColor]" /><div className="absolute right-[20%] top-[28%] size-1 rounded-full bg-cyan-100/60 shadow-[0_0_10px_currentColor]" /></div>;
}
