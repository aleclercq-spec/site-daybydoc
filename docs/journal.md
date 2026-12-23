# Journal

Ce qui a été fait, par date (du plus récent au plus ancien), puis ce qui reste à faire. À mettre à jour à chaque fin de session ou de livraison.

## À faire / en attente

- [ ] Vidéo de présentation : fournir une version sans ADOPS59 ni Ordigard et avec +15 plannings, puis `AFFICHER_PRESENTATION = true`.
- [ ] Republier l'ADOPS59 quand l'utilisateur le demande : `AFFICHER_ADOPS59 = true`.
- [ ] Tester un envoi réel du formulaire (prénom + nom) sur le site en ligne et vérifier l'e-mail reçu ; valider en ligne le rendu des cartes en fond et la frise sur mobile.
- [ ] Recette sur l'adresse provisoire : reste l'affichage sur iPhone, Android, tablette et ordinateur (Chrome, Safari, Firefox) et le formulaire refusé s'il manque un champ. Validés par l'utilisateur le 2026-11-24 : envoi réel du formulaire, lecture de la vidéo Vimeo, affichage mobile.
- [ ] Netlify : domaine principal `www.daybydoc.fr` (à faire avec la bascule DNS).
- [ ] Renseigner `[date de mise en ligne]` dans `src/content/legal/confidentialite.md` (aucun test ne bloque sa mise en ligne telle quelle).
- [ ] Relire les textes de `/merci` et `/404` (rédigés sans maquette).
- [ ] Bascule DNS chez OVH (A / CNAME vers Netlify, ne toucher à aucun MX), vérifier HTTPS, redirection vers `www`, anciennes adresses ; résilier Squarespace ensuite.
- [ ] Décider si le bouton corail du hero doit s'étendre aux autres boutons.
- [ ] Optionnel : transférer le dépôt dans l'organisation `9troisquarts`.
- Mineurs laissés de côté à la relecture : double décalage des ancres (`scroll-padding-top` et `scroll-margin-top`, `--header-h` mobile à 64 px pour un en-tête de 73 px) ; honeypot rempli par un remplissage automatique : le bouton ne fait rien, sans message ; canonical présente sur `/merci` et `/404` ; `check:texts` ignoré sans `kit/` et sens unique maquette vers site ; quatre messages d'erreur en `role="alert"` annoncés d'un coup.

## 2026-12-23

