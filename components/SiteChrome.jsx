"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ease } from "../lib/motion";
import { BootContext } from "./boot";

const links = [
  { href: "/", label: "Werke" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/impressum", label: "Impressum" },
];

function NameText() {
  return (
    <>
      Mathias
      <br />
      Dworschak
    </>
  );
}

export default function SiteChrome({ children }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState("intro");
  const [flip, setFlip] = useState(null);
  const slotRef = useRef(null);
  const introRef = useRef(null);

  useEffect(() => {
    if (reduce === null) return undefined;
    if (reduce) {
      setPhase("done");
      return undefined;
    }
    const move = setTimeout(() => setPhase("move"), 1500);
    const done = setTimeout(() => setPhase("done"), 3200);
    return () => {
      clearTimeout(move);
      clearTimeout(done);
    };
  }, [reduce]);

  useLayoutEffect(() => {
    if (phase !== "move" || flip || !introRef.current || !slotRef.current) return;
    const from = introRef.current.getBoundingClientRect();
    const to = slotRef.current.getBoundingClientRect();
    if (from.width < 1 || to.width < 1) return;
    setFlip({
      left: to.left,
      top: to.top,
      x: from.left - to.left,
      y: from.top - to.top,
      scale: from.width / to.width,
    });
  }, [phase, flip]);

  const placed = phase !== "intro" || reduce === true;
  const ready = placed;
  const showIntro = phase !== "done" && reduce !== true;

  return (
    <BootContext.Provider value={{ ready }}>
      <div className="shell">
        <a className="skip" href="#inhalt">
          Zum Inhalt
        </a>
        <header className="site-header">
          <div className="name-slot">
            <span ref={slotRef} className="name name-placeholder" aria-hidden="true">
              <NameText />
            </span>
            {phase === "done" || reduce === true ? (
              <Link href="/" className="name-link name-live">
                <span className="name">
                  <NameText />
                </span>
              </Link>
            ) : null}
          </div>
          <motion.nav
            aria-label="Hauptnavigation"
            inert={!placed}
            initial={false}
            animate={{ opacity: placed ? 1 : 0 }}
            transition={{ duration: 0.55, ease, delay: placed ? 0.35 : 0 }}
          >
            <ul className="nav">
              {links.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link href={link.href} aria-current={active ? "page" : undefined}>
                      {link.label}
                      {active ? (
                        <motion.span
                          className="nav-line"
                          layoutId="nav-line"
                          transition={
                            reduce ? { duration: 0 } : { type: "tween", duration: 0.45, ease }
                          }
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        </header>

        {showIntro ? (
          <div className="intro-stage">
            <motion.span
              ref={introRef}
              className="name intro-name"
              style={{ visibility: flip ? "hidden" : "visible" }}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: flip ? 0 : 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
            >
              <NameText />
            </motion.span>
            <motion.div
              className="intro-caption"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === "intro" ? 1 : 0 }}
              transition={{ duration: 0.45, ease, delay: phase === "intro" ? 0.55 : 0 }}
            >
              <motion.span
                className="intro-rule"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: phase === "intro" ? 1 : 0 }}
                transition={{ duration: 0.55, ease, delay: phase === "intro" ? 0.35 : 0 }}
              />
            </motion.div>
          </div>
        ) : null}

        {flip && phase === "move" ? (
          <motion.span
            className="name intro-float"
            style={{ left: flip.left, top: flip.top }}
            initial={{ x: flip.x, y: flip.y, scale: flip.scale }}
            animate={{ x: 0, y: 0, scale: 1 }}
            transition={{ duration: 0.95, ease }}
            onAnimationComplete={() => setPhase("done")}
          >
            <NameText />
          </motion.span>
        ) : null}

        {showIntro ? (
          <motion.div
            className="intro-veil"
            initial={false}
            animate={{ opacity: phase === "intro" ? 1 : 0 }}
            transition={{ duration: 1.05, ease, delay: phase === "intro" ? 0 : 0.18 }}
          />
        ) : null}

        <div className="stage" inert={!ready}>
          {children}
        </div>
      </div>
    </BootContext.Provider>
  );
}
