/**
 * Jeu de données de démonstration.
 *
 * Les projets sont volontairement variés (technique, artistique, associatif,
 * universitaire) pour montrer que Progresy ne s'adresse pas qu'aux développeurs.
 * Les dates sont relatives à aujourd'hui afin que les températures restent
 * cohérentes quelle que soit la date de la démo.
 */

const DAY = 24 * 60 * 60 * 1000

/** Date située il y a `days` jours, au format ISO. */
export function daysAgo(days) {
  return new Date(Date.now() - days * DAY).toISOString()
}

export const currentUser = {
  id: "u_1",
  name: "Hery",
  email: "hery@example.mg",
}

export const projects = [
  {
    id: "p_1",
    ownerId: "u_1",
    title: "Application de recettes malgaches",
    field: "Développement",
    summary:
      "Une application pour rassembler les recettes de famille avant qu'elles ne se perdent.",
    lastActivityAt: daysAgo(94),
    createdAt: daysAgo(300),
    progress: 75,
    visibility: "private",
    why: "Ma grand-mère ne les a jamais écrites. Je veux que mes cousins y aient accès.",
    steps: [
      { id: "s_1", label: "Maquettes des 6 écrans", done: true },
      { id: "s_2", label: "Base de données modélisée", done: true },
      { id: "s_3", label: "Authentification", done: true },
      { id: "s_4", label: "Écran de paiement", done: false },
      { id: "s_5", label: "Mise en ligne", done: false },
    ],
    nextStep: {
      label: "Rouvrir la maquette de l'écran de paiement et poser les champs du formulaire.",
      minutes: 15,
    },
    lastNote: "J'étais bloqué sur le choix du prestataire de paiement. Mvola serait plus simple.",
    wins: ["43 recettes déjà saisies", "3 amis ont testé la bêta"],
  },
  {
    id: "p_2",
    ownerId: "u_1",
    title: "Mémoire sur l'agroforesterie",
    field: "Recherche",
    summary: "Mémoire de master sur les pratiques agroforestières dans la région Analamanga.",
    lastActivityAt: daysAgo(18),
    createdAt: daysAgo(210),
    progress: 55,
    visibility: "private",
    why: "C'est ce qui me manque pour valider mon diplôme.",
    steps: [
      { id: "s_1", label: "Revue de littérature", done: true },
      { id: "s_2", label: "Entretiens de terrain (12)", done: true },
      { id: "s_3", label: "Analyse des données", done: false },
      { id: "s_4", label: "Rédaction des résultats", done: false },
    ],
    nextStep: {
      label: "Relire trois entretiens et surligner ce qui revient le plus souvent.",
      minutes: 20,
    },
    lastNote: "Les entretiens 4 et 9 se contredisent sur les rendements. À creuser.",
    wins: ["12 entretiens menés", "Directeur de mémoire d'accord sur le plan"],
  },
  {
    id: "p_3",
    ownerId: "u_1",
    title: "Carnet de croquis urbains",
    field: "Création",
    summary: "Une série de dessins des quartiers d'Antananarivo, un par semaine.",
    lastActivityAt: daysAgo(4),
    createdAt: daysAgo(120),
    progress: 40,
    visibility: "private",
    why: "Dessiner me calme, et la ville change vite.",
    steps: [
      { id: "s_1", label: "Choisir le format et le papier", done: true },
      { id: "s_2", label: "10 premiers croquis", done: true },
      { id: "s_3", label: "20 croquis", done: false },
      { id: "s_4", label: "Exposition de quartier", done: false },
    ],
    nextStep: { label: "Dessiner la vue depuis la fenêtre, 10 minutes chrono.", minutes: 10 },
    lastNote: "Le croquis d'Analakely est le meilleur jusqu'ici.",
    wins: ["11 croquis terminés", "Série postée en ligne, retours positifs"],
  },
  {
    id: "p_4",
    ownerId: "u_1",
    title: "Boutique en ligne d'artisanat",
    field: "Entrepreneuriat",
    summary: "Vendre les vanneries d'un atelier de Fianarantsoa à l'international.",
    lastActivityAt: daysAgo(260),
    createdAt: daysAgo(400),
    progress: 30,
    visibility: "private",
    why: "L'atelier a le savoir-faire mais aucune visibilité hors du marché local.",
    steps: [
      { id: "s_1", label: "Photos des 20 produits", done: true },
      { id: "s_2", label: "Nom et logo", done: true },
      { id: "s_3", label: "Site de vente", done: false },
      { id: "s_4", label: "Logistique d'expédition", done: false },
    ],
    nextStep: {
      label: "Écrire la fiche descriptive d'un seul produit, celui qui se vend le mieux.",
      minutes: 15,
    },
    lastNote: "Les frais de port tuent la marge. Voir le groupage.",
    wins: ["20 produits photographiés", "L'atelier est partant"],
  },
  {
    id: "p_5",
    ownerId: "u_1",
    title: "Cours de guitare enregistrés",
    field: "Éducation",
    summary: "Dix leçons vidéo pour débutants, en malgache.",
    lastActivityAt: daysAgo(45),
    createdAt: daysAgo(150),
    progress: 20,
    visibility: "private",
    why: "Il n'existe presque rien pour apprendre la guitare en malgache.",
    steps: [
      { id: "s_1", label: "Plan des 10 leçons", done: true },
      { id: "s_2", label: "Leçon 1 tournée", done: true },
      { id: "s_3", label: "Leçons 2 à 5", done: false },
      { id: "s_4", label: "Montage et publication", done: false },
    ],
    nextStep: { label: "Réécouter la leçon 1 et noter ce qu'il faut refaire.", minutes: 12 },
    lastNote: "Le son de la leçon 1 est trop faible. Micro à revoir.",
    wins: ["Plan complet des 10 leçons", "Leçon 1 tournée en entier"],
  },
]