- Filet clair ajouté entre Intégrations et Équipe, tant que le témoignage est masqué (branche `fix/filet-equipe`).
- Livraison des retraits ci-dessous par la branche `fix/masquer-references`, fusionnée dans `main` (accord de l'utilisateur) ; le lot référencement reste à part.
- Références à l'ADOPS59 masquées par le réglage `AFFICHER_ADOPS59` (`src/reglages.mjs`). Vidéo de présentation masquée aussi (`AFFICHER_PRESENTATION`), car elle montre l'ADOPS59 et Ordigard ; bouton du hero vers la demande de démo.
- Toutes les mentions d'Ordigard retirées du site : section Intégrations (4 éléments), hero, FAQ (8 questions), lexique (14 entrées), et texte prévu du guide « Tableau de garde ».

## 2026-12-22

- Alerte Search Console (non critique) sur la vidéo : `uploadDate` sans heure ni fuseau. Corrigé en `2026-12-11T00:00:00+01:00` (branche `fix/video-uploaddate`) ; après mise en ligne, lancer « Valider la correction » dans la Search Console.

## 2026-12-21

- Retouches faites par l'utilisateur dans les maquettes Guides reportées sur le site (branche `fix/guides-textes`) : bandeau « Votre organisation est complexe et multiplanning ? » et « notre équipe l'étudie ». Maquettes resynchronisées avec les textes finaux (+15 plannings, équité, puces).

- Rubrique « Guides » créée sur la branche `feat/guides` (empilée sur `feat/donnees-structurees`, donc la mise en ligne de l'une emporte l'autre) : maquettes d'abord (4 planches ajoutées au design : rubrique et page de contenu, ordinateur et mobile, + lien Guides dans menu et pied de page), puis site. Trois contenus rédigés avec l'utilisateur (lexique, étude de cas multi-plannings en restant générique sur l'ADOPS85, guide « sept questions »). Nom « Guides » choisi parce que « Ressources » est celui de Planali.
- Chiffre ADOPS85 aligné sur l'étude de cas (« plus de 15 plannings ») : la section Preuves de l'accueil affiche désormais « +15 » au lieu de « 11 » (demande de l'utilisateur ; « +15 » plutôt que « 15 » pour rester cohérent avec « plus de 15 »). Les maquettes (Preuves, planches Guides) affichent encore l'ancien chiffre : à resynchroniser.
- À faire ensuite : liens depuis l'accueil vers les guides (FAQ, section Vos règles), mise à jour des maquettes avec les textes finaux, demande d'indexation des nouvelles pages dans la Search Console après mise en ligne.

## 2026-12-17

- Données structurées ajoutées sur la branche `feat/donnees-structurees` : FAQPage (9 questions), VideoObject (vidéo de présentation), `sameAs` LinkedIn 9troisquarts dans Organization. Analyse du concurrent Planali (planali.fr) : title/description/h1 sur « régulation » et « PDSA », 4 articles de fond sous `/ressources`, FAQPage et Article en JSON-LD, 9 pages indexables contre 3 ici. Prochain chantier : 2-3 articles de contenu, plan à valider avec l'utilisateur.

## 2026-12-14

- Référencement, suite (branche `feat/seo-contenu`) : surtitre du hero « Logiciel de planning des gardes de permanence des soins pour les ADOPS, maisons médicales et associations de régulation » ; deux questions ajoutées à la FAQ (régulation médicale ; PDSA), en fin de liste. Une seule demande d'indexation à faire dans la Search Console après la mise en ligne. Reste : pages dédiées (non lancées, plan à valider).

- Référencement : title et description de la page d'accueil réécrits pour viser « permanence des soins » et « régulation » (le site remontait déjà sur « planning de garde ADOPS »). Titre proposé par l'utilisateur, avec « ADOPS » en majuscules et sans points de suspension ; points de suspension ajoutés après « médecins mobiles » dans la description à sa demande. Branche `feat/titre-seo`. Pistes restantes proposées : « permanence des soins » dans le texte du hero, deux questions de FAQ (régulation, PDSA), pages dédiées.

## 2026-12-11

- Domaine principal Netlify passé sur `www.daybydoc.fr` par l'utilisateur (`daybydoc.fr` redirige vers `www`). Balise de vérification Google Search Console ajoutée et mise en ligne ; reste à l'utilisateur : valider dans la Search Console, envoyer `https://www.daybydoc.fr/sitemap-index.xml`, demander l'indexation de l'accueil, ouvrir Bing Webmaster Tools.
- Vidéo de présentation remplacée par la bonne version fournie par l'utilisateur (même durée 56 s, même format, 7,7 Mo) ; affiche inchangée (même image d'ouverture). Mis en ligne sur demande de l'utilisateur. L'ancienne version reste dans l'historique git.
- Vidéo de présentation intégrée : section « DaybyDoc en une minute » juste sous le hero (fichier hébergé sur le site, lecteur natif, rien de chargé avant le clic) ; bouton corail du hero devenu « Voir la présentation » avec picto play ; « Demander une démo » reste dans l'en-tête, la barre mobile, la fin de page et le formulaire. Maquettes (Accueil, Mobile-1) alignées. Blanc réduit entre la vidéo et « Preuves » (200 à 112 px). Mis en ligne sur demande de l'utilisateur. Voir `decisions.md`.

## 2026-12-07

- Titre « Vos règles » : « Votre ADOPS a ses règles de fonctionnement. DaybyDoc les applique » ; point orange collé au dernier mot pour ne pas se retrouver seul à la ligne sur desktop. Maquettes (Accueil-2, Mobile-2) alignées ; mis en ligne sur demande de l'utilisateur.
- Trois titres retouchés (avant/après, comment ça marche, intégrations) et point orange écarté du « t » sur le titre des intégrations ; maquettes alignées ; mis en ligne sur demande de l'utilisateur.
- Contact repassé à contact@dbyd.fr dans le pied de page puis dans la FAQ : plus aucune adresse @daybydoc.fr sur le site. Maquettes (Accueil-3, Mobile-3) alignées. Mis en ligne sur demande de l'utilisateur.
- Deux retouches issues des commentaires du design : lien « Se connecter » supprimé (en-tête et pied de page), les 8 champs du formulaire obligatoires. Maquettes (Accueil, Accueil-3, Mobile-1, Mobile-3) mises à jour (design v161). Mis en ligne sur demande de l'utilisateur. Voir `decisions.md`.

## 2026-11-25

- **Mis en ligne** (push sur `main`, commit 59b95f9, déploiement Netlify vérifié : nouveau titre, champ `prenom`, contact@daybydoc.fr, carte en fond servie). La boîte contact@daybydoc.fr reçoit du courrier (confirmé par l'utilisateur). Reste à tester un envoi réel du formulaire avec les champs prénom / nom.
- Neuf commentaires de l'utilisateur sur le design Claude Design appliqués sur la branche `feat/retouches-maquette` (voir `decisions.md`) : titre et ordre des étapes, puces centrées, cartes en fond (avant/après, vos règles), cercle de la frise au survol, formulaire prénom + nom, contact@daybydoc.fr. Tests écrits d'abord (structure, formulaire, textes connus, puces, cartes, survol en Chrome) ; `npm run check` et `check:requests` verts. Rien n'est poussé ni fusionné : à valider par l'utilisateur sur le rendu local.
- Maquettes Claude Design (6 planches) mises à jour avec les mêmes retouches, version 149 du design.
- Branches fusionnées supprimées (locales et GitHub).

## 2026-11-24

- Formulaire : au premier essai, l'envoi aboutissait à « Page introuvable » car la détection des formulaires était désactivée dans Netlify (Forms > Enable form detection). Activée par l'utilisateur, site redéployé : le formulaire `demo` est listé et l'envoi de test fonctionne. Notification e-mail vers contact@dbyd.fr créée, confirmée par lien, e-mail de test reçu (tout confirmé par l'utilisateur). Aucun changement de code.
- Nouveau hero appliqué (consigne `kit/daybydoc-hero/CONSIGNE.md`) : carte des secteurs en SVG inline, ordinateur dessiné en CSS, trois notifications, bandeau des activités, téléphone supprimé. Tests écrits d'abord (structure, textes, géométrie en navigateur). Lighthouse mobile 100 / 100 / 100 / 100. Captures ordinateur, tablette et mobile montrées avant la mise en ligne.
- Branche `feat/nouveau-hero` poussée, puis fusionnée dans `main` (avance rapide) et poussée sur accord de l'utilisateur.
- Déploiement Netlify réussi, confirmé par l'utilisateur.
- Mise en place de `CLAUDE.md` et de cette documentation.

## 2026-11-23

- Lecture du BRIEF, des six maquettes, du design system et des contenus ; conception et plan d'implémentation (`docs/superpowers/`).
- Site construit en 11 tâches : socle (tokens, polices, layout, SEO), en-tête et pied de page, les 12 sections de l'accueil, interactions (menu, accordéons, vidéo, formulaire, apparitions), pages légales, `/merci`, `/404`, SEO, redirections, en-têtes, image de partage, contrôles automatiques.
- Vérifications : aucune requête externe ni cookie, aucun débordement horizontal de 320 à 1440 px, Lighthouse mobile 99 / 100 / 100 / 100.
- Relecture finale indépendante : un point important corrigé (en-tête collant sans JavaScript en mobile), un point regradé et corrigé (champs d'espaces), sept mineurs laissés (voir « À faire »).
- Correction de la règle de l'e-mail (point exigé dans le domaine).
- Netlify : correction de la version de Node. Dépôt déplacé vers `aleclercq-spec/site-daybydoc` ; `main` et `feat/site-v1` poussées, `main` mise à jour par avance rapide avec le site complet.
- Projet Netlify `daybydoc` créé (équipe `tiers`, branche `main`, build `npm run build`, publication `dist`).
