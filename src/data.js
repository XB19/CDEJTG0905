// Contenu du site du CDEJ TG0905 « Amenouveve ».
// Tout le texte du site se modifie ici. Les champs vides ('' ou []) ne s'affichent pas.

export const contact = {
  nom: 'CDEJ TG0905',
  nomComplet: "Centre de Développement de l'Enfant et du Jeune",
  surnom: 'Amenouveve',
  partenaire: 'Compassion Togo',
  slogan: "Chaque enfant est une clé pour l'avenir.",
  ville: 'Grand Lomé, Togo',
  // À COMPLÉTER : adresse précise, église partenaire, téléphones, e-mail.
  adresse: '',
  eglise: '',
  tel: [],
  email: '',
}

export const nav = [
  { id: 'apropos', label: 'À propos' },
  { id: 'programme', label: 'Programme' },
  { id: 'actions', label: 'Nos actions' },
  { id: 'jeunes', label: 'Nos jeunes' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  titre: 'Libérer les enfants de la pauvreté au nom de Jésus',
  texte: "Au CDEJ TG0905, chaque enfant est accueilli, accompagné et encouragé à devenir tout ce que Dieu a prévu pour lui.",
  // Vidéo de fond (lien Vimeo « player » en mode background).
  video: 'https://player.vimeo.com/video/1103141621?dnt=1&transparent=0&playsinline=1&h=b95d1b27af&background=1&autoplay=1&loop=1&muted=1',
  // Photo affichée tout de suite, puis tant que la vidéo n'a pas commencé à jouer (connexion lente, vidéo bloquée…).
  // Vide = fond aux couleurs du logo.
  image: 'images/hero-poster.jpg',
  // Repères affichés dans la carte d'accueil.
  reperes: [
    { icon: 'Church', texte: "Un programme de l'Église locale" },
    { icon: 'Sparkles', texte: 'Un accompagnement de l\'enfance à l\'âge adulte' },
    { icon: 'HandHeart', texte: 'Partenaire de Compassion Togo' },
  ],
}

export const protection = {
  titre: "La protection de l'enfant est notre priorité.",
  lien: 'Notre engagement',
}

export const apropos = {
  titre: 'Un enfant aimé est un enfant qui se relève',
  paragraphes: [
    "Le Centre de Développement de l'Enfant et du Jeune TG0905 « Amenouveve » est un programme de l'Église locale, mené en partenariat avec Compassion Togo. Il accueille des enfants issus de familles vulnérables et les accompagne de l'enfance jusqu'à l'âge adulte.",
    "Quand un enfant est pris en charge dans tout son être (son esprit, son corps et son cœur), il découvre qu'il est aimé de Dieu et qu'il a de la valeur. Cette certitude lui donne la force de construire un avenir meilleur, pour lui, sa famille et sa communauté.",
  ],
}

// Les 4 domaines du développement holistique.
export const domaines = [
  {
    icon: 'BookOpen',
    couleur: 'indigo',
    titre: 'Spirituel',
    texte: "Enseignements bibliques, louange et accompagnement : l'enfant découvre l'amour de Dieu et bâtit sa vie sur des valeurs solides.",
  },
  {
    icon: 'GraduationCap',
    couleur: 'green',
    titre: 'Intellectuel',
    texte: "Suivi scolaire, fournitures, orientation et formation professionnelle pour réussir à l'école et dans la vie.",
  },
  {
    icon: 'HeartPulse',
    couleur: 'orange',
    titre: 'Physique',
    texte: "Suivi médical, hygiène, nutrition et sport : un enfant en bonne santé apprend et grandit mieux.",
  },
  {
    icon: 'Smile',
    couleur: 'yellow',
    titre: 'Socio-émotionnel',
    texte: "Protection, estime de soi, vie en groupe et leadership, avec les parents associés au parcours de leur enfant.",
  },
]

// Cartes du carrousel « Le CDEJ en action » : activités régulières et projets des jeunes.
export const actions = [
  {
    categorie: 'Projet des jeunes',
    titre: 'Ensemble, protégeons l\'environnement',
    texte: "Campagne d'affiches parlantes : poubelles, sachets biodégradables, arbres plantés chaque année.",
    image: 'images/projet-environnement.jpg',
  },
  {
    categorie: 'Projet des jeunes',
    titre: 'Collecte des ordures et gaz biologique',
    texte: 'Un service de collecte des ordures à Zopomahé et Zossimé, et leur transformation en gaz biologique.',
    image: 'images/gaz-biologique.jpg',
  },
  {
    categorie: 'Formation',
    titre: 'Causerie « Gardons notre environnement sain »',
    texte: 'Comprendre la pollution au Togo, recycler, composter et produire du biogaz.',
    icon: 'Recycle',
    couleur: 'green',
  },
  {
    categorie: 'Activité',
    titre: 'Éveil spirituel',
    texte: 'Cultes des enfants, chants, sketchs, mémorisation de versets, camps pour les adolescents.',
    icon: 'BookOpen',
    couleur: 'indigo',
  },
  {
    categorie: 'Activité',
    titre: 'Appui scolaire',
    texte: 'Suivi des résultats, séances de soutien et kits pour la rentrée scolaire.',
    icon: 'GraduationCap',
    couleur: 'green',
  },
  {
    categorie: 'Activité',
    titre: 'Santé et nutrition',
    texte: "Bilans de santé, prise en charge des soins, causeries sur l'hygiène et le paludisme.",
    icon: 'HeartPulse',
    couleur: 'orange',
  },
  {
    categorie: 'Activité',
    titre: 'Fêtes et célébrations',
    texte: "Noël, journée de l'enfant, activités sportives et culturelles : grandir dans la joie.",
    icon: 'Sparkles',
    couleur: 'yellow',
  },
]

// Grande bannière « Nos jeunes ».
export const jeunes = {
  titre: 'Nos jeunes, acteurs du changement dans leur communauté',
  texte: "Au CDEJ, les jeunes ne font pas que recevoir : ils montent leurs propres projets. Collecte des ordures, production de gaz biologique, campagnes de sensibilisation : ils prennent soin de leur quartier et de leur environnement.",
  etapes: [
    { titre: 'Ils observent', texte: 'Les jeunes repèrent un problème réel dans leur communauté, comme les dépotoirs sauvages.' },
    { titre: 'Ils se forment', texte: 'Causeries et ateliers au centre : recyclage, compostage, biogaz, entrepreneuriat.' },
    { titre: 'Ils agissent', texte: 'Affiches, collecte des ordures et projets concrets à Zopomahé et Zossimé.' },
  ],
}

export const engagements = {
  titre: 'Nos engagements',
  objectifs: [
    'Accompagner chaque enfant dans les quatre domaines de son développement.',
    "Soutenir la scolarité et lutter contre l'abandon scolaire.",
    "Veiller à la santé, à l'hygiène et à la nutrition des enfants.",
    "Protéger les enfants contre toute forme d'abus et de négligence.",
    'Former des jeunes responsables, entreprenants et engagés.',
    "Impliquer les parents et l'Église locale dans l'épanouissement de l'enfant.",
  ],
  publics: [
    { label: 'Enfants', icon: 'Baby' },
    { label: 'Adolescents', icon: 'Smile' },
    { label: 'Jeunes', icon: 'UserRound' },
    { label: 'Parents', icon: 'Users' },
    { label: 'Église locale', icon: 'Church' },
    { label: 'Communauté', icon: 'House' },
  ],
}

export const sujets = ['Demande générale', 'Visite du centre', 'Partenariat', 'Autre']

export const footerLiens = [
  { titre: 'Le CDEJ', liens: [['À propos', 'apropos'], ['Programme', 'programme'], ['Nos engagements', 'engagements']] },
  { titre: 'Nos activités', liens: [['Le CDEJ en action', 'actions'], ['Nos jeunes', 'jeunes'], ['Nous contacter', 'contact']] },
]
