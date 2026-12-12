/**
 * ==========================================================================
 * CATÁLOGO COMPLETO DE PILETAS Y BACHAS — JOHNSON Y NEUE
 * Dodera Hermanos Marmolería (DH Mármoles)
 * Total: 68 modelos reales.
 * ==========================================================================
 */

import { getWhatsAppUrl } from '../config/site';

export type PiletaBrand = 'johnson' | 'neue';
export type PiletaCategory = 'cocina-simple' | 'cocina-doble' | 'lavadero' | 'bano' | 'griferias';
export type PiletaInstallation = 'sobremesada' | 'bajo-mesada' | 'enrasada';

export interface PiletaImage {
  src: string;
  alt: string;
}

export interface PiletaProduct {
  id: string;
  num: string;
  brand: PiletaBrand;
  brandLabel: string;
  name: string;
  category: PiletaCategory;
  categoryLabel: string;
  installations: PiletaInstallation[];
  installationLabel: string;
  image: string;
  imageAlt: string;
  images: PiletaImage[];
  whatsappUrl: string;
}

export interface BrandFilterOption {
  id: 'all' | PiletaBrand;
  label: string;
}

export interface CategoryFilterOption {
  id: 'all' | PiletaCategory;
  label: string;
}

export interface InstallationFilterOption {
  id: 'all' | PiletaInstallation;
  label: string;
}

export const PILETAS_FILTERS: BrandFilterOption[] = [
  { id: 'all', label: 'Todas' },
  { id: 'johnson', label: 'Johnson' },
  { id: 'neue', label: 'Neue' }
];

export const PILETAS_CATEGORY_FILTERS: CategoryFilterOption[] = [
  { id: 'all', label: 'Todas' },
  { id: 'cocina-simple', label: 'Cocina · Simples' },
  { id: 'cocina-doble', label: 'Cocina · Dobles' },
  { id: 'lavadero', label: 'Lavadero' },
  { id: 'bano', label: 'Baño' },
  { id: 'griferias', label: 'Griferías' }
];

export const PILETAS_INSTALLATION_FILTERS: InstallationFilterOption[] = [
  { id: 'all', label: 'Todas' },
  { id: 'sobremesada', label: 'Sobremesada' },
  { id: 'bajo-mesada', label: 'Bajo mesada' },
  { id: 'enrasada', label: 'Enrasada' }
];

export const PILETAS_CATEGORY_LABELS: Record<PiletaCategory, string> = {
  'cocina-simple': 'Cocina · Simple',
  'cocina-doble': 'Cocina · Doble',
  lavadero: 'Lavadero · Simple',
  bano: 'Baño',
  griferias: 'Grifería'
};

export const PILETAS_INSTALLATION_LABELS: Record<PiletaInstallation, string> = {
  sobremesada: 'Sobremesada',
  'bajo-mesada': 'Bajo mesada',
  enrasada: 'Enrasada'
};

type RawPiletaProduct = Omit<
  PiletaProduct,
  'whatsappUrl' | 'category' | 'categoryLabel' | 'installations' | 'installationLabel'
>;

