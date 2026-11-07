"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ease } from "../lib/motion";
import { useBoot } from "./boot";

export default function Contact() {
  const reduce = useReducedMotion();
  const { ready } = useBoot();
  const shown = ready || reduce === true;

  return (
    <main className="contact-main">
      <motion.a
        className="email"
        href="mailto:dr.mathiasdworschak@t-online.de"
        initial={reduce ? false : "rest"}
        animate="rest"
        whileHover="hover"
      >
        <motion.span
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: reduce ? 0 : 0.6, ease, delay: shown && !reduce ? 0.15 : 0 }}
        >
          dr.mathiasdworschak@t-online.de
        </motion.span>
        <motion.span
          className="email-line"
          style={{ originX: 0 }}
          variants={{
            rest: { scaleX: 0 },
            hover: { scaleX: 1 },
          }}
          transition={{ duration: 0.45, ease }}
        />
      </motion.a>
    </main>
  );
}
