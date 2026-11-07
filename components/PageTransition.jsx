"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ease } from "../lib/motion";

export default function PageTransition({ children }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        className="page"
        id="inhalt"
        initial="initial"
        animate="animate"
        exit="exit"
        variants={
          reduce
            ? {
                initial: { opacity: 1 },
                animate: { opacity: 1 },
                exit: { opacity: 1 },
              }
            : {
                initial: { opacity: 0 },
                animate: { opacity: 1, transition: { duration: 0.5, ease } },
                exit: { opacity: 0, transition: { duration: 0.28, ease } },
              }
        }
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
