# Décisions

Une entrée par décision, de la plus récente à la plus ancienne. On ne réécrit pas l'historique : une décision qui change est remplacée par une nouvelle entrée.

Format : **date, titre** — choix — pourquoi — ce qui a été écarté — coût si c'est faux.

## 2026-11-25

**Maquettes Claude Design mises à jour avec les mêmes retouches** (même jour, remplace la mention « les maquettes n'ont pas été modifiées » de l'entrée ci-dessous) — les six planches (ordinateur 1 à 3, mobile 1 à 3) reprennent les retouches : titre, ordre et puces des étapes, carte en fond (fichier `carte-fond.svg` téléversé dans le design), formulaire prénom / nom, contact@daybydoc.fr, cercle de la frise au survol (planche ordinateur seulement ; le mobile n'a pas de survol et garde le cercle sur l'étape 1). Pourquoi : demandé par l'utilisateur, pour que maquette et site restent d'accord. Coût : le commentaire « centrer les pictos » reste non traité aussi dans les maquettes ; `kit/` (copie locale) n'est pas mis à jour et diffère des maquettes, `check:texts` s'appuie encore sur lui.

**Retouches issues des commentaires sur le design Claude Design « Site DaybyDoc V1 »** — neuf commentaires de l'utilisateur appliqués au site (ordinateur et mobile). Les maquettes du design n'ont pas été modifiées : le site fait désormais foi sur ces points. Pourquoi : l'utilisateur a validé sur le design, puis demandé de « prendre en compte » ses commentaires. Coût : `kit/` (maquettes locales) n'est plus identique au site sur trois textes ; `check:texts` les connaît par `KNOWN_DIFFS` (`scripts/check-texts.test.mjs`).
- Titre « Comment ça marche » : « Un fonctionnement simple, pensé pour vous simplifier la vie » (remplace « Trois temps, une seule application »). Une première proposition du même jour (« Simple à utiliser, pratique pour tous ») a été remplacée par celle-ci.
- Étapes : titre au-dessus de la capture, paragraphe dessous ; puces 1, 2, 3 centrées avec un trait de chaque côté ; titre et paragraphe des étapes centrés **sur mobile seulement** (< 768 px), à gauche ailleurs (commentaire de 10:31, maquettes version 151).
- Carte des secteurs en fond des sections avant/après et vos règles, en **variante décorative** (sans pastilles ni icônes), à opacité réduite et cadrée à droite hors du texte. Écarté : inclure la carte du hero telle quelle (trop chargée derrière du texte), l'insérer en SVG dans le HTML (3 copies, 10 Ko chacune, lue par les lecteurs d'écran). Coût : un fichier SVG de plus ; les réglages (taille, position, opacité) sont à ajuster au goût.
- Frise du déploiement : le cercle corail suit l'étape survolée. Sur mobile il suit l'étape touchée (pas de survol réel) ; à confirmer par l'utilisateur.
- Formulaire : « Nom et prénom » devient deux champs, prénom puis nom (côte à côte sur ordinateur, e-mail sur toute la largeur). Le champ Netlify `nom` devient `prenom` + `nom` ; les demandes déjà reçues gardent l'ancien format.
- Contact public : **contact@daybydoc.fr** dans le pied de page et la FAQ, à la place de contact@dbyd.fr. **Non traité :** les mentions légales, la politique de confidentialité et les données structurées (Organization 9troisquarts) gardent contact@dbyd.fr ; la notification Netlify des demandes reste sur contact@dbyd.fr (réglage Netlify). Coût : si la boîte contact@daybydoc.fr n'existe pas chez OVH, les messages des visiteurs sont perdus ; à créer ou rediriger avant la mise en ligne de cette branche.
- « Centrer les pictos » (intégrations) : précisé par l'utilisateur (« centre les 5 pictos sur chaque paragraphe ») ; picto, titre et texte de chacun des 5 éléments centrés, sur le site et dans les maquettes (version 150). Écarté : centrer le picto seul au-dessus d'un texte à gauche (décalage visuel). Coût : section « Connecté à vos outils » entièrement centrée, à annuler en une ligne si le texte doit rester à gauche.

