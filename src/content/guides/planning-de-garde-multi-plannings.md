---
title: "Plannings de garde multiples, créneaux différents : une complexité que DaybyDoc sait gérer"
description: "Régulation, médecins mobiles, maisons médicales, plusieurs secteurs : pourquoi gérer plus de 15 plannings de garde en parallèle n’est pas un simple tableau de garde, et comment un outil peut s’y prendre."
tag: Étude de cas
order: 2
summary: "Plus de 15 plannings en parallèle : pourquoi ce n’est pas un simple tableau de garde, et comment un outil peut s’y prendre."
lead: "Régulation, médecins mobiles, maisons médicales, plusieurs secteurs : une ADOPS comme l’ADOPS85 gère plus de 15 plannings qui vivent en même temps. Voici pourquoi c’est un autre problème qu’un simple tableau de garde, et comment un outil peut s’y prendre."
---
## Plusieurs plannings, plusieurs façons de fonctionner

Chaque planning a ses propres créneaux. Un même médecin peut figurer sur plusieurs d’entre eux, et chaque secteur a ses usages. À cela s’ajoutent les règles de l’ADOPS : combien de gardes d’affilée, dans quel ordre les médecins sont servis, et des règles différentes selon qu’on est installé, remplaçant ou junior.

## Le risque le plus concret : le double positionnement

Un médecin placé sur deux créneaux en même temps, ou sur deux créneaux qui se chevauchent à deux endroits différents. À la main, les plannings sont tenus séparément : l’erreur est facile à faire et difficile à voir. Et le corriger ne suffit pas : il faut aussi garder une répartition équitable, pour qu’éviter un doublon ne crée un déséquilibre dans la répartition.

## Ce que fait DaybyDoc

- **Pas de chevauchement dans la répartition automatique.** Elle tient compte des gardes du médecin sur tous les autres plannings.
- **Une alerte à la saisie manuelle**, avant l’enregistrement, quand un placement se chevauche ou ne laisse pas assez de temps entre deux gardes, y compris sur un autre planning.
- **Des règles de répartition propres à chaque type de planning** (garde de secteur, régulation, médecins mobiles), avec des choix à chaque lancement : quels médecins inclure, remplaçants compris ou non, et quel résultat retenir parmi plusieurs calculs.
- **Les indisponibilités et les créneaux liés** respectés, les jours fériés et les ponts pourvus en premier.
- **Les gardes vacantes** visibles dans une liste dédiée : le médecin peut demander une garde, le gestionnaire accepte ou refuse, et l’outil peut proposer des médecins pour les seules places restées vides, en indiquant pourquoi une place est restée vide.

## L’objectif

Le moins de gardes vacantes possible, dans le respect du règlement, du principe d’équité et sans doublon.

## Quand le standard ne suffit pas

Quand une ADOPS a une règle qui n’existe pas dans l’outil, notre équipe peut l’étudier. Quand elle peut servir à d’autres ADOPS, elle rejoint le socle ; sinon, elle se développe sur devis.
