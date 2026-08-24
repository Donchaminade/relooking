import { Product, CategoryItem, ServicePillar, MetricStat, Testimonial } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_gentleman_1787175093744.jpg';
export const ATELIER_IMAGE = '/src/assets/images/atelier_tailor_1787175163199.jpg';
export const CONSULTATION_BG = '/src/assets/images/consultation_bg_1787175174932.jpg';

export const METRIC_STATS: MetricStat[] = [
  {
    value: '213K',
    numericTarget: 213,
    suffix: 'K',
    label: "J'AIME"
  },
  {
    value: '30K',
    numericTarget: 30,
    suffix: 'K',
    label: 'FOLLOWERS'
  },
  {
    value: '10 ans',
    numericTarget: 10,
    suffix: ' ans',
    label: "D'ÉLÉGANCE"
  }
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'sur-mesure',
    title: 'Sur-mesure',
    subtitle: 'Prise de mesures, 3 essayages, coupe unique.',
    icon: 'Scissors'
  },
  {
    id: 'conseil-image',
    title: 'Conseil en image',
    subtitle: 'Un style qui raconte votre ambition.',
    icon: 'Crown'
  },
  {
    id: 'matieres-nobles',
    title: 'Matières nobles',
    subtitle: 'Laines italiennes, soies, cuirs patinés.',
    icon: 'Sparkles'
  },
  {
    id: 'livraison-afrique',
    title: 'Livraison Afrique',
    subtitle: 'Expédition soignée partout dans la sous-région.',
    icon: 'Truck'
  }
];

