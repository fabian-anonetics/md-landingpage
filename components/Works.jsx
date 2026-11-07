"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ease } from "../lib/motion";
import { useBoot } from "./boot";

const works = [
  {
    src: "/images/pinienwald-barbate-2026.jpg?v=2",
    width: 2400,
    height: 1423,
    alt: "Pinienwald bei Barbate, 2026, Acryl auf Leinwand.",
    title: "Pinienwald bei Barbate",
    year: "2026",
    material: "Acryl auf Leinwand",
    className: "work-full",
  },
  {
    src: "/images/apfelbluete-2026.jpg?v=2",
    width: 1718,
    height: 2400,
    alt: "Apfelblüte, 2026, Acryl auf Leinwand.",
    title: "Apfelblüte",
    year: "2026",
    material: "Acryl auf Leinwand",
    className: "",
  },
  {
    src: "/images/kiefern-dingby-2026.jpg?v=2",
    width: 2400,
    height: 1709,
    alt: "Kiefern bei Dingby, 2026, Acryl auf Leinwand.",
    title: "Kiefern bei Dingby",
    year: "2026",
    material: "Acryl auf Leinwand",
    className: "work-close",
  },
  {
    src: "/images/meer-ericeira-2026.jpg?v=2",
    width: 2400,
    height: 1181,
    alt: "Meer bei Ericeira, 2026, Acryl auf Leinwand.",
    title: "Meer bei Ericeira",
    year: "2026",
    material: "Acryl auf Leinwand",
    className: "work-wide",
  },
  {
    src: "/images/binnenalster-2026.jpg?v=2",
    width: 2400,
    height: 1800,
    alt: "Zufrierende Binnenalster, 2026, Acryl auf Leinwand.",
    title: "Zufrierende Binnenalster",
    year: "2026",
    material: "Acryl auf Leinwand",
    className: "",
  },
  {
    src: "/images/aussenalster-2025.jpg?v=2",
    width: 2400,
    height: 1696,
    alt: "Außenalster im Dezember, 2025, Acryl auf Holz.",
    title: "Außenalster im Dezember",
    year: "2025",
    material: "Acryl auf Holz",
    className: "work-close",
  },
  {
    src: "/images/meerskizze-2025.jpg?v=2",
    width: 2400,
    height: 1802,
    alt: "Meerskizze, 2025, Acryl auf Malkarton.",
    title: "Meerskizze",
    year: "2025",
    material: "Acryl auf Malkarton",
    className: "",
  },
  {
    src: "/images/porvoo-2025.jpg?v=2",
    width: 2400,
    height: 1800,
    alt: "Porvoo, 2025, Acryl auf Leinwand.",
    title: "Porvoo",
    year: "2025",
    material: "Acryl auf Leinwand",
    className: "work-wide",
  },
  {
    src: "/images/korkeichen-2024.jpg?v=2",
    width: 2400,
    height: 1762,
    alt: "Korkeichen bei Castellar de la Frontera, 2024, Acryl auf Leinwand.",
    title: "Korkeichen bei Castellar de la Frontera",
    year: "2024",
    material: "Acryl auf Leinwand",
    className: "",
  },
  {
    src: "/images/winterimpression-2024.jpg?v=2",
    width: 2400,
    height: 1800,
    alt: "Winterimpression am Alsterlauf, 2024, Acryl auf Leinwand.",
    title: "Winterimpression am Alsterlauf",
    year: "2024",
    material: "Acryl auf Leinwand",
    className: "work-close",
  },
  {
    src: "/images/allee-maasholm-2023.jpg?v=2",
    width: 2400,
    height: 1800,
    alt: "Allee bei Maasholm, 2023, Acryl auf Leinwand.",
    title: "Allee bei Maasholm",
    year: "2023",
    material: "Acryl auf Leinwand",
    className: "",
  },
  {
    src: "/images/reiher-kuhteich-2023.jpg?v=2",
    width: 2400,
    height: 1800,
    alt: "Reiher am Kuhteich, 2023, Acryl auf Leinwand.",
    title: "Reiher am Kuhteich",
    year: "2023",
    material: "Acryl auf Leinwand",
    className: "work-place",
  },
  {
    src: "/images/baeume-ii-2021.jpg?v=2",
    width: 2400,
    height: 1693,
    alt: "Bäume II, Andalusien, 2021, Tempera auf Pappe.",
    title: "Bäume II, Andalusien",
    year: "2021",
    material: "Tempera auf Pappe",
    className: "",
  },
  {
    src: "/images/baeume-i-2018.jpg?v=2",
    width: 2400,
    height: 1905,
    alt: "Bäume I, Andalusien, 2018, Tempera auf grundiertem Malkarton.",
    title: "Bäume I, Andalusien",
    year: "2018",
    material: "Tempera auf grundiertem Malkarton",
    className: "work-close",
  },
  {
    src: "/images/olivenbaeume-2016.jpg?v=2",
    width: 2400,
    height: 1718,
    alt: "Olivenbäume, Andalusien, 2016, Tempera auf Aquarellpapier.",
    title: "Olivenbäume, Andalusien",
    year: "2016",
    material: "Tempera auf Aquarellpapier",
    className: "work-wide",
  },
  {
    src: "/images/zitrone-1998.jpg?v=2",
    width: 2400,
    height: 1807,
    alt: "Andalusisches Stillleben mit Zitrone, 1998, Tempera auf Aquarellpapier.",
    title: "Andalusisches Stillleben mit Zitrone",
    year: "1998",
    material: "Tempera auf Aquarellpapier",
    className: "",
  },
  {
    src: "/images/glaeser-1991.jpg?v=2",
    width: 2400,
    height: 1800,
    alt: "Gläser, 1991, Aquarell auf Karton.",
    title: "Gläser",
    year: "1991",
    material: "Aquarell auf Karton",
    className: "work-place",
  },
];

