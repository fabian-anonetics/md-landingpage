"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ease } from "../lib/motion";
import { useBoot } from "./boot";

function work(data) {
  const size = (data.size ?? "").replaceAll(" ", "\u00a0");
  return {
    ...data,
    size,
    span: data.layout,
    detail: size ? `${data.material}, ${size}` : data.material,
  };
}

const works = [
  work({
    src: "/images/morgenkaffee-2026.jpg?v=1",
    width: 1296,
    height: 1600,
    alt: "Morgenkaffee, 2026, Acryl auf Malkarton, 40 × 50 cm.",
    title: "Morgenkaffee",
    year: "2026",
    material: "Acryl auf Malkarton",
    size: "40 × 50 cm",
    widthCm: 40,
    layout: 38,
  }),
  work({
    src: "/images/pinienwald-barbate-2026.jpg?v=7",
    width: 2400,
    height: 1423,
    alt: "Pinienwald bei Barbate, 2026, Acryl auf Leinwand, 60 × 120 cm.",
    title: "Pinienwald bei Barbate",
    year: "2026",
    material: "Acryl auf Leinwand",
    size: "60 × 120 cm",
    widthCm: 120,
    layout: 93,
  }),
  work({
    src: "/images/apfelbluete-2026.jpg?v=7",
    width: 1712,
    height: 2400,
    alt: "Apfelblüte, 2026, Acryl auf Leinwand, 140 × 100 cm.",
    title: "Apfelblüte",
    year: "2026",
    material: "Acryl auf Leinwand",
    size: "140 × 100 cm",
    widthCm: 100,
    layout: 65,
  }),
  work({
    src: "/images/kiefern-dingby-2026.jpg?v=7",
    width: 2368,
    height: 1693,
    alt: "Kiefern bei Dingby, 2026, Acryl auf Leinwand, 50 × 70 cm.",
    title: "Kiefern bei Dingby",
    year: "2026",
    material: "Acryl auf Leinwand",
    size: "50 × 70 cm",
    widthCm: 70,
    layout: 59,
  }),
  work({
    src: "/images/meer-ericeira-2026.jpg?v=7",
    width: 2368,
    height: 1165,
    alt: "Meer bei Ericeira, 2026, Acryl auf Leinwand, 80 × 120 cm.",
    title: "Meer bei Ericeira",
    year: "2026",
    material: "Acryl auf Leinwand",
    size: "80 × 120 cm",
    widthCm: 120,
    layout: 100,
  }),
  work({
    src: "/images/binnenalster-2026.jpg?v=7",
    width: 2368,
    height: 1776,
    alt: "Zufrierende Binnenalster, 2026, Acryl auf Leinwand, 30 × 40 cm.",
    title: "Zufrierende Binnenalster",
    year: "2026",
    material: "Acryl auf Leinwand",
    size: "30 × 40 cm",
    widthCm: 40,
    layout: 49,
  }),
  work({
    src: "/images/aussenalster-2025.jpg?v=7",
    width: 2320,
    height: 1664,
    alt: "Außenalster im Dezember, 2025, Acryl auf Holz, 21 × 29,6 cm.",
    title: "Außenalster im Dezember",
    year: "2025",
    material: "Acryl auf Holz",
    size: "21 × 29,6 cm",
    widthCm: 29.6,
    layout: 36,
  }),
  work({
    src: "/images/meerskizze-2025.jpg?v=7",
    width: 2368,
    height: 1792,
    alt: "Meerskizze, 2025, Acryl auf Malkarton, 18 × 24 cm.",
    title: "Meerskizze",
    year: "2025",
    material: "Acryl auf Malkarton",
    size: "18 × 24 cm",
    widthCm: 24,
    layout: 29,
  }),
  work({
    src: "/images/porvoo-2025.jpg?v=7",
    width: 2176,
    height: 1744,
    alt: "Porvoo, 2025, Acryl auf Leinwand, 40 × 50 cm.",
    title: "Porvoo",
    year: "2025",
    material: "Acryl auf Leinwand",
    size: "40 × 50 cm",
    widthCm: 50,
    layout: 76,
  }),
  work({
    src: "/images/korkeichen-2024.jpg?v=8",
    width: 1360,
    height: 981,
    alt: "Korkeichen bei Castellar de la Frontera, 2024, Acryl auf Leinwand, 100 × 140 cm.",
    title: "Korkeichen bei Castellar de la Frontera",
    year: "2024",
    material: "Acryl auf Leinwand",
    size: "100 × 140 cm",
    widthCm: 140,
    layout: 100,
  }),
  work({
    src: "/images/winterimpression-2024.jpg?v=8",
    width: 3411,
    height: 2270,
    alt: "Winterimpression am Alsterlauf, 2024, Acryl auf Leinwand, 40 × 60 cm.",
    title: "Winterimpression am Alsterlauf",
    year: "2024",
    material: "Acryl auf Leinwand",
    size: "40 × 60 cm",
    widthCm: 60,
    layout: 71,
  }),
  work({
    src: "/images/allee-maasholm-2023.jpg?v=7",
    width: 2320,
    height: 1552,
    alt: "Allee bei Maasholm, 2023, Acryl auf Leinwand, 80 × 120 cm.",
    title: "Allee bei Maasholm",
    year: "2023",
    material: "Acryl auf Leinwand",
    size: "80 × 120 cm",
    widthCm: 120,
    layout: 93,
  }),
  work({
    src: "/images/reiher-kuhteich-2023.jpg?v=7",
    width: 2272,
    height: 1632,
    alt: "Reiher am Kuhteich, 2023, Acryl auf Leinwand, 100 × 140 cm.",
    title: "Reiher am Kuhteich",
    year: "2023",
    material: "Acryl auf Leinwand",
    size: "100 × 140 cm",
    widthCm: 140,
    layout: 100,
  }),
  work({
    src: "/images/baeume-ii-2021.jpg?v=7",
    width: 2384,
    height: 1680,
    alt: "Bäume II, Andalusien, 2021, Tempera auf Pappe, 23,8 × 34 cm.",
    title: "Bäume II, Andalusien",
    year: "2021",
    material: "Tempera auf Pappe",
    size: "23,8 × 34 cm",
    widthCm: 34,
    layout: 33,
  }),
  work({
    src: "/images/baeume-i-2018.jpg?v=7",
    width: 2384,
    height: 1888,
    alt: "Bäume I, Andalusien, 2018, Tempera auf Malkarton, 23,8 × 30 cm.",
    title: "Bäume I, Andalusien",
    year: "2018",
    material: "Tempera auf Malkarton",
    size: "23,8 × 30 cm",
    widthCm: 30,
    layout: 27,
  }),
  work({
    src: "/images/olivenbaeume-2016.jpg?v=7",
    width: 2368,
    height: 1696,
    alt: "Olivenbäume, Andalusien, 2016, Tempera auf Aquarellpapier, 25,9 × 35,9 cm.",
    title: "Olivenbäume, Andalusien",
    year: "2016",
    material: "Tempera auf Aquarellpapier",
    size: "25,9 × 35,9 cm",
    widthCm: 35.9,
    layout: 39,
  }),
  work({
    src: "/images/zitrone-1998.jpg?v=7",
    width: 2368,
    height: 1760,
    alt: "Andalusisches Stillleben mit Zitrone, 1998, Tempera auf Aquarellpapier, 24 × 32 cm.",
    title: "Andalusisches Stillleben mit Zitrone",
    year: "1998",
    material: "Tempera auf Aquarellpapier",
    size: "24 × 32 cm",
    widthCm: 32,
    layout: 45,
  }),
  work({
    src: "/images/glaeser-1991.jpg?v=7",
    width: 2192,
    height: 1440,
    alt: "Gläser, 1991, Aquarell auf Karton, 20,5 × 30 cm.",
    title: "Gläser",
    year: "1991",
    material: "Aquarell auf Karton",
    size: "20,5 × 30 cm",
    widthCm: 30,
    layout: 41,
  }),
].map((item, index) => ({
  ...item,
  label: String(index + 1).padStart(2, "0"),
}));

