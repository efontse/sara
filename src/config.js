/**
 * CONFIGURATION PERSONNALISABLE
 * ---------------------------------
 * Modifie ce fichier pour personnaliser facilement le site.
 * - Pour les photos : place tes images dans /public/photos puis indique le chemin (ex: "/photos/souvenir-1.jpg").
 * - Pour la musique : place ton fichier dans /public puis indique le chemin (ex: "/musique.mp3").
 */

export const SITE = {
  dateLabel: '16 DÉCEMBRE',
  dateSignature: '16 · 12 · 2026',
}

export const RECIPIENT = {
  fullName: 'Dr Mbath Eyock Sara Frida',
  shortName: 'Sara Frida',
  titleLine: 'Ma grande sœur, ma docteure préférée… et accessoirement,',
  titleLine2: 'la membre la plus chanceuse de la famille du chef. 😌',
}

export const SENDER = {
  signature: 'Avec tout mon amour ❤️',
  signatureFrom: 'Avec tout mon amour, ton chef de famille préféré. ❤️',
  footer: 'Fait avec tout mon amour, par ton chef de famille préféré. ❤️',
}

export const HERO = {
  eyebrow: 'UNE JOURNÉE SPÉCIALE',
  title: 'Joyeux',
  titleLine2: 'Anniversaire',
  cta: 'Découvre ta surprise',
}

export const HEART_NOTE = {
  kicker: 'POUR TOI',
  title: 'Un petit mot du cœur',
  cardTo: 'À Dr Mbath Eyock Sara Frida, la plus merveilleuse des grandes sœurs',
  greeting: 'Ma chère Sara Frida,',
  paragraphs: [
    "Aujourd'hui, je célèbre bien plus qu'une docteure brillante : je célèbre une grande sœur exceptionnelle, une femme forte, déterminée et au cœur immense. ❤️",
    "J'ai tellement d'admiration pour la personne que tu es et tellement de chance de t'avoir dans ma vie. Même si, rappelons-le, je reste et demeure le véritable chef de famille !😂",
    "e te souhaite une vie aussi belle que ton cœur, une carrière remplie de succès et des rêves qui deviennent réalité. Que Dieu veille sur toi et t'accorde le meilleur.💖",
  ],
  closing: 'Joyeux anniversaire, Doc ! 🎂',
  from: '— Avec tout mon amour, ton chef de famille ❤️',
  button: 'Encore !',
  buttonInitial: 'Un petit éclat',
}

export const LOVE_NOTES = [
  "Le chef de famille a parlé : aujourd'hui, tu as le droit d'être la reine. 👑",
  "Même les meilleures docteures ont besoin d'une pause... ordre du chef de famille.",
  "Tu soignes le monde entier, mais n'oublie pas : ici, c'est moi le boss. 😌",
  "Une grande sœur comme toi, c'est un cadeau pour toute la vie.",
  "Ta carrière sera aussi magnifique que ton cœur. Je le sais déjà.",
]

export const GALLERY = {
  kicker: 'SOUVENIRS',
  title: 'Petits moments, grands souvenirs',
  subtitle: 'Quelques instants précieux.',
  // Ajoute tes photos dans public/photos et remplace src par "/photos/nom-du-fichier.jpg"
  items: [
    { src: '/photos/photo-1.jpeg', caption: 'Un moment précieux ' },
    { src: '/photos/photo-2.jpeg', caption: 'Un sourire inoubliable' },
    { src: '/photos/photo-3.jpeg', caption: 'Un souvenir qui réchauffe le cœur' },
    { src: '/photos/photo-4.jpeg', caption: 'Un beau moment' },
    { src: '/photos/photo-6.jpeg', caption: 'Un instant à garder' },
    { src: '/photos/photo-7.jpeg', caption: 'Et beaucoup d’amour' },
  ],
}

export const LETTER = {
  kicker: 'UNE LETTRE POUR TOI',
  title: 'Quelques mots que je voulais te dire...',
  envelopeTo: 'À toi, ma grande sœur',
  envelopeFrom: 'De la part de ton chef de famille',
  // Modifie librement ce message
  body: [
    "Ma chère Sara Frida,",
    "Il y a des personnes qui rendent la vie plus douce rien qu'en étant là. Toi, tu fais partie de ces personnes-là. En tant que grande sœur, tu as toujours été un modèle. En tant que docteure, tu es une source de fierté immense.",
    "Je te taquine souvent en disant que je suis le chef de famille, mais au fond, c'est ma façon de te dire que je t'aime, que je tiens à toi et que je serai toujours là pour toi.",
    "Continue de briller, de rêver grand et de prendre soin de toi comme tu prends soin des autres. Ta belle carrière ne fait que commencer, et le meilleur est encore devant toi.",
  ],
  signature: 'Avec tout mon amour,',
  signatureName: 'Ton chef de famille ❤️',
}

export const CAKE = {
  kicker: 'UNE PETITE SURPRISE',
  title: 'Fais un vœu',
  subtitle: 'Ferme les yeux, fais un vœu... puis souffle les bougies.',
  button: 'Fais un vœu',
  blownButton: 'Rallumer les bougies',
  afterWish: 'Que cette nouvelle année de ta vie soit encore plus belle que toutes celles qui l\'ont précédée.',
}

export const FINALE = {
  title: 'Joyeux anniversaire, AaaFRIIIII !',
  message:
    'Que Dieu continue de guider tes pas, de bénir tes projets, de protéger ton sourire et de faire grandir tout ce qui est beau en toi. Tu mérites tellement de belles choses.',
  signature: 'Avec tout mon amour ❤️',
}

export const MUSIC = {
  // Place ton fichier audio dans /public (ex: /musique.mp3) puis indique le chemin ici.
  src: '/reckless.mpeg',
  label: 'Reckless',
}