export const CATEGORIES_DATA: CategoryItem[] = [
  {
    id: 'cat-costumes',
    categoryKey: 'costumes',
    name: 'Costumes',
    subtitle: 'L’art sartorial à la perfection',
    description: 'Coupes sur mesure, tissus nobles, silhouette qui impose le respect.',
    pieceCount: 18,
    image: '/src/assets/images/costume_signature_1787175093744.jpg'
  },
  {
    id: 'cat-chemises',
    categoryKey: 'chemises',
    name: 'Chemises',
    subtitle: 'L’excellence au contact de votre peau',
    description: 'Cotons égyptiens, cols structurés, finitions à la main.',
    pieceCount: 24,
    image: '/src/assets/images/chemise_coton_1787175116505.jpg'
  },
  {
    id: 'cat-cravates',
    categoryKey: 'cravates',
    name: 'Cravates & Nœuds',
    subtitle: 'L’accent de distinction ultime',
    description: 'La signature finale d\'un look qui parle avant vous.',
    pieceCount: 32,
    image: '/src/assets/images/cravate_soie_1787175129096.jpg'
  },
  {
    id: 'cat-chaussures',
    categoryKey: 'chaussures',
    name: 'Chaussures',
    subtitle: 'Le socle d’une allure inébranlable',
    description: 'Cuirs patinés, montage cousu, élégance qui dure.',
    pieceCount: 14,
    image: '/src/assets/images/chaussures_derby_1787175141042.jpg'
  },
  {
    id: 'cat-accessoires',
    categoryKey: 'accessoires',
    name: 'Accessoires',
    subtitle: 'La précision dans le détail',
    description: 'Montres, ceintures, lunettes, boutons de manchette : les détails qui signent.',
    pieceCount: 28,
    image: '/src/assets/images/cravate_soie_1787175129096.jpg'
  },
  {
    id: 'cat-wax',
    categoryKey: 'wax',
    name: 'Collection Wax',
    subtitle: 'Haute couture africaine contemporaine',
    description: 'L\'identité africaine sublimée par la haute couture.',
    pieceCount: 12,
    image: '/src/assets/images/veste_wax_1787175152917.jpg'
  }
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: 'prod-costume-signature',
    name: 'Costume Signature Bleu Céleste',
    category: 'costumes',
    categoryLabel: 'Costumes',
    priceFCFA: 245000,
    description: 'Costume trois-pièces d’exception en laine Super 150s italienne. Épaules napolitaines sculptées à la main, plastron flottant en crin de cheval et doublure en soie sauvage.',
    image: '/src/assets/images/costume_signature_1787175105908.jpg',
    tag: 'Signature 2026',
    fabric: '100% Laine Vierge Super 150s d’Italie',
    origin: 'Atelier Relooking Lomé & Tissus Biella',
    fit: 'Coupe Milanaise semi-ajustée ou Sur-mesure intégrale',
    deliveryEstimate: '10 à 14 jours (3 essayages inclus)',
    features: [
      'Entoilage traditionnel semi-traditionnel ou bespoke',
      'Boutonnières milanaises cousues au fil de soie',
      'Boutons en corne véritable gravés Relooking',
      'Gilet croisé 6 boutons assorti'
    ]
  },
  {
    id: 'prod-chemise-egyptienne',
    name: 'Chemise Coton Égyptien Giza 87',
    category: 'chemises',
    categoryLabel: 'Chemises',
    priceFCFA: 42000,
    description: 'Chemise formelle réalisée dans un coton égyptien à fibres extra-longues. Douceur soyeuse, col français renforcé et boutons en nacre d’Australie montés sur pied.',
    image: '/src/assets/images/chemise_coton_1787175116505.jpg',
    tag: 'Essentiel',
    fabric: '100% Coton Égyptien Double Retors 140/2',
    origin: 'Tissé en Égypte & Confection Lomé',
    fit: 'Tailored Fit avec pinces d’aisance au dos',
    deliveryEstimate: 'Disponible immédiatement ou sur-mesure sous 4 jours',
    features: [
      'Baleines de col amovibles en laiton poli',
      'Boutons en véritable nacre cousus en patte d’oie',
      'Coutures anglaises à 8 points au centimètre',
      'Poignets mousquetaires ou biseautés au choix'
    ]
  },
  {
    id: 'prod-cravate-soie-vert-or',
    name: 'Cravate Soie Vert & Or Impérial',
    category: 'cravates',
    categoryLabel: 'Cravates & Nœuds',
    priceFCFA: 18500,
    description: 'Cravate 7 plis d’artisan confectionnée dans une soie jacquard tissée à Côme. Teinte vert forêt aux reflets dorés solaires, parfaite pour les cérémonies et sommets.',
    image: '/src/assets/images/cravate_soie_1787175129096.jpg',
    tag: 'Édition Cérémonie',
    fabric: '100% Soie de Côme Jacquard 7-Plis',
    origin: 'Côme (Italie) & Assemblage Lomé',
    fit: 'Largeur standard 8 cm ou 7.5 cm moderne',
    deliveryEstimate: 'Disponible en boutique & expédition 24h',
    features: [
      'Montage 7 plis sans triplure synthétique',
      'Fil de réserve d’aisance à nœud coulissant',
      'Finition roulottée à la main aux extrémités',
      'Pochette de costume coordonnée offerte'
    ]
  },
  {
    id: 'prod-derby-cognac',
    name: 'Derby Cuir Cognac Patiné Main',
    category: 'chaussures',
    categoryLabel: 'Chaussures',
    priceFCFA: 95000,
    description: 'Soulier derby à bout fleuri façonné dans un cuir de veau pleine fleur français. Patine appliquée à la main par notre maître bottier, montage Blake pour une flexibilité immédiate.',
    image: '/src/assets/images/chaussures_derby_1787175141042.jpg',
    tag: 'Artisanal',
    fabric: 'Cuir Box-Calf Pleine Fleur des Tanneries du Puy',
    origin: 'Montage artisanal & patine Lomé',
    fit: 'Forme confort galbée avec cambrion renforcé',
    deliveryEstimate: 'En stock (Pointures 39 à 46) ou patine personnalisée 7j',
    features: [
      'Semelle cuir tannage végétal extra-lente',
      'Patine glacée aux cires d’abeille naturelles',
      'Doublure intégrale en cuir de veau respirant',
      'Paire d’embauchoirs en cèdre massif incluse'
    ]
  },
  {
    id: 'prod-veste-wax-prestige',
    name: 'Veste Wax Prestige Haute Couture',
    category: 'wax',
    categoryLabel: 'Collection Wax',
    priceFCFA: 135000,
    description: 'Veste d’apparat fusionnant l’authentique Wax Hollandais grand luxe et la rigueur de la coupe tailleur européenne. Revers en pointe contrastés, épaulettes sculptées et tombé royal.',
    image: '/src/assets/images/veste_wax_1787175152917.jpg',
    tag: 'Haute Couture Africaine',
    fabric: 'Véritable Wax Hollandais 100% Coton & Satin de Soie',
    origin: 'Création exclusive Atelier Relooking Consulting Lomé',
    fit: 'Coupe structurée moderne à un bouton',
    deliveryEstimate: 'Sur commande (Mesures prises en 48h, livraison 7j)',
    features: [
      'Revers crantés en satin de soie noir onyx',
      'Alignement symétrique millimétré des motifs Wax',
      'Doublure respirante en cupro thermorégulatrice',
      'Pièce numérotée et signée par le designer'
    ]
  },
  {
    id: 'prod-costume-smoking-noir',
    name: 'Smoking Nocturne Noir & Revers Châle',
    category: 'costumes',
    categoryLabel: 'Costumes',
    priceFCFA: 280000,
    description: 'Le smoking d’apparat suprême pour les galas diplomatiques, mariages prestigieux et remises de prix à Lomé et à l’international.',
    image: '/src/assets/images/costume_signature_1787175105908.jpg',
    tag: 'Gala & Prestige',
    fabric: 'Laine Mohair & Satin de Soie Impérial',
    origin: 'Confection Maître Tailleur',
    fit: 'Coupe Cintrée Smoking',
    deliveryEstimate: '12 jours avec essayages intermédiaires',
    features: [
      'Revers châle en soie satinée pure',
      'Galon de satin sur la couture latérale du pantalon',
      'Boutons recouverts de satin à la main'
    ]
  },
  {
    id: 'prod-costume-prince-de-galles',
    name: 'Costume Prince de Galles Gris Anthracite',
    category: 'costumes',
    categoryLabel: 'Costumes',
    priceFCFA: 260000,
    description: 'Élégance britannique mâtinée de modernité tropicale. Tissage milleraies aéré infroissable idéal pour les voyages d’affaires et les conseils d’administration.',
    image: '/src/assets/images/costume_signature_1787175093744.jpg',
    tag: 'Executive',
    fabric: '100% Laine Peignée 4-Saisons Super 130s',
    origin: 'Atelier Relooking Lomé',
    fit: 'Coupe Droite Ajustée 2 boutons',
    deliveryEstimate: '8 à 10 jours ouvrés',
    features: [
      'Motif Prince de Galles discret ton-sur-ton',
      'Doublure cupro respirante',
      'Double fente arrière d’aisance',
      'Ceinture pantalon à pattes de serrage sans passant'
    ]
  },
  {
    id: 'prod-chemise-italienne-blanche',
    name: 'Chemise Popeline Blanche Col Italien',
    category: 'chemises',
    categoryLabel: 'Chemises',
    priceFCFA: 38000,
    description: 'La pièce maîtresse du vestiaire d’affaires. Popeline 120/2 ultra lumineuse, col ouvert parfait pour les nœuds de cravate semi-Windsor.',
    image: '/src/assets/images/chemise_coton_1787175116505.jpg',
    tag: 'Business Chic',
    fabric: '100% Coton Double Retors Albini',
    origin: 'Confection Lomé',
    fit: 'Slim / Modern Fit',
    deliveryEstimate: 'En stock ou sur mesure sous 48h',
    features: [
      'Col italien renforcé avec baleines laiton',
      'Hirondelles de renfort latérales',
      'Nacre naturelle véritable'
    ]
  },
  {
    id: 'prod-cravate-bordeaux-grenadine',
    name: 'Cravate Grenadine de Soie Bordeaux',
    category: 'cravates',
    categoryLabel: 'Cravates & Nœuds',
    priceFCFA: 19500,
    description: 'Tissage grenadine de soie rare sur métiers traditionnels. Texture riche apportant du relief et une prestance incomparable à tout costume.',
    image: '/src/assets/images/cravate_soie_1787175129096.jpg',
    tag: 'Classique Raffiné',
    fabric: '100% Soie Grenadine Piccola',
    origin: 'Atelier Côme / Lomé',
    fit: 'Largeur 8 cm',
    deliveryEstimate: 'Disponible immédiatement',
    features: [
      'Texture alvéolée haut de gamme',
      'Tombé lourd irréprochable',
      'Doublure soie ton sur ton'
    ]
  },
  {
    id: 'prod-richelieu-noir',
    name: 'Richelieu One-Cut Cuir Noir Miroir',
    category: 'chaussures',
    categoryLabel: 'Chaussures',
    priceFCFA: 110000,
    description: 'Le sommet du soulier habillé taillé d’une seule pièce de cuir sans couture apparente. Finition glaçage miroir réalisée à la main.',
    image: '/src/assets/images/chaussures_derby_1787175141042.jpg',
    tag: 'One-Cut Pur',
    fabric: 'Veau Box-Calf Aniline Pleine Fleur',
    origin: 'Maître Bottier Lomé',
    fit: 'Forme effilée et cambrure soutenue',
    deliveryEstimate: 'Pointures 40 à 45 disponibles',
    features: [
      'Tige sculptée en un seul morceau de cuir',
      'Cousu Goodyear trépointe protégée',
      'Semelle cuir marquée au fer chaud'
    ]
  },
  {
    id: 'prod-boutons-manchette-onyx',
    name: 'Boutons de Manchette Or 18K & Onyx Noir',
    category: 'accessoires',
    categoryLabel: 'Accessoires',
    priceFCFA: 29000,
    description: 'La touche finale du poignet mousquetaire. Monture plaquée or 18 carats et pierre d’onyx noir poli aux reflets profonds.',
    image: '/src/assets/images/cravate_soie_1787175129096.jpg',
    tag: 'Joaillerie & Détail',
    fabric: 'Laiton Massif doré à l’or fin & Onyx véritable',
    origin: 'Design Relooking Consulting Lomé',
    fit: 'Fermoir basculant universel haute sécurité',
    deliveryEstimate: 'Écrin velours inclus - En stock',
    features: [
      'Gravure discrète du sceau de la maison',
      'Finition polissage miroir inaltérable',
      'Livré avec certificat d’authenticité'
    ]
  },
  {
    id: 'prod-blazer-wax-velours',
    name: 'Blazer Wax Impérial & Col Velours Noir',
    category: 'wax',
    categoryLabel: 'Collection Wax',
    priceFCFA: 145000,
    description: 'Fusion majestueuse entre motif Wax aux éclats solaires dorés et col châle en velours de coton noir profond.',
    image: '/src/assets/images/veste_wax_1787175152917.jpg',
    tag: 'Collection Élysée',
    fabric: 'Wax Hollandais Supérieur & Velours de Coton',
    origin: 'Création exclusive Lomé',
    fit: 'Cintrée sur-mesure',
    deliveryEstimate: 'Sur commande (essayages sous 5 jours)',
    features: [
      'Col châle en velours de soie doux',
      'Boutonnage simple brandebourg doré',
      'Doublure thermique anti-transpiration'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Koffi Mensah D.',
    role: 'Directeur Général Groupe Financier',
    city: 'Lomé, Togo',
    occasion: 'Conseils d’Administration & Sommets',
    date: 'Janvier 2026',
    verifiedBespoke: true,
    tag: 'Executive & C-Suite',
    quote: 'Relooking Consulting a transformé ma stature lors des sommets financiers régionaux. La précision du tombé sur les épaules et la finesse de la laine Super 150s offrent un confort thermique idéal à Lomé.',
    rating: 5,
    lookTitle: 'Costume 3-Pièces Bleu Nuit Royal',
    experienceHighlights: ['Prise de 28 mesures', 'Laine Super 150s Italie', '3 Essayages en Atelier'],
    image: '/src/assets/images/costume_signature_1787175093744.jpg'
  },
  {
    id: 'test-2',
    author: 'Stéphane A. Lawson',
    role: 'Entrepreneur & Conférencier International',
    city: 'Abidjan / Lomé',
    occasion: 'Sommet Économique Afrique-Europe',
    date: 'Février 2026',
    verifiedBespoke: true,
    tag: 'Haute Couture Africaine',
    quote: 'La veste Wax Prestige a fait sensation lors de mon keynote. L’alliance entre authenticité du Wax hollandais et la rigueur de coupe tailleur italienne est une signature unique introuvable ailleurs.',
    rating: 5,
    lookTitle: 'Veste Wax Prestige Haute Couture',
    experienceHighlights: ['Wax Hollandais d’Apparat', 'Revers Satin Noir', 'Boutonnière Milanaise Main'],
    image: '/src/assets/images/veste_wax_1787175152917.jpg'
  },
  {
    id: 'test-3',
    author: 'Dr. Emmanuel K. Tossou',
    role: 'Chirurgien & Marié d’Exception',
    city: 'Cotonou, Bénin',
    occasion: 'Cérémonie de Mariage Grand Prestige',
    date: 'Décembre 2025',
    verifiedBespoke: true,
    tag: 'Mariage & Cérémonie',
    quote: 'Mon smoking de mariage taillé sur-mesure a subjugué tous nos convives. Le service VIP avec essayage à domicile entre Lomé et Cotonou a été d’une ponctualité et d’une discrétion exemplaires.',
    rating: 5,
    lookTitle: 'Smoking Revers Châle Soie Impériale',
    experienceHighlights: ['Accompagnement Cortège', 'Chemise Giza 87', 'Finitions Main'],
    image: '/src/assets/images/costume_signature_1787175105908.jpg'
  },
  {
    id: 'test-4',
    author: 'Jean-Marc B. d’Almeida',
    role: 'Diplomate & Haut Fonctionnaire International',
    city: 'Genève / Lomé (Diaspora)',
    occasion: 'Missions Diplomatiques & Galas',
    date: 'Novembre 2025',
    verifiedBespoke: true,
    tag: 'Diaspora & International',
    quote: 'Habitué des ateliers de Savile Row et de Milan, j’ai retrouvé chez Relooking Consulting à Lomé le même niveau d’exigence sartoriale : entoilage traditionnel volant, col monté main et conseil d’image affûté.',
    rating: 5,
    lookTitle: 'Costume Prince de Galles Gris Anthracite',
    experienceHighlights: ['Entoilage Traditionnel Flottant', 'Initiales Brodées Soie', 'Housse Cuir de Voyage'],
    image: '/src/assets/images/hero_gentleman_1787175093744.jpg'
  },
  {
    id: 'test-5',
    author: 'Patrice G. Agbeko',
    role: 'Architecte d’Intérieur & Designer',
    city: 'Lomé, Togo',
    occasion: 'Vernissages & Rendez-vous Clients Privés',
    date: 'Octobre 2025',
    verifiedBespoke: true,
    tag: 'Sartorial Dandy & Créatif',
    quote: 'Le diagnostic morphologique et la sélection d’accessoires (cravate 7-plis et souliers patinés main) ont redéfini toute ma garde-robe. C’est bien plus que de la confection, c’est une révélation d’allure.',
    rating: 5,
    lookTitle: 'Garde-robe Complète & Souliers Patinés',
    experienceHighlights: ['Bilan Colorimétrie & Style', 'Souliers Montage Blake', 'Cravate Soie 7-Plis'],
    image: '/src/assets/images/chaussures_derby_1787175141042.jpg'
  }
];