const RAW_PILETAS_PRODUCTS: RawPiletaProduct[] = [
  {
    "id": "johnson-griferia-glow-black",
    "num": "01",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Grifería Glow Black",
    "image": "/assets/piletas/catalogo/johnson/johnson-griferia-glow-black/01.webp",
    "imageAlt": "JOHNSON ACERO Grifería Glow Black — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-griferia-glow-black/01.webp",
        "alt": "JOHNSON ACERO Grifería Glow Black — vista principal"
      }
    ]
  },
  {
    "id": "johnson-griferia-glow-black-gold",
    "num": "02",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Grifería Glow Black & Gold",
    "image": "/assets/piletas/catalogo/johnson/johnson-griferia-glow-black-gold/01.webp",
    "imageAlt": "JOHNSON ACERO Grifería Glow Black & Gold — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-griferia-glow-black-gold/01.webp",
        "alt": "JOHNSON ACERO Grifería Glow Black & Gold — vista principal"
      }
    ]
  },
  {
    "id": "johnson-griferia-glow-steel",
    "num": "03",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Grifería Glow Steel",
    "image": "/assets/piletas/catalogo/johnson/johnson-griferia-glow-steel/01.webp",
    "imageAlt": "JOHNSON ACERO Grifería Glow Steel — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-griferia-glow-steel/01.webp",
        "alt": "JOHNSON ACERO Grifería Glow Steel — vista principal"
      }
    ]
  },
  {
    "id": "johnson-aura-38-rose-gold-nano-pvd",
    "num": "04",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Aura 38 Rose Gold Nano PVD",
    "image": "/assets/piletas/catalogo/johnson/johnson-aura-38-rose-gold-nano-pvd/01.webp",
    "imageAlt": "JOHNSON ACERO Aura 38 Rose Gold Nano PVD — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-aura-38-rose-gold-nano-pvd/01.webp",
        "alt": "JOHNSON ACERO Aura 38 Rose Gold Nano PVD — vista principal"
      }
    ]
  },
  {
    "id": "johnson-axa-d78-a",
    "num": "05",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Axa D78 A",
    "image": "/assets/piletas/catalogo/johnson/johnson-axa-d78-a/01.webp",
    "imageAlt": "JOHNSON ACERO Axa D78 A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-axa-d78-a/01.webp",
        "alt": "JOHNSON ACERO Axa D78 A — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-axa-d78-a/02.webp",
        "alt": "JOHNSON ACERO Axa D78 A — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-axa-d78-a/03.webp",
        "alt": "JOHNSON ACERO Axa D78 A — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-axa-d78-a/04.webp",
        "alt": "JOHNSON ACERO Axa D78 A — vista 4"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-axa-d78-a/05.webp",
        "alt": "JOHNSON ACERO Axa D78 A — vista 5"
      }
    ]
  },
  {
    "id": "johnson-axis-55-black-nano-pvd",
    "num": "06",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Axis 55 Black Nano PVD",
    "image": "/assets/piletas/catalogo/johnson/johnson-axis-55-black-nano-pvd/01.webp",
    "imageAlt": "JOHNSON ACERO Axis 55 Black Nano PVD — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-axis-55-black-nano-pvd/01.webp",
        "alt": "JOHNSON ACERO Axis 55 Black Nano PVD — vista principal"
      }
    ]
  },
  {
    "id": "johnson-baly-340l",
    "num": "07",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Baly 340l",
    "image": "/assets/piletas/catalogo/johnson/johnson-baly-340l/01.webp",
    "imageAlt": "JOHNSON ACERO Baly 340l — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-baly-340l/01.webp",
        "alt": "JOHNSON ACERO Baly 340l — vista principal"
      }
    ]
  },
  {
    "id": "johnson-c-28",
    "num": "08",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "C 28",
    "image": "/assets/piletas/catalogo/johnson/johnson-c-28/01.webp",
    "imageAlt": "JOHNSON ACERO C 28 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-c-28/01.webp",
        "alt": "JOHNSON ACERO C 28 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-c-28/02.webp",
        "alt": "JOHNSON ACERO C 28 — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-c-28/03.webp",
        "alt": "JOHNSON ACERO C 28 — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-c-28/04.webp",
        "alt": "JOHNSON ACERO C 28 — vista 4"
      }
    ]
  },
  {
    "id": "johnson-c-37",
    "num": "09",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "C 37",
    "image": "/assets/piletas/catalogo/johnson/johnson-c-37/01.webp",
    "imageAlt": "JOHNSON ACERO C 37 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-c-37/01.webp",
        "alt": "JOHNSON ACERO C 37 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-c-37/02.webp",
        "alt": "JOHNSON ACERO C 37 — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-c-37/03.webp",
        "alt": "JOHNSON ACERO C 37 — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-c-37/04.webp",
        "alt": "JOHNSON ACERO C 37 — vista 4"
      }
    ]
  },
  {
    "id": "johnson-cc-28",
    "num": "10",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Cc 28",
    "image": "/assets/piletas/catalogo/johnson/johnson-cc-28/01.webp",
    "imageAlt": "JOHNSON ACERO Cc 28 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-cc-28/01.webp",
        "alt": "JOHNSON ACERO Cc 28 — vista principal"
      }
    ]
  },
  {
    "id": "johnson-cc-37",
    "num": "11",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Cc 37",
    "image": "/assets/piletas/catalogo/johnson/johnson-cc-37/01.webp",
    "imageAlt": "JOHNSON ACERO Cc 37 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-cc-37/01.webp",
        "alt": "JOHNSON ACERO Cc 37 — vista principal"
      }
    ]
  },
  {
    "id": "johnson-curve-si77-a",
    "num": "12",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Curve Si77 A",
    "image": "/assets/piletas/catalogo/johnson/johnson-curve-si77-a/01.webp",
    "imageAlt": "JOHNSON ACERO Curve Si77 A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-curve-si77-a/01.webp",
        "alt": "JOHNSON ACERO Curve Si77 A — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-curve-si77-a/02.webp",
        "alt": "JOHNSON ACERO Curve Si77 A — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-curve-si77-a/03.webp",
        "alt": "JOHNSON ACERO Curve Si77 A — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-curve-si77-a/04.webp",
        "alt": "JOHNSON ACERO Curve Si77 A — vista 4"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-curve-si77-a/05.webp",
        "alt": "JOHNSON ACERO Curve Si77 A — vista 5"
      }
    ]
  },
  {
    "id": "johnson-danna",
    "num": "13",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Danna",
    "image": "/assets/piletas/catalogo/johnson/johnson-danna/01.webp",
    "imageAlt": "JOHNSON ACERO Danna — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-danna/01.webp",
        "alt": "JOHNSON ACERO Danna — vista principal"
      }
    ]
  },
  {
    "id": "johnson-e-28",
    "num": "14",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "E 28",
    "image": "/assets/piletas/catalogo/johnson/johnson-e-28/01.webp",
    "imageAlt": "JOHNSON ACERO E 28 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e-28/01.webp",
        "alt": "JOHNSON ACERO E 28 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e-28/02.webp",
        "alt": "JOHNSON ACERO E 28 — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e-28/03.webp",
        "alt": "JOHNSON ACERO E 28 — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e-28/04.webp",
        "alt": "JOHNSON ACERO E 28 — vista 4"
      }
    ]
  },
  {
    "id": "johnson-e-37",
    "num": "15",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "E 37",
    "image": "/assets/piletas/catalogo/johnson/johnson-e-37/01.webp",
    "imageAlt": "JOHNSON ACERO E 37 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e-37/01.webp",
        "alt": "JOHNSON ACERO E 37 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e-37/02.webp",
        "alt": "JOHNSON ACERO E 37 — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e-37/03.webp",
        "alt": "JOHNSON ACERO E 37 — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e-37/04.webp",
        "alt": "JOHNSON ACERO E 37 — vista 4"
      }
    ]
  },
  {
    "id": "johnson-e-44",
    "num": "16",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "E 44",
    "image": "/assets/piletas/catalogo/johnson/johnson-e-44/01.webp",
    "imageAlt": "JOHNSON ACERO E 44 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e-44/01.webp",
        "alt": "JOHNSON ACERO E 44 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e-44/02.webp",
        "alt": "JOHNSON ACERO E 44 — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e-44/03.webp",
        "alt": "JOHNSON ACERO E 44 — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e-44/04.webp",
        "alt": "JOHNSON ACERO E 44 — vista 4"
      }
    ]
  },
  {
    "id": "johnson-e-50-18",
    "num": "17",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "E 50 18",
    "image": "/assets/piletas/catalogo/johnson/johnson-e-50-18/01.webp",
    "imageAlt": "JOHNSON ACERO E 50 18 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e-50-18/01.webp",
        "alt": "JOHNSON ACERO E 50 18 — vista principal"
      }
    ]
  },
  {
    "id": "johnson-e54",
    "num": "18",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "E54",
    "image": "/assets/piletas/catalogo/johnson/johnson-e54/01.webp",
    "imageAlt": "JOHNSON ACERO E54 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e54/01.webp",
        "alt": "JOHNSON ACERO E54 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e54/02.webp",
        "alt": "JOHNSON ACERO E54 — vista 2"
      }
    ]
  },
  {
    "id": "johnson-e60",
    "num": "19",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "E60",
    "image": "/assets/piletas/catalogo/johnson/johnson-e60/01.webp",
    "imageAlt": "JOHNSON ACERO E60 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e60/01.webp",
        "alt": "JOHNSON ACERO E60 — vista principal"
      }
    ]
  },
  {
    "id": "johnson-e60-a",
    "num": "20",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "E60 A",
    "image": "/assets/piletas/catalogo/johnson/johnson-e60-a/01.webp",
    "imageAlt": "JOHNSON ACERO E60 A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-e60-a/01.webp",
        "alt": "JOHNSON ACERO E60 A — vista principal"
      }
    ]
  },
  {
    "id": "johnson-ee-28",
    "num": "21",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Ee 28",
    "image": "/assets/piletas/catalogo/johnson/johnson-ee-28/01.webp",
    "imageAlt": "JOHNSON ACERO Ee 28 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-ee-28/01.webp",
        "alt": "JOHNSON ACERO Ee 28 — vista principal"
      }
    ]
  },
  {
    "id": "johnson-ee-37",
    "num": "22",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Ee 37",
    "image": "/assets/piletas/catalogo/johnson/johnson-ee-37/01.webp",
    "imageAlt": "JOHNSON ACERO Ee 37 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-ee-37/01.webp",
        "alt": "JOHNSON ACERO Ee 37 — vista principal"
      }
    ]
  },
  {
    "id": "johnson-g50",
    "num": "23",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "G50",
    "image": "/assets/piletas/catalogo/johnson/johnson-g50/01.webp",
    "imageAlt": "JOHNSON ACERO G50 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-g50/01.webp",
        "alt": "JOHNSON ACERO G50 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-g50/02.webp",
        "alt": "JOHNSON ACERO G50 — vista 2"
      }
    ]
  },
  {
    "id": "johnson-ln-50",
    "num": "24",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Ln 50",
    "image": "/assets/piletas/catalogo/johnson/johnson-ln-50/01.webp",
    "imageAlt": "JOHNSON ACERO Ln 50 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-ln-50/01.webp",
        "alt": "JOHNSON ACERO Ln 50 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-ln-50/02.webp",
        "alt": "JOHNSON ACERO Ln 50 — vista 2"
      }
    ]
  },
  {
    "id": "johnson-ln-50-a",
    "num": "25",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Ln 50 A",
    "image": "/assets/piletas/catalogo/johnson/johnson-ln-50-a/01.webp",
    "imageAlt": "JOHNSON ACERO Ln 50 A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-ln-50-a/01.webp",
        "alt": "JOHNSON ACERO Ln 50 A — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-ln-50-a/02.webp",
        "alt": "JOHNSON ACERO Ln 50 A — vista 2"
      }
    ]
  },
  {
    "id": "johnson-lxor-compact-si71-a",
    "num": "26",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Luxor Compact SI71 A",
    "image": "/assets/piletas/catalogo/johnson/johnson-lxor-compact-si71-a/01.webp",
    "imageAlt": "JOHNSON ACERO Lxor Compact SI71 A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-lxor-compact-si71-a/01.webp",
        "alt": "JOHNSON ACERO Lxor Compact SI71 A — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-lxor-compact-si71-a/02.webp",
        "alt": "JOHNSON ACERO Lxor Compact SI71 A — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-lxor-compact-si71-a/03.webp",
        "alt": "JOHNSON ACERO Lxor Compact SI71 A — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-lxor-compact-si71-a/04.webp",
        "alt": "JOHNSON ACERO Lxor Compact SI71 A — vista 4"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-lxor-compact-si71-a/05.webp",
        "alt": "JOHNSON ACERO Lxor Compact SI71 A — vista 5"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-lxor-compact-si71-a/06.webp",
        "alt": "JOHNSON ACERO Lxor Compact SI71 A — vista 6"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-lxor-compact-si71-a/07.webp",
        "alt": "JOHNSON ACERO Lxor Compact SI71 A — vista 7"
      }
    ]
  },
  {
    "id": "johnson-o-250l",
    "num": "27",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "O 250l",
    "image": "/assets/piletas/catalogo/johnson/johnson-o-250l/01.webp",
    "imageAlt": "JOHNSON ACERO O 250l — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-o-250l/01.webp",
        "alt": "JOHNSON ACERO O 250l — vista principal"
      }
    ]
  },
  {
    "id": "johnson-o-300l",
    "num": "28",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "O 300l",
    "image": "/assets/piletas/catalogo/johnson/johnson-o-300l/01.webp",
    "imageAlt": "JOHNSON ACERO O 300l — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-o-300l/01.webp",
        "alt": "JOHNSON ACERO O 300l — vista principal"
      }
    ]
  },
  {
    "id": "johnson-o-340l",
    "num": "29",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "O 340l",
    "image": "/assets/piletas/catalogo/johnson/johnson-o-340l/01.webp",
    "imageAlt": "JOHNSON ACERO O 340l — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-o-340l/01.webp",
        "alt": "JOHNSON ACERO O 340l — vista principal"
      }
    ]
  },
  {
    "id": "johnson-o-37a",
    "num": "30",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "O 37A",
    "image": "/assets/piletas/catalogo/johnson/johnson-o-37a/01.webp",
    "imageAlt": "JOHNSON ACERO O 37A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-o-37a/01.webp",
        "alt": "JOHNSON ACERO O 37A — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-o-37a/02.webp",
        "alt": "JOHNSON ACERO O 37A — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-o-37a/03.webp",
        "alt": "JOHNSON ACERO O 37A — vista 3"
      }
    ]
  },
  {
    "id": "johnson-on-30a",
    "num": "31",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "On 30A",
    "image": "/assets/piletas/catalogo/johnson/johnson-on-30a/01.webp",
    "imageAlt": "JOHNSON ACERO On 30A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-on-30a/01.webp",
        "alt": "JOHNSON ACERO On 30A — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-on-30a/02.webp",
        "alt": "JOHNSON ACERO On 30A — vista 2"
      }
    ]
  },
  {
    "id": "johnson-ov-330l",
    "num": "32",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Ov 330l",
    "image": "/assets/piletas/catalogo/johnson/johnson-ov-330l/01.webp",
    "imageAlt": "JOHNSON ACERO Ov 330l — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-ov-330l/01.webp",
        "alt": "JOHNSON ACERO Ov 330l — vista principal"
      }
    ]
  },
  {
    "id": "johnson-ov-370l",
    "num": "33",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Ov 370l",
    "image": "/assets/piletas/catalogo/johnson/johnson-ov-370l/01.webp",
    "imageAlt": "JOHNSON ACERO Ov 370l — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-ov-370l/01.webp",
        "alt": "JOHNSON ACERO Ov 370l — vista principal"
      }
    ]
  },
  {
    "id": "johnson-ov-440l",
    "num": "34",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Ov 440l",
    "image": "/assets/piletas/catalogo/johnson/johnson-ov-440l/01.webp",
    "imageAlt": "JOHNSON ACERO Ov 440l — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-ov-440l/01.webp",
        "alt": "JOHNSON ACERO Ov 440l — vista principal"
      }
    ]
  },
  {
    "id": "johnson-quadra-q-76-a",
    "num": "35",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Quadra Q 76 A",
    "image": "/assets/piletas/catalogo/johnson/johnson-quadra-q-76-a/01.webp",
    "imageAlt": "JOHNSON ACERO Quadra Q 76 A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q-76-a/01.webp",
        "alt": "JOHNSON ACERO Quadra Q 76 A — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q-76-a/02.webp",
        "alt": "JOHNSON ACERO Quadra Q 76 A — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q-76-a/03.webp",
        "alt": "JOHNSON ACERO Quadra Q 76 A — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q-76-a/04.webp",
        "alt": "JOHNSON ACERO Quadra Q 76 A — vista 4"
      }
    ]
  },
  {
    "id": "johnson-quadra-q37",
    "num": "36",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Quadra Q37",
    "image": "/assets/piletas/catalogo/johnson/johnson-quadra-q37/01.webp",
    "imageAlt": "JOHNSON ACERO Quadra Q37 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q37/01.webp",
        "alt": "JOHNSON ACERO Quadra Q37 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q37/02.webp",
        "alt": "JOHNSON ACERO Quadra Q37 — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q37/03.webp",
        "alt": "JOHNSON ACERO Quadra Q37 — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q37/04.webp",
        "alt": "JOHNSON ACERO Quadra Q37 — vista 4"
      }
    ]
  },
  {
    "id": "johnson-quadra-q40",
    "num": "37",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Quadra Q40",
    "image": "/assets/piletas/catalogo/johnson/johnson-quadra-q40/01.webp",
    "imageAlt": "JOHNSON ACERO Quadra Q40 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q40/01.webp",
        "alt": "JOHNSON ACERO Quadra Q40 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q40/02.webp",
        "alt": "JOHNSON ACERO Quadra Q40 — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q40/03.webp",
        "alt": "JOHNSON ACERO Quadra Q40 — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q40/04.webp",
        "alt": "JOHNSON ACERO Quadra Q40 — vista 4"
      }
    ]
  },
  {
    "id": "johnson-quadra-q76",
    "num": "38",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Quadra Q76",
    "image": "/assets/piletas/catalogo/johnson/johnson-quadra-q76/01.webp",
    "imageAlt": "JOHNSON ACERO Quadra Q76 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q76/01.webp",
        "alt": "JOHNSON ACERO Quadra Q76 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q76/02.webp",
        "alt": "JOHNSON ACERO Quadra Q76 — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q76/03.webp",
        "alt": "JOHNSON ACERO Quadra Q76 — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q76/04.webp",
        "alt": "JOHNSON ACERO Quadra Q76 — vista 4"
      }
    ]
  },
  {
    "id": "johnson-r-37",
    "num": "39",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "R 37",
    "image": "/assets/piletas/catalogo/johnson/johnson-r-37/01.webp",
    "imageAlt": "JOHNSON ACERO R 37 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-r-37/01.webp",
        "alt": "JOHNSON ACERO R 37 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-r-37/02.webp",
        "alt": "JOHNSON ACERO R 37 — vista 2"
      }
    ]
  },
  {
    "id": "johnson-r-63",
    "num": "40",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "R 63",
    "image": "/assets/piletas/catalogo/johnson/johnson-r-63/01.webp",
    "imageAlt": "JOHNSON ACERO R 63 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-r-63/01.webp",
        "alt": "JOHNSON ACERO R 63 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-r-63/02.webp",
        "alt": "JOHNSON ACERO R 63 — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-r-63/03.webp",
        "alt": "JOHNSON ACERO R 63 — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-r-63/04.webp",
        "alt": "JOHNSON ACERO R 63 — vista 4"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-r-63/05.webp",
        "alt": "JOHNSON ACERO R 63 — vista 5"
      }
    ]
  },
  {
    "id": "johnson-r-6318-f",
    "num": "41",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "R 6318 F",
    "image": "/assets/piletas/catalogo/johnson/johnson-r-6318-f/01.webp",
    "imageAlt": "JOHNSON ACERO R 6318 F — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-r-6318-f/01.webp",
        "alt": "JOHNSON ACERO R 6318 F — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-r-6318-f/02.webp",
        "alt": "JOHNSON ACERO R 6318 F — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-r-6318-f/03.webp",
        "alt": "JOHNSON ACERO R 6318 F — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-r-6318-f/04.webp",
        "alt": "JOHNSON ACERO R 6318 F — vista 4"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-r-6318-f/05.webp",
        "alt": "JOHNSON ACERO R 6318 F — vista 5"
      }
    ]
  },
  {
    "id": "johnson-rr-37",
    "num": "42",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Rr 37",
    "image": "/assets/piletas/catalogo/johnson/johnson-rr-37/01.webp",
    "imageAlt": "JOHNSON ACERO Rr 37 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-rr-37/01.webp",
        "alt": "JOHNSON ACERO Rr 37 — vista principal"
      }
    ]
  },
  {
    "id": "johnson-rr-63",
    "num": "43",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Rr 63",
    "image": "/assets/piletas/catalogo/johnson/johnson-rr-63/01.webp",
    "imageAlt": "JOHNSON ACERO Rr 63 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-rr-63/01.webp",
        "alt": "JOHNSON ACERO Rr 63 — vista principal"
      }
    ]
  },
  {
    "id": "johnson-t-34",
    "num": "44",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "T 34",
    "image": "/assets/piletas/catalogo/johnson/johnson-t-34/01.webp",
    "imageAlt": "JOHNSON ACERO T 34 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-t-34/01.webp",
        "alt": "JOHNSON ACERO T 34 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-t-34/02.webp",
        "alt": "JOHNSON ACERO T 34 — vista 2"
      }
    ]
  },
  {
    "id": "johnson-tt-34",
    "num": "45",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Tt 34",
    "image": "/assets/piletas/catalogo/johnson/johnson-tt-34/01.webp",
    "imageAlt": "JOHNSON ACERO Tt 34 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-tt-34/01.webp",
        "alt": "JOHNSON ACERO Tt 34 — vista principal"
      }
    ]
  },
  {
    "id": "johnson-z-52",
    "num": "46",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Z 52",
    "image": "/assets/piletas/catalogo/johnson/johnson-z-52/01.webp",
    "imageAlt": "JOHNSON ACERO Z 52 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-z-52/01.webp",
        "alt": "JOHNSON ACERO Z 52 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-z-52/02.webp",
        "alt": "JOHNSON ACERO Z 52 — vista 2"
      }
    ]
  },
  {
    "id": "johnson-zn-5218-a",
    "num": "47",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Zn 5218 A",
    "image": "/assets/piletas/catalogo/johnson/johnson-zn-5218-a/01.webp",
    "imageAlt": "JOHNSON ACERO Zn 5218 A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-zn-5218-a/01.webp",
        "alt": "JOHNSON ACERO Zn 5218 A — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-zn-5218-a/02.webp",
        "alt": "JOHNSON ACERO Zn 5218 A — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-zn-5218-a/03.webp",
        "alt": "JOHNSON ACERO Zn 5218 A — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-zn-5218-a/04.webp",
        "alt": "JOHNSON ACERO Zn 5218 A — vista 4"
      }
    ]
  },
  {
    "id": "johnson-zz-52",
    "num": "48",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Zz 52",
    "image": "/assets/piletas/catalogo/johnson/johnson-zz-52/01.webp",
    "imageAlt": "JOHNSON ACERO Zz 52 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-zz-52/01.webp",
        "alt": "JOHNSON ACERO Zz 52 — vista principal"
      }
    ]
  },
  {
    "id": "johnson-luxor-si85-a",
    "num": "49",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Luxor SI85 A",
    "image": "/assets/piletas/catalogo/johnson/johnson-luuxor-si85-a/01.webp",
    "imageAlt": "JOHNSON ACERO Luuxor SI85 A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-luuxor-si85-a/01.webp",
        "alt": "JOHNSON ACERO Luuxor SI85 A — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-luuxor-si85-a/02.webp",
        "alt": "JOHNSON ACERO Luuxor SI85 A — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-luuxor-si85-a/03.webp",
        "alt": "JOHNSON ACERO Luuxor SI85 A — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-luuxor-si85-a/04.webp",
        "alt": "JOHNSON ACERO Luuxor SI85 A — vista 4"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-luuxor-si85-a/05.webp",
        "alt": "JOHNSON ACERO Luuxor SI85 A — vista 5"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-luuxor-si85-a/06.webp",
        "alt": "JOHNSON ACERO Luuxor SI85 A — vista 6"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-luuxor-si85-a/07.webp",
        "alt": "JOHNSON ACERO Luuxor SI85 A — vista 7"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-luuxor-si85-a/08.webp",
        "alt": "JOHNSON ACERO Luuxor SI85 A — vista 8"
      }
    ]
  },
  {
    "id": "johnson-luxor-mini-si55-a",
    "num": "50",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Luxor Mini SI55 A",
    "image": "/assets/piletas/catalogo/johnson/johnson-luxor-mini-si55-a/01.webp",
    "imageAlt": "JOHNSON ACERO Luxor Mini SI55 A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-luxor-mini-si55-a/01.webp",
        "alt": "JOHNSON ACERO Luxor Mini SI55 A — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-luxor-mini-si55-a/02.webp",
        "alt": "JOHNSON ACERO Luxor Mini SI55 A — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-luxor-mini-si55-a/03.webp",
        "alt": "JOHNSON ACERO Luxor Mini SI55 A — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-luxor-mini-si55-a/04.webp",
        "alt": "JOHNSON ACERO Luxor Mini SI55 A — vista 4"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-luxor-mini-si55-a/05.webp",
        "alt": "JOHNSON ACERO Luxor Mini SI55 A — vista 5"
      }
    ]
  },
  {
    "id": "johnson-qadra-mini-q55a",
    "num": "51",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Quadra Mini Q55A",
    "image": "/assets/piletas/catalogo/johnson/johnson-qadra-mini-q55a/01.webp",
    "imageAlt": "JOHNSON ACERO Qadra Mini Q55a — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-qadra-mini-q55a/01.webp",
        "alt": "JOHNSON ACERO Qadra Mini Q55a — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-qadra-mini-q55a/02.webp",
        "alt": "JOHNSON ACERO Qadra Mini Q55a — vista 2"
      }
    ]
  },
  {
    "id": "johnson-quadra-max-q084-a",
    "num": "52",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Quadra Max Q084 A",
    "image": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q084-a/01.webp",
    "imageAlt": "JOHNSON ACERO Quadra Max Q084 A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q084-a/01.webp",
        "alt": "JOHNSON ACERO Quadra Max Q084 A — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q084-a/02.webp",
        "alt": "JOHNSON ACERO Quadra Max Q084 A — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q084-a/03.webp",
        "alt": "JOHNSON ACERO Quadra Max Q084 A — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q084-a/04.webp",
        "alt": "JOHNSON ACERO Quadra Max Q084 A — vista 4"
      }
    ]
  },
  {
    "id": "johnson-quadra-max-q71-a",
    "num": "53",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Quadra Max Q71 A",
    "image": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q71-a/01.webp",
    "imageAlt": "JOHNSON ACERO Quadra Max Q71 A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q71-a/01.webp",
        "alt": "JOHNSON ACERO Quadra Max Q71 A — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q71-a/02.webp",
        "alt": "JOHNSON ACERO Quadra Max Q71 A — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q71-a/03.webp",
        "alt": "JOHNSON ACERO Quadra Max Q71 A — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q71-a/04.webp",
        "alt": "JOHNSON ACERO Quadra Max Q71 A — vista 4"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q71-a/05.webp",
        "alt": "JOHNSON ACERO Quadra Max Q71 A — vista 5"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q71-a/06.webp",
        "alt": "JOHNSON ACERO Quadra Max Q71 A — vista 6"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q71-a/07.webp",
        "alt": "JOHNSON ACERO Quadra Max Q71 A — vista 7"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q71-a/08.webp",
        "alt": "JOHNSON ACERO Quadra Max Q71 A — vista 8"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-max-q71-a/09.webp",
        "alt": "JOHNSON ACERO Quadra Max Q71 A — vista 9"
      }
    ]
  },
  {
    "id": "johnson-quadra-q-085-a",
    "num": "54",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Quadra Q 085 A",
    "image": "/assets/piletas/catalogo/johnson/johnson-quadra-q-085-a/01.webp",
    "imageAlt": "JOHNSON ACERO Quadra Q 085 A — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q-085-a/01.webp",
        "alt": "JOHNSON ACERO Quadra Q 085 A — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q-085-a/02.webp",
        "alt": "JOHNSON ACERO Quadra Q 085 A — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q-085-a/03.webp",
        "alt": "JOHNSON ACERO Quadra Q 085 A — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-quadra-q-085-a/04.webp",
        "alt": "JOHNSON ACERO Quadra Q 085 A — vista 4"
      }
    ]
  },
  {
    "id": "johnson-signature-enkel-45-rose-gold-nano-pdv",
    "num": "55",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Signature Enkel 45 Rose Gold Nano PVD",
    "image": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-45-rose-gold-nano-pdv/01.webp",
    "imageAlt": "JOHNSON ACERO Signature Enkel 45 Rose Gold Nano PVD — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-45-rose-gold-nano-pdv/01.webp",
        "alt": "JOHNSON ACERO Signature Enkel 45 Rose Gold Nano PVD — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-45-rose-gold-nano-pdv/02.webp",
        "alt": "JOHNSON ACERO Signature Enkel 45 Rose Gold Nano PVD — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-45-rose-gold-nano-pdv/03.webp",
        "alt": "JOHNSON ACERO Signature Enkel 45 Rose Gold Nano PVD — vista 3"
      }
    ]
  },
  {
    "id": "johnson-signature-enkel-45-acero-inoxidable",
    "num": "56",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Signature Enkel 45 Acero Inoxidable",
    "image": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-45-acero-inoxidable/01.webp",
    "imageAlt": "JOHNSON ACERO Signature Enkel 45 Acero Inoxidable — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-45-acero-inoxidable/01.webp",
        "alt": "JOHNSON ACERO Signature Enkel 45 Acero Inoxidable — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-45-acero-inoxidable/02.webp",
        "alt": "JOHNSON ACERO Signature Enkel 45 Acero Inoxidable — vista 2"
      }
    ]
  },
  {
    "id": "johnson-signature-enkel-45-gun-black-nano-pdv",
    "num": "57",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Signature Enkel 45 Gun Black Nano PVD",
    "image": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-45-gun-black-nano-pdv/01.webp",
    "imageAlt": "JOHNSON ACERO Signature Enkel 45 Gun Black Nano PVD — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-45-gun-black-nano-pdv/01.webp",
        "alt": "JOHNSON ACERO Signature Enkel 45 Gun Black Nano PVD — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-45-gun-black-nano-pdv/02.webp",
        "alt": "JOHNSON ACERO Signature Enkel 45 Gun Black Nano PVD — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-45-gun-black-nano-pdv/03.webp",
        "alt": "JOHNSON ACERO Signature Enkel 45 Gun Black Nano PVD — vista 3"
      }
    ]
  },
  {
    "id": "johnson-signature-enkel-55",
    "num": "58",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Signature Enkel 55",
    "image": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55/01.webp",
    "imageAlt": "JOHNSON ACERO Signature Enkel 55 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55/01.webp",
        "alt": "JOHNSON ACERO Signature Enkel 55 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55/02.webp",
        "alt": "JOHNSON ACERO Signature Enkel 55 — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55/03.webp",
        "alt": "JOHNSON ACERO Signature Enkel 55 — vista 3"
      }
    ]
  },
  {
    "id": "johnson-signature-enkel-55-gun-black-nano-pdv",
    "num": "59",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Signature Enkel 55 Gun Black Nano PVD",
    "image": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55-gun-black-nano-pdv/01.webp",
    "imageAlt": "JOHNSON ACERO Signature Enkel 55 Gun Black Nano PVD — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55-gun-black-nano-pdv/01.webp",
        "alt": "JOHNSON ACERO Signature Enkel 55 Gun Black Nano PVD — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55-gun-black-nano-pdv/02.webp",
        "alt": "JOHNSON ACERO Signature Enkel 55 Gun Black Nano PVD — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55-gun-black-nano-pdv/03.webp",
        "alt": "JOHNSON ACERO Signature Enkel 55 Gun Black Nano PVD — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55-gun-black-nano-pdv/04.webp",
        "alt": "JOHNSON ACERO Signature Enkel 55 Gun Black Nano PVD — vista 4"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55-gun-black-nano-pdv/05.webp",
        "alt": "JOHNSON ACERO Signature Enkel 55 Gun Black Nano PVD — vista 5"
      }
    ]
  },
  {
    "id": "johnson-signature-enkel-55-rose-gold-nano-pdv",
    "num": "60",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Signature Enkel 55 Rose Gold Nano PVD",
    "image": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55-rose-gold-nano-pdv/01.webp",
    "imageAlt": "JOHNSON ACERO Signature Enkel 55 Rose Gold Nano PVD — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55-rose-gold-nano-pdv/01.webp",
        "alt": "JOHNSON ACERO Signature Enkel 55 Rose Gold Nano PVD — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55-rose-gold-nano-pdv/02.webp",
        "alt": "JOHNSON ACERO Signature Enkel 55 Rose Gold Nano PVD — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55-rose-gold-nano-pdv/03.webp",
        "alt": "JOHNSON ACERO Signature Enkel 55 Rose Gold Nano PVD — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-55-rose-gold-nano-pdv/04.webp",
        "alt": "JOHNSON ACERO Signature Enkel 55 Rose Gold Nano PVD — vista 4"
      }
    ]
  },
  {
    "id": "johnson-signature-enkel-75",
    "num": "61",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Signature Enkel 75",
    "image": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75/01.webp",
    "imageAlt": "JOHNSON ACERO Signature Enkel 75 — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75/01.webp",
        "alt": "JOHNSON ACERO Signature Enkel 75 — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75/02.webp",
        "alt": "JOHNSON ACERO Signature Enkel 75 — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75/03.webp",
        "alt": "JOHNSON ACERO Signature Enkel 75 — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75/04.webp",
        "alt": "JOHNSON ACERO Signature Enkel 75 — vista 4"
      }
    ]
  },
  {
    "id": "johnson-signature-enkel-75-gun-black-nano-pdv",
    "num": "62",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Signature Enkel 75 Gun Black Nano PVD",
    "image": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75-gun-black-nano-pdv/01.webp",
    "imageAlt": "JOHNSON ACERO Signature Enkel 75 Gun Black Nano PVD — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75-gun-black-nano-pdv/01.webp",
        "alt": "JOHNSON ACERO Signature Enkel 75 Gun Black Nano PVD — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75-gun-black-nano-pdv/02.webp",
        "alt": "JOHNSON ACERO Signature Enkel 75 Gun Black Nano PVD — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75-gun-black-nano-pdv/03.webp",
        "alt": "JOHNSON ACERO Signature Enkel 75 Gun Black Nano PVD — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75-gun-black-nano-pdv/04.webp",
        "alt": "JOHNSON ACERO Signature Enkel 75 Gun Black Nano PVD — vista 4"
      }
    ]
  },
  {
    "id": "johnson-signature-enkel-75-rose-gold-nano-pdv",
    "num": "63",
    "brand": "johnson",
    "brandLabel": "JOHNSON ACERO",
    "name": "Signature Enkel 75 Rose Gold Nano PVD",
    "image": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75-rose-gold-nano-pdv/01.webp",
    "imageAlt": "JOHNSON ACERO Signature Enkel 75 Rose Gold Nano PVD — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75-rose-gold-nano-pdv/01.webp",
        "alt": "JOHNSON ACERO Signature Enkel 75 Rose Gold Nano PVD — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75-rose-gold-nano-pdv/02.webp",
        "alt": "JOHNSON ACERO Signature Enkel 75 Rose Gold Nano PVD — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75-rose-gold-nano-pdv/03.webp",
        "alt": "JOHNSON ACERO Signature Enkel 75 Rose Gold Nano PVD — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/johnson/johnson-signature-enkel-75-rose-gold-nano-pdv/04.webp",
        "alt": "JOHNSON ACERO Signature Enkel 75 Rose Gold Nano PVD — vista 4"
      }
    ]
  },
  {
    "id": "neue-bacha-de-bano-dalian",
    "num": "64",
    "brand": "neue",
    "brandLabel": "NEUE",
    "name": "Bacha de baño Dalian",
    "image": "/assets/piletas/catalogo/neue/neue-bacha-de-bano-dalian/01.webp",
    "imageAlt": "NEUE Bacha de baño Dalian — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-bano-dalian/01.webp",
        "alt": "NEUE Bacha de baño Dalian — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-bano-dalian/02.webp",
        "alt": "NEUE Bacha de baño Dalian — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-bano-dalian/03.webp",
        "alt": "NEUE Bacha de baño Dalian — vista 3"
      }
    ]
  },
  {
    "id": "neue-bacha-de-bano-tianjin",
    "num": "65",
    "brand": "neue",
    "brandLabel": "NEUE",
    "name": "Bacha de baño Tianjin",
    "image": "/assets/piletas/catalogo/neue/neue-bacha-de-bano-tianjin/01.webp",
    "imageAlt": "NEUE Bacha de baño Tianjin — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-bano-tianjin/01.webp",
        "alt": "NEUE Bacha de baño Tianjin — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-bano-tianjin/02.webp",
        "alt": "NEUE Bacha de baño Tianjin — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-bano-tianjin/03.webp",
        "alt": "NEUE Bacha de baño Tianjin — vista 3"
      }
    ]
  },
  {
    "id": "neue-bacha-de-cocina-essen",
    "num": "66",
    "brand": "neue",
    "brandLabel": "NEUE",
    "name": "Bacha de cocina Essen",
    "image": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-essen/01.webp",
    "imageAlt": "NEUE Bacha de cocina Essen — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-essen/01.webp",
        "alt": "NEUE Bacha de cocina Essen — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-essen/02.webp",
        "alt": "NEUE Bacha de cocina Essen — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-essen/03.webp",
        "alt": "NEUE Bacha de cocina Essen — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-essen/04.webp",
        "alt": "NEUE Bacha de cocina Essen — vista 4"
      }
    ]
  },
  {
    "id": "neue-bacha-de-cocina-friburgo",
    "num": "67",
    "brand": "neue",
    "brandLabel": "NEUE",
    "name": "Bacha de cocina Friburgo",
    "image": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-friburgo/01.webp",
    "imageAlt": "NEUE Bacha de cocina Friburgo — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-friburgo/01.webp",
        "alt": "NEUE Bacha de cocina Friburgo — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-friburgo/02.webp",
        "alt": "NEUE Bacha de cocina Friburgo — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-friburgo/03.webp",
        "alt": "NEUE Bacha de cocina Friburgo — vista 3"
      }
    ]
  },
  {
    "id": "neue-bacha-de-cocina-stuttgart",
    "num": "68",
    "brand": "neue",
    "brandLabel": "NEUE",
    "name": "Bacha de cocina Stuttgart",
    "image": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-stuttgart/01.webp",
    "imageAlt": "NEUE Bacha de cocina Stuttgart — vista principal",
    "images": [
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-stuttgart/01.webp",
        "alt": "NEUE Bacha de cocina Stuttgart — vista principal"
      },
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-stuttgart/02.webp",
        "alt": "NEUE Bacha de cocina Stuttgart — vista 2"
      },
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-stuttgart/03.webp",
        "alt": "NEUE Bacha de cocina Stuttgart — vista 3"
      },
      {
        "src": "/assets/piletas/catalogo/neue/neue-bacha-de-cocina-stuttgart/04.webp",
        "alt": "NEUE Bacha de cocina Stuttgart — vista 4"
      }
    ]
  }
];

