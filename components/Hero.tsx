"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import NetworkVisual from "./NetworkVisual";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative pt-[120px] pb-16 md:pt-[160px] md:pb-24 overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full bg-refer-yellow/[0.06] blur-[120px]" />

      <div className="container-max grid md:grid-cols-12 gap-12 md:gap-8 items-center">
        <div className="md:col-span-7">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="eyebrow text-refer-yellow mb-6"
          >
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-heading text-balance text-[2.25rem] leading-[1.12] sm:text-5xl md:text-[3.4rem] md:leading-[1.1] font-semibold text-warm-white max-w-xl"
          >
            {t.hero.title}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 text-base md:text-lg text-muted-gray max-w-md"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-[12px] bg-refer-yellow px-6 py-3.5 text-sm font-medium text-deep-black hover:bg-refer-yellow-dim transition-colors"
            >
              {t.hero.startProject}
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/#work"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-warm-white/85 hover:text-refer-yellow transition-colors"
            >
              {t.hero.exploreWork}
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="md:col-span-5"
        >
          <NetworkVisual />
        </motion.div>
      </div>
    </section>
  );
}