export const ATELIER_STEPS = [
  {
    step: '01',
    title: 'Diagnostic & Prise de Mesures',
    description: 'Analyse morphologique, choix de la silhouette idéale et prise de plus de 28 points anatomiques pour un tombé sans défaut.'
  },
  {
    step: '02',
    title: 'Sélection des Tissus & Patronnage',
    description: 'Sélection parmi plus de 500 draps de laine italiens, cotons et soies rares. Tracé du patron unique exclusif à votre morphologie.'
  },
  {
    step: '03',
    title: 'Assemblage & 3 Essayages',
    description: 'Montage artisanal, ajustement minutieux de la cambrure, de la ligne d’épaule et de l’aplomb de manche.'
  },
  {
    step: '04',
    title: 'Finitions Main & Personnalisation',
    description: 'Boutonnières milanaises cousues main, broderie de vos initiales et sélection personnalisée de doublure.'
  },
  {
    step: '05',
    title: 'Remise en Main Propre & Suivi Style',
    description: 'Livraison en housse cuir de voyage avec conseils d’entretien et recommandations d’assortiment complètes.'
  }
];

export const PILLARS_TICKER = [
  'CÉRÉMONIES',
  'CORPORATE',
  'SUR-MESURE',
  'CONSEIL EN IMAGE',
  'HAUTE COUTURE LOMÉ',
  'MATIÈRES D’EXCEPTION',
  'EXPÉDITION SOUS-RÉGION'
];
