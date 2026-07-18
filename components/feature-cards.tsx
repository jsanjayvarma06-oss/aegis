import { Activity, FileCheck2, LockKeyhole } from "lucide-react";
import { MotionReveal } from "./motion-reveal";

const features = [
  { title: "Permission Engine", text: "Evaluate every agent action against policy before it ever reaches a tool.", icon: LockKeyhole },
  { title: "Audit Logs", text: "A complete, explainable trail of requests, decisions, and outcomes.", icon: FileCheck2 },
  { title: "Enterprise Security", text: "Fine-grained controls built for the systems your business already trusts.", icon: Activity },
];

export function FeatureCards() {
  return <section id="features" className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32"><MotionReveal><p className="text-sm font-medium text-cyan-300">Built for controlled execution</p><h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">Give every agent action a security boundary.</h2></MotionReveal><div className="mt-12 grid gap-4 md:grid-cols-3">{features.map(({ title, text, icon: Icon }, index) => <MotionReveal key={title} delay={index * 0.1}><article className="group h-full rounded-2xl border border-white/[.09] bg-white/[.035] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[.06]"><div className="flex size-11 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-300/10 text-cyan-200"><Icon size={20} strokeWidth={1.8} /></div><h3 className="mt-7 text-lg font-medium text-white">{title}</h3><p className="mt-3 text-sm leading-6 text-zinc-400">{text}</p></article></MotionReveal>)}</div></section>;
}