## 2026-11-24

**Nouveau hero, bouton corail limité au hero** — la consigne `kit/daybydoc-hero/CONSIGNE.md` demande des boutons corail. Appliqué uniquement au bouton du hero (fond corail, texte `#082832`). Pourquoi : « le reste de la page ne change pas » ; le contraste est de 6,4:1 et le BRIEF n'interdit que le texte blanc sur corail. Remplace en partie la décision « boutons teal » du 2026-11-23 pour ce seul bouton. Coût : le hero a un bouton corail, les autres sections un bouton teal ou blanc ; à harmoniser si l'utilisateur le souhaite.

**Mise en page « ordinateur » du hero dès 1280 px** — en dessous, le visuel passe sous le texte. Pourquoi : entre 1180 et 1279 px la colonne de droite (528 px) est trop étroite pour les trois notifications sans chevauchement (vérifié en navigateur). Écarté : réduire les notifications. Coût : sur un écran de 1180 à 1279 px, le visuel est empilé alors qu'il tiendrait presque.

**Logo : on garde celui du site** — le `logo-daybydoc-couleur.svg` fourni avec le hero pèse 12 Ko contre 4 Ko ; il ne diffère que par un manifeste C2PA (métadonnées de provenance), le tracé est le même. Pourquoi : « le reste de la page ne change pas » et poids inutile. Coût : aucun visible.

**`kit/daybydoc-hero` reste local** — non versionné, comme tout `kit/`. Le contrôle `check:texts` s'en sert pour le texte du hero (les hero des six planches d'origine sont ignorés).

## 2026-11-23