const ALL_INSTALLATIONS: PiletaInstallation[] = ['sobremesada', 'enrasada', 'bajo-mesada'];

const PILETA_SPECS: Record<
  string,
  { category: PiletaCategory; installations: PiletaInstallation[] }
> = {
  // Griferías Johnson (3)
  'johnson-griferia-glow-black': { category: 'griferias', installations: [] },
  'johnson-griferia-glow-black-gold': { category: 'griferias', installations: [] },
  'johnson-griferia-glow-steel': { category: 'griferias', installations: [] },

  // Baño Johnson (10)
  'johnson-aura-38-rose-gold-nano-pvd': { category: 'bano', installations: [] },
  'johnson-axis-55-black-nano-pvd': { category: 'bano', installations: [] },
  'johnson-baly-340l': { category: 'bano', installations: [] },
  'johnson-danna': { category: 'bano', installations: [] },
  'johnson-o-250l': { category: 'bano', installations: [] },
  'johnson-o-300l': { category: 'bano', installations: [] },
  'johnson-o-340l': { category: 'bano', installations: [] },
  'johnson-ov-330l': { category: 'bano', installations: [] },
  'johnson-ov-370l': { category: 'bano', installations: [] },
  'johnson-ov-440l': { category: 'bano', installations: [] },

  // Cocina · Dobles Johnson (14)
  'johnson-quadra-max-q084-a': { category: 'cocina-doble', installations: ['sobremesada'] },
  'johnson-quadra-q-085-a': { category: 'cocina-doble', installations: ['sobremesada'] },
  'johnson-quadra-q76': { category: 'cocina-doble', installations: ['bajo-mesada'] },
  'johnson-quadra-q-76-a': { category: 'cocina-doble', installations: ['sobremesada'] },
  'johnson-c-37': { category: 'cocina-doble', installations: ['bajo-mesada'] },
  'johnson-c-28': { category: 'cocina-doble', installations: ['bajo-mesada'] },
  'johnson-r-37': { category: 'cocina-doble', installations: ['bajo-mesada'] },
  'johnson-r-63': { category: 'cocina-doble', installations: ['bajo-mesada'] },
  'johnson-r-6318-f': { category: 'cocina-doble', installations: ['sobremesada'] },
  'johnson-axa-d78-a': { category: 'cocina-doble', installations: ['sobremesada'] },
  'johnson-cc-28': { category: 'cocina-doble', installations: ['bajo-mesada'] },
  'johnson-rr-63': { category: 'cocina-doble', installations: ['bajo-mesada'] },
  'johnson-rr-37': { category: 'cocina-doble', installations: ['bajo-mesada'] },
  'johnson-cc-37': { category: 'cocina-doble', installations: ['bajo-mesada'] },

  // Cocina · Simples Johnson (33)
  'johnson-signature-enkel-75-rose-gold-nano-pdv': { category: 'cocina-simple', installations: ALL_INSTALLATIONS },
  'johnson-signature-enkel-55-rose-gold-nano-pdv': { category: 'cocina-simple', installations: ALL_INSTALLATIONS },
  'johnson-signature-enkel-45-rose-gold-nano-pdv': { category: 'cocina-simple', installations: ALL_INSTALLATIONS },
  'johnson-signature-enkel-75-gun-black-nano-pdv': { category: 'cocina-simple', installations: ALL_INSTALLATIONS },
  'johnson-signature-enkel-55-gun-black-nano-pdv': { category: 'cocina-simple', installations: ALL_INSTALLATIONS },
  'johnson-signature-enkel-45-gun-black-nano-pdv': { category: 'cocina-simple', installations: ALL_INSTALLATIONS },
  'johnson-signature-enkel-75': { category: 'cocina-simple', installations: ALL_INSTALLATIONS },
  'johnson-signature-enkel-55': { category: 'cocina-simple', installations: ALL_INSTALLATIONS },
  'johnson-signature-enkel-45-acero-inoxidable': { category: 'cocina-simple', installations: ALL_INSTALLATIONS },
  'johnson-curve-si77-a': { category: 'cocina-simple', installations: ['sobremesada'] },
  'johnson-luxor-si85-a': { category: 'cocina-simple', installations: ['sobremesada'] },
  'johnson-lxor-compact-si71-a': { category: 'cocina-simple', installations: ['sobremesada'] },
  'johnson-luxor-mini-si55-a': { category: 'cocina-simple', installations: ['sobremesada'] },
  'johnson-quadra-max-q71-a': { category: 'cocina-simple', installations: ['sobremesada'] },
  'johnson-qadra-mini-q55a': { category: 'cocina-simple', installations: ['sobremesada'] },
  'johnson-quadra-q37': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-quadra-q40': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-e60': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-e60-a': { category: 'cocina-simple', installations: ['sobremesada'] },
  'johnson-e54': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-e-50-18': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-e-44': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-e-37': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-e-28': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-t-34': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-o-37a': { category: 'cocina-simple', installations: ['sobremesada'] },
  'johnson-on-30a': { category: 'cocina-simple', installations: ['sobremesada'] },
  'johnson-ee-28': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-zz-52': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-tt-34': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-ee-37': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-z-52': { category: 'cocina-simple', installations: ['bajo-mesada'] },
  'johnson-zn-5218-a': { category: 'cocina-simple', installations: ['sobremesada'] },

  // Lavadero Johnson (3 — todas simples)
  'johnson-g50': { category: 'lavadero', installations: ['bajo-mesada'] },
  'johnson-ln-50': { category: 'lavadero', installations: ['bajo-mesada'] },
  'johnson-ln-50-a': { category: 'lavadero', installations: ['sobremesada'] },

  // Neue (5)
  'neue-bacha-de-bano-dalian': { category: 'bano', installations: [] },
  'neue-bacha-de-bano-tianjin': { category: 'bano', installations: [] },
  'neue-bacha-de-cocina-essen': { category: 'cocina-doble', installations: [] },
  'neue-bacha-de-cocina-friburgo': { category: 'cocina-simple', installations: [] },
  'neue-bacha-de-cocina-stuttgart': { category: 'cocina-simple', installations: [] }
};

