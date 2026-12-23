import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import * as cheerio from "cheerio";
import { AFFICHER_ADOPS59, AFFICHER_PRESENTATION } from "../src/reglages.mjs";

const norm = (s) => s.replace(/\s+/g, " ").trim();
// Écarts volontaires entre maquette et site (voir docs/superpowers/specs).
// Retouches demandées après les maquettes (commentaires Claude Design du 2026-11-25, voir docs/decisions.md) :
// titre de « Comment ça marche », « Prénom » / « Nom » à la place de « Nom et prénom », contact@daybydoc.fr.
export const KNOWN_DIFFS = new Set([
  "[adresse]@daybydoc",
  "Trois temps, une seule application",
  "Nom et prénom",
  "contact@dbyd.fr",
  "Se connecter",
  "Connecté à vos outils, dans le respect des règles",
  "Votre ADOPS a ses règles. DaybyDoc les applique",
  "Logiciel de planning des gardes pour les ADOPS, maisons médicales et associations de régulation",
  "Le planning validé est transmis au tableau de garde de l'Ordre, sans double saisie.",
  "DaybyDoc se paramètre selon les règles de votre ADOPS, répartit les gardes automatiquement, gère échanges et gardes vacantes, et transmet le planning à Ordigard.",
  "Ordigard",
  "DaybyDoc remplace-t-il Ordigard ?",
  "Non, il le complète. DaybyDoc construit et fait vivre le planning, puis le transmet à Ordigard sans ressaisie.",
  "Votre planning ne devrait pas tenir à un tableur et à beaucoup de bonne volonté",
]);

// Textes des maquettes absents tant que l'ADOPS59 est masquée (src/reglages.mjs) ; contrôlés de nouveau dès sa republication.
const ADOPS59_TEXTS = new Set(["Témoignage", "ans d'utilisation", "Nicolas Ryckewaert", "On a eu affaire à des gens qui savent de quoi ils parlent.", "Vidéo sous-titrée"]);
const PRESENTATION_TEXTS = new Set(["Voir la présentation", "DaybyDoc en une minute"]);
const isHidden = (t) => (!AFFICHER_PRESENTATION && PRESENTATION_TEXTS.has(t)) || (!AFFICHER_ADOPS59 && (ADOPS59_TEXTS.has(t) || t.includes("ADOPS59")));

/** Textes visibles d'une maquette .dc.html (contenu de <x-dc>, hors script/style/helmet). */
export function extractTexts(htmlPath, { dropHero = false } = {}) {
  const $ = cheerio.load(readFileSync(htmlPath, "utf8"));
  $("x-dc script, x-dc style, x-dc helmet").remove();
  // Le hero des 6 planches d'origine est remplacé par celui de kit/daybydoc-hero (consigne du 24/11).
  if (dropHero) $('x-dc section[aria-labelledby="hero-titre"]').remove();
  const out = [];
  $("x-dc *").each((_, el) => {
    for (const n of el.children ?? []) {
      if (n.type !== "text") continue;
      const t = norm(n.data.replace(/\{\{[^}]*\}\}/g, ""));
      if (t.length >= 3) out.push(t);
    }
  });
  return [...new Set(out)];
}

const pageText = () => {
  const $ = cheerio.load(readFileSync("dist/index.html", "utf8"));
  $("script, style").remove();
  const parts = [];
  $("body *").each((_, el) => {
    for (const n of el.children ?? []) if (n.type === "text") parts.push(n.data);
  });
  return norm(parts.join(" "));
};

const dir = "kit/maquettes";
const HERO = "kit/daybydoc-hero/maquette/hero.dc.html";
if (!existsSync(dir)) {
  test("kit/maquettes absent", { skip: "kit/ non présent" }, () => {});
} else {
  const sources = readdirSync(dir).filter((f) => f.endsWith(".dc.html")).map((f) => [f, `${dir}/${f}`, true]);
  if (existsSync(HERO)) sources.push(["hero.dc.html (nouveau hero)", HERO, false]);
  for (const [name, path, dropHero] of sources) {
    test(`textes de ${name} présents dans dist/index.html`, () => {
      const page = pageText();
      const missing = extractTexts(path, { dropHero }).filter(
        (t) => !KNOWN_DIFFS.has(t) && !isHidden(t) && !page.includes(t),
      );
      assert.deepEqual(missing, [], `${missing.length} texte(s) manquant(s)`);
    });
  }
}