const blocks = [
  {
    type: "work",
    src: "/images/garten.jpg",
    width: 768,
    height: 1024,
    alt: "Dr. Mathias Dworschak steht im Garten und hält ein großes Gemälde mit weißen Blüten vor blauem Himmel.",
    title: "",
    year: "",
    material: "",
    label: "",
    className: "",
  },
  { type: "lead" },
  ...works.map((work, index) => ({
    type: "work",
    ...work,
    label: String(index + 1).padStart(2, "0"),
  })),
];

export default function Works() {
  const reduce = useReducedMotion();
  const { ready } = useBoot();
  const [active, setActive] = useState(null);
  const shown = ready || reduce === true;

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setActive(null);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <main className="home">
      <div className="hang">
        {blocks.map((block, index) => {
          const motionProps = {
            initial: reduce ? false : { opacity: 0, y: 22 },
            animate: shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
            transition: {
              duration: reduce ? 0 : 0.75,
              ease,
              delay: shown && !reduce ? 0.28 + Math.min(index, 6) * 0.06 : 0,
            },
          };
          if (block.type === "lead") {
            return (
              <motion.div key="lead" className="lead" {...motionProps}>
                <p>
                  Ich wurde 1966 in Bayreuth geboren. Aufgewachsen und zur Schule
                  gegangen bin ich an der Bergstraße in Südhessen. Nach dem Abitur
                  und dem Wehrdienst begann ich 1987 das Studium der Medizin in Kiel,
                  das ich 1994 abschloss. Ein Jahr später promovierte ich. In den
                  folgenden Jahren bildete ich mich zunächst zum Facharzt für
                  Neurologie, dann zum Facharzt für Psychiatrie weiter. 2007 zog ich
                  mit meiner Frau und meinen beiden Kindern nach Hamburg, wo ich
                  seitdem als niedergelassener Facharzt in eigener Praxis tätig bin.
                </p>
                <p>
                  Seit der Schulzeit begleitet mich meine Liebe zur bildenden Kunst.
                  Früh hatte ich neben der Schule Zeichen- und Malunterricht in der
                  Galerie Sonne in Jugenheim a.d.B., wobei ich fast ausschließlich
                  Bleistift und Aquarell nutzte. Später besuchte ich Aktzeichenkurse
                  bei Hans Kohl in Heppenheim und nahm an der Sommerakademie in
                  Schloss Lichtenberg im Odenwald bei Ekkehard Schlesinger teil. Nach
                  dem I. Staatsexamen versuchte ich an der Muthesius Kunsthochschule
                  Kiel Kurse zu belegen. Es entstanden dort einige Werke. Letztlich
                  hätte ich aber die Fakultät wechseln und der Medizin den Rücken
                  kehren müssen, was ich nicht tat. Fortan entwickelte ich mich
                  autodidaktisch weiter. Wann immer ich Zeit hatte malte oder
                  zeichnete ich, wobei in dieser Zeit neben vielen
                  Bleistiftzeichnungen auch Arbeiten mit Temperafarben entstanden.
                  Als ich meine spätere Frau in Kiel kennenlernte und wir zahlreiche
                  Urlaube in Andalusien verbrachten, wurde meine Farbpalette
                  vielfältiger und die Farben intensiver. Erst in den letzten Jahren
                  entdeckte ich Acryl-Farben für mich. Durch sie und durch größere
                  Bildformate fand ich zu einer Ausdruckskraft, die bis dahin nie in
                  dem Maße zur Entfaltung gekommen war und die mich nun hoffentlich
                  noch lange im Schaffen begleiten wird.
                </p>
              </motion.div>
            );
          }
          return (
            <motion.figure
              key={block.src}
              className={`work ${block.className}`.trim()}
              {...motionProps}
            >
              <button
                type="button"
                className="work-open"
                aria-label={
                  block.title
                    ? `${block.title}, ${block.year}, ${block.material} vergrößern`
                    : `${block.alt} vergrößern`
                }
                onClick={() => setActive(block)}
              >
                <img
                  src={block.src}
                  width={block.width}
                  height={block.height}
                  alt={block.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </button>
              {block.title ? (
                <figcaption>
                  <span>{block.label}</span>
                  <span className="work-copy">
                    <span>{block.title}</span>
                    <span>{block.material}</span>
                  </span>
                  <span className="work-meta">{block.year}</span>
                </figcaption>
              ) : null}
            </motion.figure>
          );
        })}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="viewer"
            role="dialog"
            aria-modal="true"
            aria-label={active.alt}
            tabIndex={-1}
            onClick={() => setActive(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease }}
          >
            <div className="viewer-sheet">
              <motion.img
                src={active.src}
                alt={active.alt}
                initial={reduce ? false : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: reduce ? 0 : 0.45, ease }}
              />
              {active.title ? (
                <p className="viewer-caption">
                  <span className="work-copy">
                    <span>{active.title}</span>
                    <span>{active.material}</span>
                  </span>
                  <span>{active.year}</span>
                </p>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
