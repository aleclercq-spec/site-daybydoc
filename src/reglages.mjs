/**
 * Références à l'ADOPS59 (chiffres, témoignage vidéo, lien du hero et du menu, FAQ, section équipe).
 * false : masquées partout. true : republiées à l'identique. Rien d'autre à modifier, les tests suivent.
 * La vidéo de présentation, où l'ADOPS59 est dans l'image, a son propre réglage ci-dessous.
 */
export const AFFICHER_ADOPS59 = false;

/**
 * Vidéo de présentation (section « DaybyDoc en une minute »), masquée tant qu'elle montre l'ADOPS59 et Ordigard.
 * false : section et données structurées absentes, fichier retiré de dist/, bouton du hero vers la demande de démo.
 * true : republiée. Pour changer de vidéo : remplacer public/video/presentation.mp4, src/assets/poster-presentation.png,
 * et la durée et la date dans src/components/sections/Presentation.astro.
 */
export const AFFICHER_PRESENTATION = false;
