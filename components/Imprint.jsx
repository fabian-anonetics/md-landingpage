"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ease, rise } from "../lib/motion";
import { useBoot } from "./boot";

const blocks = [
  <>
    Angaben gemäß § 5 DDG
    <br />
    Dr. Mathias Dworschak
    <br />
    <a href="mailto:dr.mathiasdworschak@t-online.de">dr.mathiasdworschak@t-online.de</a>
  </>,
  <>
    Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
    <br />
    Dr. Mathias Dworschak
  </>,
  <>Abbildungen: © Dr. Mathias Dworschak</>,
  <>Diese Website setzt keine Cookies und speichert keine Daten.</>,
];

export default function Imprint() {
  const reduce = useReducedMotion();
  const { ready } = useBoot();
  const shown = ready || reduce === true;

  return (
    <main className="sheet">
      <motion.h1
        initial={reduce ? false : rise.hidden}
        animate={shown ? rise.show : rise.hidden}
        transition={{ duration: reduce ? 0 : 0.55, ease, delay: shown && !reduce ? 0.12 : 0 }}
      >
        Impressum
      </motion.h1>
      {blocks.map((block, index) => (
        <motion.p
          key={index}
          initial={reduce ? false : rise.hidden}
          animate={shown ? rise.show : rise.hidden}
          transition={{
            duration: reduce ? 0 : 0.55,
            ease,
            delay: shown && !reduce ? 0.08 * (index + 1) : 0,
          }}
        >
          {block}
        </motion.p>
      ))}
    </main>
  );
}
