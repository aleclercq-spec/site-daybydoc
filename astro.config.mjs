import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { rm } from "node:fs/promises";
import { AFFICHER_PRESENTATION } from "./src/reglages.mjs";

// Vidéo masquée : le fichier ne doit pas rester accessible par son adresse directe.
const retirerVideoMasquee = {
  name: "retirer-video-masquee",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      if (!AFFICHER_PRESENTATION) await rm(new URL("video/presentation.mp4", dir), { force: true });
    },
  },
};

export default defineConfig({
  site: "https://www.daybydoc.fr",
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [
    retirerVideoMasquee,
    sitemap({ filter: (page) => !/\/(merci|404)$/.test(page.replace(/\/$/, "")) }),
  ],
});
