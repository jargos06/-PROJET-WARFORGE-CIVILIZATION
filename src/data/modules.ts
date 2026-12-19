import type { LucideIcon } from 'lucide-react';
import {
  Building2,
  CarFront,
  Cog,
  Download,
  Flag,
  Layers3,
  LibraryBig,
  Map,
  Mountain,
  Plane,
  Ship,
  Users,
} from 'lucide-react';

export type ModuleDefinition = {
  id: string;
  label: string;
  path: string;
  description: string;
  phase: number;
  icon: LucideIcon;
  capabilities: string[];
};

export const modules: ModuleDefinition[] = [
  {
    id: 'civilisations',
    label: 'Civilisations',
    path: '/civilisations',
    description: 'Concevez l’identité complète d’une civilisation et de ses périodes historiques.',
    phase: 2,
    icon: Flag,
    capabilities: ['Drapeaux, emblèmes et palettes', 'Styles architecturaux et culturels', 'Unités et avantages propres'],
  },
  {
    id: 'unites',
    label: 'Soldats et troupes',
    path: '/unites',
    description: 'Créez l’infanterie, la cavalerie et les unités spéciales d’une armée.',
    phase: 2,
    icon: Users,
    capabilities: ['Modèles et équipements', 'Uniformes et emblèmes', 'Statistiques personnalisables'],
  },
  {
    id: 'vehicules',
    label: 'Véhicules',
    path: '/vehicules',
    description: 'Conceptualisez des chars, blindés et machines terrestres de toutes époques.',
    phase: 3,
    icon: CarFront,
    capabilities: ['Châssis et propulsions', 'Blindages et tourelles', 'Camouflages et marquages'],
  },
  {
    id: 'aviation',
    label: 'Aviation et zeppelins',
    path: '/aviation',
    description: 'Composez des aéronefs, dirigeables et plateformes volantes.',
    phase: 3,
    icon: Plane,
    capabilities: ['Ailes, ballons et nacelles', 'Structures et propulseurs', 'Peintures et emblèmes'],
  },
  {
    id: 'flotte',
    label: 'Flottes maritimes',
    path: '/flotte',
    description: 'Concevez des navires de guerre, de transport et d’exploration.',
    phase: 3,
    icon: Ship,
    capabilities: ['Coques et superstructures', 'Textures par époque', 'Équipements militaires'],
  },
  {
    id: 'machines',
    label: 'Machines de guerre',
    path: '/machines',
    description: 'Créez des engins de siège, robots de combat et structures mobiles.',
    phase: 3,
    icon: Cog,
    capabilities: ['Machines de siège', 'Marcheurs et robots', 'Structures géantes mobiles'],
  },
  {
    id: 'batiments',
    label: 'Bâtiments',
    path: '/batiments',
    description: 'Bâtissez des architectures cohérentes avec chaque civilisation.',
    phase: 3,
    icon: Building2,
    capabilities: ['Bâtiments civils et militaires', 'Infrastructures', 'Styles par période'],
  },
  {
    id: 'textures',
    label: 'Textures',
    path: '/textures',
    description: 'Générez et ajustez des matériaux PBR pour vos environnements.',
    phase: 4,
    icon: Layers3,
    capabilities: ['Cartes diffuses et normales', 'Roughness et occlusion', 'Height et metallic maps'],
  },
  {
    id: 'terrains',
    label: 'Terrains',
    path: '/terrains',
    description: 'Sculptez des reliefs et peignez des surfaces de jeu détaillées.',
    phase: 5,
    icon: Mountain,
    capabilities: ['Pinceaux d’élévation', 'Rivières, lacs et falaises', 'Mélange de textures'],
  },
  {
    id: 'cartes',
    label: 'Cartes',
    path: '/cartes',
    description: 'Composez des cartes stratégiques hexagonales ou carrées.',
    phase: 6,
    icon: Map,
    capabilities: ['Génération procédurale', 'Villes, ressources et frontières', 'Vue stratégique et 3D'],
  },
  {
    id: 'bibliotheque',
    label: 'Bibliothèque',
    path: '/bibliotheque',
    description: 'Retrouvez, organisez et gérez l’ensemble de vos ressources.',
    phase: 2,
    icon: LibraryBig,
    capabilities: ['Recherche et filtres', 'Favoris et collections', 'Importation et duplication'],
  },
  {
    id: 'exportation',
    label: 'Exportation',
    path: '/exportation',
    description: 'Préparez vos assets pour les moteurs de jeu et les pipelines 3D.',
    phase: 8,
    icon: Download,
    capabilities: ['GLB, glTF, OBJ et FBX', 'Textures PBR séparées', 'Archives ZIP complètes'],
  },
];