**Dépôt déplacé vers `aleclercq-spec/site-daybydoc`** (compte personnel) — pourquoi : l'organisation `9troisquarts` n'était pas accessible depuis Netlify (installation de l'app à approuver), le dépôt personnel se connecte directement. Coût : le site client est dans un dépôt personnel ; pour que l'équipe le maintienne, transférer le dépôt dans l'organisation (GitHub > Settings > Transfer) et reconnecter Netlify.

**Netlify : Node 24 imposé** (`NODE_VERSION` dans `netlify.toml`) — Astro 7 exige Node >= 22.23.4 et Netlify peut utiliser une version plus ancienne par défaut.

**E-mail : un point est exigé dans le domaine** (attribut `pattern`) — `type="email"` accepte `a@b`, ce qui ferait arriver des demandes inutilisables. Actif aussi sans JavaScript. Coût : refuse les adresses sans point (réseaux internes), sans objet pour un site public.

**Un champ obligatoire rempli d'espaces est refusé** — identique à un champ vide.

**En-tête non collant sans JavaScript sous 1024 px** — sans JavaScript le menu reste déplié (281 px à 320 px de large) et masquerait les titres visés par les ancres. Trouvé à la relecture finale.

**Stack : Astro statique, CSS natif, scripts sans framework** — imposé par le BRIEF. Écarté : Tailwind, framework d'îles (poids inutile pour 5 pages).

**Boutons : teal sur fond clair, blanc sur fond teal** (option « Teal » de la maquette) — le BRIEF limite le corail à l'accent graphique. Validé par l'utilisateur. Voir l'entrée du 2026-11-24 pour le hero.

**Mobile et ordinateur : on suit la maquette de chaque format** — accordéon des profils sur mobile (ordre bureau, secrétariat, médecins, sans la phrase d'intro), colonne de gauche de la FAQ masquée sur mobile. Validé par l'utilisateur.

**`kit/` (maquettes, assets sources) hors du dépôt** — le dépôt ne contient que le site. Validé par l'utilisateur. Coût : `check:texts` est ignoré sur un clone sans `kit/`.

**Menu replié sous 1024 px (et non 768)** — cinq liens, « Se connecter » et le bouton ne tiennent pas en tablette. Les blocs profils passent en une colonne et la frise de déploiement devient verticale sous 1024 px pour la même raison ; les intégrations passent en trois colonnes sous 1100 px.

**Header et footer inclus par `Base.astro`** — pas de slots : évite de les répéter sur chaque page. Sans JavaScript, le burger est masqué et la navigation reste visible.

**Tableau avant/après en `div role="table"`** (ARIA) plutôt qu'en `<table>` — `display: grid` sur un vrai tableau perd sa sémantique sur certains Safari. En-têtes de colonne masqués visuellement (`sr-only`) sur mobile. Coût : de vieux Safari peuvent retirer ces rôles de l'arbre d'accessibilité (non testé sur VoiceOver).

**Accordéons (FAQ, profils) : `aria-expanded` rendu côté serveur, repli en CSS `:has()` sous `.js`** — pas de flash de contenu déplié ; sans JavaScript tout est visible.

**`novalidate` ajouté par le script** — sans JavaScript, la validation native reste active.

**Apparitions au défilement : masquage conditionné à `.reveal-ready`** (posée par le script quand l'observateur est actif) et non à `.js` — évite un contenu définitivement masqué si le script échoue.

**Vidéo : le lien de repli vers Vimeo devient un `<button>`** à l'initialisation du script — vrai bouton accessible, repli sans JavaScript.

**Pages légales depuis des `.md`** (collection Astro `legal`, sans frontmatter ; titre et description passés par la page) ; `white-space: pre-line` pour conserver les retours à la ligne des coordonnées.

**Textes de `/merci` et `/404` rédigés sans maquette** — à relire par l'utilisateur.

**Canonical sans `index.html`** — calculée depuis le chemin de la page ; `/merci` et `/404` ont aussi une canonical bien qu'en `noindex` (point mineur laissé).

**Contrôles de non-régression en `node:test`** (structure, textes, formulaire, vidéo, animations) et en Chrome (`check:requests`, hors `npm run check` car Chrome est requis).

## 2026-12-07 — Plus de « Se connecter » ; tous les champs du formulaire obligatoires

**Choisi** (commentaires de l'utilisateur sur le design) : supprimer le lien « Se connecter » de l'en-tête et du pied de page ; rendre téléphone, nombre de médecins et message obligatoires (les 8 champs le sont).

**Pourquoi :** demandé par l'utilisateur ; le site sert à obtenir des demandes de démo, pas à connecter les utilisateurs existants.

**Remplace** la décision du 2026-11-23 qui prévoyait « Se connecter » vers `https://dbyd.fr` et trois champs facultatifs.

**Coût si faux :** les utilisateurs existants n'ont plus de lien direct vers l'application (dbyd.fr) ; un champ obligatoire de plus peut décourager des demandes (surtout le téléphone). `check:texts` ignore « Se connecter » (`KNOWN_DIFFS`) car `kit/` le contient encore.

## 2026-12-07 — Contact du pied de page : contact@dbyd.fr

**Choisi** (demande de l'utilisateur) : le pied de page et la FAQ affichent `contact@dbyd.fr` ; plus aucune adresse `@daybydoc.fr` sur le site. Maquettes alignées.

**Remplace** la décision du 2026-11-25 (contact@daybydoc.fr partout sur le site).

**Pourquoi :** décidé par l'utilisateur.

**Coût si faux :** la boîte contact@daybydoc.fr, créée pour le site, n'est plus affichée ; elle reste utilisable.

## 2026-12-07 — Trois titres retouchés, point orange écarté sur celui des intégrations

**Choisi** (commentaires de l'utilisateur sur le design) : avant/après « Vos plannings sont trop critiques pour reposer sur un fichier Excel et beaucoup de bonne volonté » ; comment ça marche « Un fonctionnement simple et intuitif » ; intégrations « Connectivité, sécurité... DaybyDoc pense à tout » (trois points tels qu'écrits, D majuscule), avec le point orange à 0,14 em du « t » au lieu de 0,05 em. Maquettes alignées.

**Pourquoi :** textes fournis par l'utilisateur ; le point était collé au « t » final de « tout ».

**Remplace** les titres du 2026-11-25 pour ces trois sections. Écarté : élargir l'espace de tous les points (non demandé).

**Coût si faux :** les autres titres gardent un point à 0,05 em, un peu plus serré ; à harmoniser si l'écart se voit ailleurs.

## 2026-12-07 — Titre « Vos règles » : « règles de fonctionnement », point orange insécable

**Choisi** (commentaires de l'utilisateur sur le design) : « Votre ADOPS a ses règles de fonctionnement. DaybyDoc les applique » (seule la première phrase change ; la seconde est conservée, lecture du commentaire par défaut) ; le dernier mot et le point orange sont dans un `nowrap`, car le titre plus long renvoyait le point seul à la ligne sur desktop. Maquettes alignées.

**Pourquoi :** texte fourni par l'utilisateur ; un point seul sur sa ligne est disgracieux.

**Remplace** le titre du 2026-11-25 pour cette section.

**Coût si faux :** si le titre devait se limiter à « Votre ADOPS a ses règles de fonctionnement. », retirer la seconde phrase. Le `nowrap` ne vaut que pour ce titre ; les autres ne sont pas concernés tant qu'ils tiennent en moins de lignes.

## 2026-12-11 — Vidéo de présentation : fichier sur le site, section sous le hero, bouton du hero

**Choisi** (demandes de l'utilisateur et conseils validés) : la vidéo (56 s, sans voix ni sous-titres) est hébergée sur le site (`public/video/presentation.mp4`, 7,7 Mo, copiée telle quelle, sans recompression) et lue par un `<video>` natif ; une nouvelle section « DaybyDoc en une minute » vient juste après le hero ; le bouton corail du hero devient « Voir la présentation » (picto play, ancre `#presentation`). « Demander une démo » reste dans l'en-tête, la barre mobile, le bas de page et le formulaire. Le lien « Voir le témoignage de l'ADOPS59 » est conservé.

**Pourquoi :** sans son ni sous-titres, Vimeo n'apporte rien, et l'hébergement local garde la règle « aucune ressource tierce » sans élargir la CSP. `preload="none"` : rien n'est téléchargé avant le clic. Le titre « DaybyDoc en une minute » est une proposition (aucun texte fourni) ; l'affiche est la première image de la vidéo.

**Ajusté le 2026-12-11 (commentaire de l'utilisateur « réduire un peu l'espace blanc ») :** 200 px de blanc entre la vidéo et « Preuves » ramenés à 112 px (48 sous la vidéo, 64 au-dessus des preuves), sur ordinateur.

**Écarté :** Vimeo (service tiers, politique de confidentialité à étendre) ; remplacer le bouton de l'en-tête ; lecture automatique.

**Coût si faux :** le fichier pèse dans le dépôt (7,7 Mo, définitivement dans l'historique) et dans la bande passante Netlify ; pas de débit adaptatif. Si la vidéo grossit ou est trop vue, passer à Vimeo. La section blanche est suivie de « Preuves », blanche aussi : l'alternance blanc / teal est rompue à cet endroit, séparée seulement par le filet de 1 px ; changer le fond de l'une des deux si cela se voit.

## 2026-12-14 — Title et description visant « permanence des soins » et « régulation »

Choix : title `Logiciel de planning de garde de régulation et permanence des soins (ADOPS, maisons médicales, médecins mobiles)` ; description `Planning des gardes pour la permanence des soins et la régulation : ADOPS, maisons médicales, médecins mobiles... Répartition automatique selon vos règles, échanges et gardes vacantes.` Remplace le title `DaybyDoc - Planning des gardes ADOPS et maisons médicales` et l'ancienne description (décision du 2026-11-23).
Pourquoi : le site remontait sur « planning de garde ADOPS » mais pas sur « permanence des soins » ni « régulation », absents du title et de la description. Le title est le levier de référencement le plus fort.
Écarté : garder « DaybyDoc » dans le title (il l'allonge ; la marque ressort du domaine).
Coût si c'est faux : le title fait 114 caractères, Google n'en affiche qu'environ 60 et peut le réécrire ; la parenthèse est coupée dans les résultats. Ces requêtes sont très concurrentielles (ARS, sites institutionnels) : le gain n'est pas garanti et prendra des semaines. Les points de suspension de la description sont voulus par l'utilisateur.

## 2026-12-14 — Hero et FAQ enrichis pour « permanence des soins » et « régulation »

Choix : surtitre du hero reformulé avec « de permanence des soins » ; deux questions ajoutées en fin de FAQ (« DaybyDoc gère-t-il le planning de la régulation médicale ? », « Qu'est-ce que la permanence des soins ambulatoire (PDSA) ? »). Textes rédigés par Claude à la demande de l'utilisateur, absents des maquettes ; les faits viennent du site (plannings distincts, témoignage ADOPS59) et de la définition courante de la PDSA.
Pourquoi : ces expressions n'apparaissaient presque nulle part dans le texte visible ; une FAQ reprend les formulations des requêtes réelles.
Écarté : mettre les questions en tête (la première reste ouverte par défaut, sur l'adaptation à l'ADOPS) ; données structurées FAQ (non faites pour l'instant) ; pages dédiées (à valider).
Coût si c'est faux : textes à faire relire par l'utilisateur (définition PDSA en particulier) ; maquettes et site divergent sur ces deux points, `check:texts` n'est pas touché (il ne compare que les textes des maquettes).

## 2026-12-17 — Données structurées : FAQ, vidéo, lien LinkedIn de l'entreprise

Choix : FAQPage et VideoObject ajoutés à l'accueil ; `sameAs` de l'Organization = `https://www.linkedin.com/company/9troisquarts/` (adresse nettoyée : l'utilisateur a fourni `/about/?viewAsMember=true`, qui est un lien de navigation propre à son compte).
Pourquoi : aider Google et les moteurs d'IA à comprendre la page ; le concurrent Planali en publie. La FAQ est générée depuis les mêmes données que l'affichage pour que le JSON-LD ne contienne jamais un texte absent de la page (règle de Google).
Écarté : profils personnels (Person) des fondateurs, publiés dans le code de la page, à décider par eux ; page LinkedIn DaybyDoc (n'existe pas ou non fournie).
Coût si c'est faux : Google a restreint l'affichage enrichi des FAQ (2023) : gain direct limité. Durée et date de la vidéo sont en dur et deviennent fausses si la vidéo est remplacée.

## 2026-12-21 — Rubrique « Guides » plutôt que blog ou « Ressources »

Choix : rubrique `/guides` (lexique, étude de cas, guide pour choisir un outil), signée « l'équipe DaybyDoc », ajoutée au menu et au pied de page ; maquettes ajoutées au design avant le site.
Pourquoi : du contenu de fond rattrape le concurrent Planali (4 articles, 9 pages indexables contre 3) sur « permanence des soins » et « régulation » ; ces contenus ne se périment pas, un blog daté sans suite ferait abandonné. « Ressources » est le nom de Planali, « Guides » est clair et proche des requêtes. Signature organisation : un nom de personne apparaîtrait publiquement dans le code de la page (accord requis).
Écarté : blog, « En savoir plus » (libellé de lien), « Repères » et « Comprendre » (plus vagues) ; article expliquant la PDSA (les lecteurs la connaissent) ; promettre « tout est paramétrable » (une partie des règles est fixée par type de planning d'après la lecture du code).
Coût si c'est faux : 3 pages à entretenir ; l'équité est calculée par planning (pas sur tous les plannings d'un médecin), le texte ne promet donc qu'un objectif ; les comportements décrits viennent d'une lecture du code, pas d'un test dans l'application (à vérifier avant d'insister) ; une seule date de publication codée en dur.

**Précision (2026-12-21) : chiffre des plannings de l'ADOPS85** — « 11 plannings interdépendants » devient « +15 » sur l'accueil, pour s'accorder avec l'étude de cas (« plus de 15 plannings »). Fourni par l'utilisateur, non vérifié par Claude. Coût si c'est faux : un chiffre public inexact ; les maquettes gardent « 11 » jusqu'à resynchronisation.

## 2026-12-23 — Ordigard n'est plus cité sur le site

Choix : toutes les mentions d'Ordigard sont retirées (demande de l'utilisateur) : carte de la section Intégrations, fin du sous-titre du hero, question de la FAQ « DaybyDoc remplace-t-il Ordigard ? » (et ses données structurées), entrée et description du lexique, texte prévu pour le guide « Tableau de garde ». Remplace, dans la décision du 2026-12-22 sur le lot référencement, la mention « l'outil reste cité sur l'accueil, dans la FAQ et le lexique ».
Pourquoi : demande de l'utilisateur, motif non précisé. La grille des intégrations passe à 4 colonnes, puis 2 sous 1100 px pour ne pas laisser un élément seul sur sa ligne.
Limite : les maquettes gardent ces textes, ajoutés aux écarts connus de `check:texts`. Un test vérifie qu'aucune page ne cite Ordigard.
Coût si c'est faux : le site ne dit plus que le planning est transmis à l'Ordre sans ressaisie, et perd sa visibilité sur « ordigard » ; textes à rétablir depuis l'historique git.

## 2026-12-23 — ADOPS59 masquée temporairement par un réglage

Choix : toutes les références à l'ADOPS59 dépendent d'une seule ligne, `AFFICHER_ADOPS59` dans `src/reglages.mjs` (demande de l'utilisateur, qui veut pouvoir republier vite). Les textes restent dans le code, pas dans les pages publiées.
Pourquoi : republier en une ligne, sans restaurer d'anciens fichiers ; un test vérifie qu'aucune page ne garde de trace ni de lien mort quand le réglage est à `false`.
Écarté : supprimer puis rétablir par git (conflits probables avec le lot référencement) ; masquer en CSS (le contenu resterait lisible par Google).
Limites : la vidéo de présentation cite l'ADOPS59 et Ordigard dans l'image, à remplacer ou retirer séparément ; Intégrations et Équipe, toutes deux sur fond teal, se suivent tant que le témoignage est masqué ; le lot référencement en préparation cite aussi l'ADOPS59.
Coût si c'est faux : le site perd son seul témoignage client et une référence sur deux.

## 2026-12-23 — Vidéo de présentation masquée, bouton du hero vers la démo

Choix : la section vidéo dépend de `AFFICHER_PRESENTATION` (`src/reglages.mjs`), à `false` ; le bouton corail du hero devient « Demander une démo » vers `#demo` (accord de l'utilisateur). Suspend, tant que la vidéo est masquée, le choix de ne pas avoir de bouton démo dans le hero.
Pourquoi : la vidéo montre dans l'image l'ADOPS59, une carte « Ordigard » et « 11 plannings » au lieu de +15. Réglage distinct de celui de l'ADOPS59 : une vidéo corrigée pourra revenir avant l'ADOPS59.
Le fichier est aussi retiré du site construit, sinon il resterait lisible à son adresse directe, déjà transmise à Google.
Coût si c'est faux : plus aucune vidéo sur l'accueil ; Google peut signaler la disparition de la vidéo dans la Search Console.

## 2026-12-23 — Filet entre Intégrations et Équipe tant que le témoignage est masqué

Choix : filet clair de 1 px, à la largeur du contenu, identique à celui de la section Intégrations ; il disparaît quand `AFFICHER_ADOPS59` repasse à `true` (demande de l'utilisateur).
Pourquoi : sans le témoignage, les deux sections teal se confondaient. Écarté : passer Équipe sur fond blanc, elle se confondrait avec Déploiement.
Coût si c'est faux : nul, une classe à retirer.