export const PILETAS_PRODUCTS: PiletaProduct[] = RAW_PILETAS_PRODUCTS.map((item) => {
  const spec = PILETA_SPECS[item.id] ?? { category: 'cocina-simple', installations: [] };
  const installationLabel = spec.installations
    .map((inst) => PILETAS_INSTALLATION_LABELS[inst])
    .join(' / ');

  return {
    ...item,
    category: spec.category,
    categoryLabel: PILETAS_CATEGORY_LABELS[spec.category],
    installations: spec.installations,
    installationLabel,
    whatsappUrl: getWhatsAppUrl(
      `Hola Dodera Hermanos Marmolería, quisiera consultar por ${item.name} (${item.brandLabel}).`
    )
  };
});

export function getPiletaById(id: string): PiletaProduct | undefined {
  return PILETAS_PRODUCTS.find((p) => p.id === id);
}

export const PILETAS_HERO_CONTENT = {
  eyebrow: '02 / CATÁLOGO DE PILETAS',
  title: 'Piletas y bachas para tu proyecto.',
  description: 'Conocé los modelos de Johnson y Neue. Te ayudamos a elegir el más adecuado para tu mesada.',
  cadLabels: {
    radius: 'R 420',
    height: '240'
  }
};

export const PRE_FOOTER_CONTENT = {
  question: '¿No sabés qué pileta elegir?',
  actionLabel: 'Consultanos →',
  actionMessage: 'Hola Dodera Hermanos Marmolería, quisiera asesoramiento para elegir la pileta adecuada para mi proyecto.'
};