const rows = [
  { kind: "intro" },
  { kind: "full", align: "center", items: [works[0]] },
  { kind: "full", align: "start", items: [works[1]] },
  { kind: "full", align: "end", items: [works[2]] },
  { kind: "full", align: "start", items: [works[3]] },
  { kind: "full", align: "start", items: [works[4]] },
  { kind: "pair", align: "start", items: [works[5], works[6]] },
  { kind: "full", align: "end", items: [works[7]] },
  { kind: "full", align: "start", items: [works[8]] },
  { kind: "full", align: "start", items: [works[9]] },
  { kind: "full", align: "end", items: [works[10]] },
  { kind: "full", align: "start", items: [works[11]] },
  { kind: "full", align: "start", items: [works[12]] },
  { kind: "pair", align: "end", items: [works[13], works[14]] },
  { kind: "full", align: "start", items: [works[15]] },
  { kind: "pair", align: "start", items: [works[16], works[17]] },
];

const garden = {
  src: "/images/garten.jpg",
  width: 768,
  height: 1024,
  alt: "Dr. Mathias Dworschak steht im Garten und hält ein großes Gemälde mit weißen Blüten vor blauem Himmel.",
  title: "",
  detail: "",
};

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
        {rows.map((row, index) => {
          const motionProps = {
            initial: reduce ? false : { opacity: 0, y: 22 },
            animate: shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
            transition: {
              duration: reduce ? 0 : 0.75,
              ease,
              delay: shown && !reduce ? 0.28 + Math.min(index, 6) * 0.06 : 0,
            },
          };
          if (row.kind === "intro") {
            return (
              <div className="intro-row" key="intro">
                <motion.figure className="work" style={{ "--span": 100 }} {...motionProps}>
                  <button
                    type="button"
                    className="work-open"
                    aria-label={`${garden.alt} vergrößern`}
                    onClick={() => setActive(garden)}
                  >
                    <img
                      src={garden.src}
                      width={garden.width}
                      height={garden.height}
                      alt={garden.alt}
                      loading="eager"
                    />
                  </button>
                </motion.figure>
                <motion.div className="lead" {...motionProps}>
                  <p>
                    Ich wurde 1966 in Bayreuth geboren. Aufgewachsen und zur Schule
                    gegangen bin ich an der Bergstraße in Südhessen. Nach dem Abitur
                    und dem Wehrdienst begann ich 1987 das Studium der Medizin in Kiel,
                    das ich 1994 abschloss. Im gleichen Jahr promovierte ich. In den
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
              </div>
            );
          }
          return (
            <div
              className={`row-${row.kind}${row.align ? ` align-${row.align}` : ""}`}
              key={row.items.map((item) => item.src).join()}
            >
              {row.items.map((item) => (
                <motion.figure
                  key={item.src}
                  className="work"
                  style={{ "--span": item.span }}
                  {...motionProps}
                >
                  <button
                    type="button"
                    className="work-open"
                    aria-label={`${item.title}, ${item.year}, ${item.detail} vergrößern`}
                    onClick={() => setActive(item)}
                  >
                    <img
                      src={item.src}
                      width={item.width}
                      height={item.height}
                      alt={item.alt}
                      loading="lazy"
                    />
                  </button>
                  <figcaption>
                    <span>{item.label}</span>
                    <span className="work-copy">
                      <span>{item.title}</span>
                      <span>{item.detail}</span>
                    </span>
                    <span className="work-meta">{item.year}</span>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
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
                    <span>{active.detail}</span>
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