/** Projets abandonnés par d'autres, ouverts à la reprise. */
export const openProjects = [
  {
    id: "o_1",
    ownerId: "u_9",
    ownerName: "Tiana",
    title: "Carte des fontaines d'Antananarivo",
    field: "Cartographie citoyenne",
    summary: "Recenser les points d'eau publics et leur état de fonctionnement.",
    lastActivityAt: daysAgo(210),
    progress: 62,
    visibility: "open",
    left: "Base de 340 points relevés, application mobile à finir.",
    interested: 4,
    why: "Savoir quelles fontaines marchent vraiment change le quotidien de quartiers entiers.",
    wins: ["340 points relevés sur le terrain", "Jeu de données nettoyé et documenté"],
  },
  {
    id: "o_2",
    ownerId: "u_7",
    ownerName: "Fanja",
    title: "Manuel de maths en malgache",
    field: "Éducation",
    summary: "Un manuel de mathématiques de collège entièrement en langue malgache.",
    lastActivityAt: daysAgo(380),
    progress: 45,
    visibility: "open",
    left: "Six chapitres rédigés et relus, il en reste sept.",
    interested: 9,
    why: "Beaucoup d'élèves décrochent parce qu'ils apprennent dans une langue seconde.",
    wins: ["6 chapitres relus par deux enseignants", "Maquette de mise en page validée"],
  },
  {
    id: "o_3",
    ownerId: "u_4",
    ownerName: "Rado",
    title: "Podcast sur les métiers oubliés",
    field: "Média",
    summary: "Recueillir la parole d'artisans dont les métiers disparaissent.",
    lastActivityAt: daysAgo(150),
    progress: 30,
    visibility: "open",
    left: "Trois interviews enregistrées, montage à reprendre.",
    interested: 2,
    why: "Ces gens partiront avec leur savoir si personne ne les enregistre.",
    wins: ["3 interviews d'une heure enregistrées", "Habillage sonore composé"],
  },
  {
    id: "o_4",
    ownerId: "u_12",
    ownerName: "Miora",
    title: "Traduction d'un jeu éducatif",
    field: "Développement",
    summary: "Adapter un jeu libre d'apprentissage de la lecture en malgache.",
    lastActivityAt: daysAgo(95),
    progress: 70,
    visibility: "open",
    left: "Interface traduite à 70 %, il reste les niveaux avancés.",
    interested: 6,
    why: "Le jeu est excellent mais inaccessible aux enfants qui ne lisent pas le français.",
    wins: ["1 200 chaînes traduites", "Accord de l'équipe d'origine"],
  },
]
