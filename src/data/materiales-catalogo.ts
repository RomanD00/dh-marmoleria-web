/**
 * ==========================================================================
 * CATÁLOGO COMPLETO DE MODELOS DE MATERIALES — CAPA DE DATOS DESACOPLADA
 * Dodera Hermanos Marmolería (DH Mármoles)
 * Total: 247 modelos reales across 4 familias.
 * ==========================================================================
 */

export type MaterialFamilySlug = 'granito' | 'cuarzo' | 'sinterizados' | 'marmol';

export interface MaterialFamilyMeta {
  slug: MaterialFamilySlug;
  code: string;
  name: string;
  eyebrow: string;
  description: string;
  hasBrandFilter: boolean;
  brandOrder?: readonly string[];
  ogImage: string;
}

export interface MaterialModelImage {
  src: string;
  alt: string;
}

export interface MaterialModel {
  slug: string;
  family: MaterialFamilySlug;
  name: string;
  brand?: string;
  images: MaterialModelImage[];
}

export const MATERIAL_FAMILIES_META: Record<MaterialFamilySlug, MaterialFamilyMeta> = {
  granito: {
    slug: 'granito',
    code: 'M / 01',
    name: 'Granito',
    eyebrow: 'CATÁLOGO / MATERIALES / M · 01',
    description:
      'Selección de granitos naturales para mesadas, islas, quinchos y escaleras. Consultanos por disponibilidad de placas y terminaciones.',
    hasBrandFilter: false,
    ogImage: '/assets/materiales/catalogo/granito/coffee-brown/01.webp'
  },
  cuarzo: {
    slug: 'cuarzo',
    code: 'M / 02',
    name: 'Cuarzo',
    eyebrow: 'CATÁLOGO / MATERIALES / M · 02',
    description:
      'Superficies compactas de cuarzo de marcas líderes. Filtrá por fabricante y consultanos por el modelo ideal para tu proyecto.',
    hasBrandFilter: true,
    brandOrder: ['Purastone', 'Silestone', 'Guidoni'],
    ogImage: '/assets/materiales/catalogo/cuarzo/arabescato-cervaiole/01.webp'
  },
  sinterizados: {
    slug: 'sinterizados',
    code: 'M / 03',
    name: 'Sinterizados',
    eyebrow: 'CATÁLOGO / MATERIALES / M · 03',
    description:
      'Piedra ultracompacta de ingeniería para cocinas, revestimientos y exteriores. Filtrá por marca para explorar los modelos.',
    hasBrandFilter: true,
    brandOrder: ['Pura Prima', 'Xstone', 'Arklam', 'Vertek'],
    ogImage: '/assets/materiales/catalogo/sinterizados/arabescato-wow/01.webp'
  },
  marmol: {
    slug: 'marmol',
    code: 'M / 04',
    name: 'Mármol',
    eyebrow: 'CATÁLOGO / MATERIALES / M · 04',
    description:
      'Placas de mármol natural seleccionadas por veta y carácter para baños, islas protagónicas y revestimientos a medida.',
    hasBrandFilter: false,
    ogImage: '/assets/materiales/catalogo/marmol/calacatta/01.webp'
  }
};

export const MATERIAL_FAMILY_SLUGS: MaterialFamilySlug[] = [
  'granito',
  'cuarzo',
  'sinterizados',
  'marmol'
];

export const MATERIAL_MODELS: MaterialModel[] = [
  {
    "slug": "acropolis",
    "family": "granito",
    "name": "Acrópolis",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/acropolis/01.webp",
        "alt": "Granito Acrópolis — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/acropolis/02.webp",
        "alt": "Granito Acrópolis — vista 2"
      }
    ]
  },
  {
    "slug": "alpinus",
    "family": "granito",
    "name": "Alpinus",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/alpinus/01.webp",
        "alt": "Granito Alpinus — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/alpinus/02.webp",
        "alt": "Granito Alpinus — vista 2"
      }
    ]
  },
  {
    "slug": "amarello",
    "family": "granito",
    "name": "Amarello",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/amarello/01.webp",
        "alt": "Granito Amarello — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/amarello/02.webp",
        "alt": "Granito Amarello — vista 2"
      }
    ]
  },
  {
    "slug": "azul-labrador",
    "family": "granito",
    "name": "Azul Labrador",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/azul-labrador/01.webp",
        "alt": "Granito Azul Labrador — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/azul-labrador/02.webp",
        "alt": "Granito Azul Labrador — vista 2"
      }
    ]
  },
  {
    "slug": "black-ash",
    "family": "granito",
    "name": "Black Ash",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/black-ash/01.webp",
        "alt": "Granito Black Ash — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/black-ash/02.webp",
        "alt": "Granito Black Ash — vista 2"
      }
    ]
  },
  {
    "slug": "blanco-dallas",
    "family": "granito",
    "name": "Blanco Dallas",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/blanco-dallas/01.webp",
        "alt": "Granito Blanco Dallas — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/blanco-dallas/02.webp",
        "alt": "Granito Blanco Dallas — vista 2"
      }
    ]
  },
  {
    "slug": "beige-mara",
    "family": "granito",
    "name": "Beige Mara",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/beige-mara/01.webp",
        "alt": "Granito Beige Mara — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/beige-mara/02.webp",
        "alt": "Granito Beige Mara — vista 2"
      }
    ]
  },
  {
    "slug": "blanco-ceara",
    "family": "granito",
    "name": "Blanco Ceara",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/blanco-ceara/01.webp",
        "alt": "Granito Blanco Ceara — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/blanco-ceara/02.webp",
        "alt": "Granito Blanco Ceara — vista 2"
      }
    ]
  },
  {
    "slug": "blue-night",
    "family": "granito",
    "name": "Blue Night",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/blue-night/01.webp",
        "alt": "Granito Blue Night — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/blue-night/02.webp",
        "alt": "Granito Blue Night — vista 2"
      }
    ]
  },
  {
    "slug": "coffee-brown",
    "family": "granito",
    "name": "Coffee Brown",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/coffee-brown/01.webp",
        "alt": "Granito Coffee Brown — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/coffee-brown/02.webp",
        "alt": "Granito Coffee Brown — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/granito/coffee-brown/03.webp",
        "alt": "Granito Coffee Brown — vista 3"
      }
    ]
  },
  {
    "slug": "gris-perla",
    "family": "granito",
    "name": "Gris Perla",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/gris-perla/01.webp",
        "alt": "Granito Gris Perla — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/gris-perla/02.webp",
        "alt": "Granito Gris Perla — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/granito/gris-perla/03.webp",
        "alt": "Granito Gris Perla — vista 3"
      }
    ]
  },
  {
    "slug": "gris-mara",
    "family": "granito",
    "name": "Gris Mara",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/gris-mara/01.webp",
        "alt": "Granito Gris Mara — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/gris-mara/02.webp",
        "alt": "Granito Gris Mara — vista 2"
      }
    ]
  },
  {
    "slug": "kashmir-white",
    "family": "granito",
    "name": "Kashmir White",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/kashmir-white/01.webp",
        "alt": "Granito Kashmir White — vista principal"
      }
    ]
  },
  {
    "slug": "negro-absoluto",
    "family": "granito",
    "name": "Negro Absoluto",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/negro-absoluto/01.webp",
        "alt": "Granito Negro Absoluto — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/negro-absoluto/02.webp",
        "alt": "Granito Negro Absoluto — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/granito/negro-absoluto/03.webp",
        "alt": "Granito Negro Absoluto — vista 3"
      }
    ]
  },
  {
    "slug": "negro-boreal-leather",
    "family": "granito",
    "name": "Negro Boreal Leather",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/negro-boreal-leather/01.webp",
        "alt": "Granito Negro Boreal Leather — vista principal"
      }
    ]
  },
  {
    "slug": "negro-brasil",
    "family": "granito",
    "name": "Negro Brasil",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/negro-brasil/01.webp",
        "alt": "Granito Negro Brasil — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/negro-brasil/02.webp",
        "alt": "Granito Negro Brasil — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/granito/negro-brasil/03.webp",
        "alt": "Granito Negro Brasil — vista 3"
      }
    ]
  },
  {
    "slug": "negro-boreal",
    "family": "granito",
    "name": "Negro boreal",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/negro-boreal/01.webp",
        "alt": "Granito Negro boreal — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/negro-boreal/02.webp",
        "alt": "Granito Negro boreal — vista 2"
      }
    ]
  },
  {
    "slug": "porfido",
    "family": "granito",
    "name": "Porfido",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/porfido/01.webp",
        "alt": "Granito Porfido — vista principal"
      }
    ]
  },
  {
    "slug": "rosa-del-salto",
    "family": "granito",
    "name": "Rosa del salto",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/rosa-del-salto/01.webp",
        "alt": "Granito Rosa del salto — vista principal"
      }
    ]
  },
  {
    "slug": "verde-san-francisco",
    "family": "granito",
    "name": "Verde San Francisco",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/verde-san-francisco/01.webp",
        "alt": "Granito Verde San Francisco — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/verde-san-francisco/02.webp",
        "alt": "Granito Verde San Francisco — vista 2"
      }
    ]
  },
  {
    "slug": "verde-ubatuba",
    "family": "granito",
    "name": "Verde Ubatuba",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/verde-ubatuba/01.webp",
        "alt": "Granito Verde Ubatuba — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/verde-ubatuba/02.webp",
        "alt": "Granito Verde Ubatuba — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/granito/verde-ubatuba/03.webp",
        "alt": "Granito Verde Ubatuba — vista 3"
      }
    ]
  },
  {
    "slug": "versacce",
    "family": "granito",
    "name": "Versacce",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/versacce/01.webp",
        "alt": "Granito Versacce — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/versacce/02.webp",
        "alt": "Granito Versacce — vista 2"
      }
    ]
  },
  {
    "slug": "volga-blue",
    "family": "granito",
    "name": "Volga Blue",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/volga-blue/01.webp",
        "alt": "Granito Volga Blue — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/volga-blue/02.webp",
        "alt": "Granito Volga Blue — vista 2"
      }
    ]
  },
  {
    "slug": "via-lactea",
    "family": "granito",
    "name": "Vía Láctea",
    "images": [
      {
        "src": "/assets/materiales/catalogo/granito/via-lactea/01.webp",
        "alt": "Granito Vía Láctea — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/granito/via-lactea/02.webp",
        "alt": "Granito Vía Láctea — vista 2"
      }
    ]
  },
  {
    "slug": "agatha",
    "family": "cuarzo",
    "name": "Agatha",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/agatha/01.webp",
        "alt": "Cuarzo Agatha (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/agatha/02.webp",
        "alt": "Cuarzo Agatha (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/agatha/03.webp",
        "alt": "Cuarzo Agatha (Guidoni) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/agatha/04.webp",
        "alt": "Cuarzo Agatha (Guidoni) — vista 4"
      }
    ]
  },
  {
    "slug": "bianco-carrara",
    "family": "cuarzo",
    "name": "Bianco Carrara",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/bianco-carrara/01.webp",
        "alt": "Cuarzo Bianco Carrara (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/bianco-carrara/02.webp",
        "alt": "Cuarzo Bianco Carrara (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/bianco-carrara/03.webp",
        "alt": "Cuarzo Bianco Carrara (Guidoni) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/bianco-carrara/04.webp",
        "alt": "Cuarzo Bianco Carrara (Guidoni) — vista 4"
      }
    ]
  },
  {
    "slug": "blanco-absoluto",
    "family": "cuarzo",
    "name": "Blanco Absoluto",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-absoluto/01.webp",
        "alt": "Cuarzo Blanco Absoluto (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-absoluto/02.webp",
        "alt": "Cuarzo Blanco Absoluto (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-absoluto/03.webp",
        "alt": "Cuarzo Blanco Absoluto (Guidoni) — vista 3"
      }
    ]
  },
  {
    "slug": "blanco-paloma",
    "family": "cuarzo",
    "name": "Blanco Paloma",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-paloma/01.webp",
        "alt": "Cuarzo Blanco Paloma (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-paloma/02.webp",
        "alt": "Cuarzo Blanco Paloma (Guidoni) — vista 2"
      }
    ]
  },
  {
    "slug": "blanco-stellar",
    "family": "cuarzo",
    "name": "Blanco Stellar",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-stellar/01.webp",
        "alt": "Cuarzo Blanco Stellar (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-stellar/02.webp",
        "alt": "Cuarzo Blanco Stellar (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-stellar/03.webp",
        "alt": "Cuarzo Blanco Stellar (Guidoni) — vista 3"
      }
    ]
  },
  {
    "slug": "calacatta-gold",
    "family": "cuarzo",
    "name": "Calacatta Gold",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-gold/01.webp",
        "alt": "Cuarzo Calacatta Gold (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-gold/02.webp",
        "alt": "Cuarzo Calacatta Gold (Guidoni) — vista 2"
      }
    ]
  },
  {
    "slug": "calacatta-misty",
    "family": "cuarzo",
    "name": "Calacatta Misty",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-misty/01.webp",
        "alt": "Cuarzo Calacatta Misty (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-misty/02.webp",
        "alt": "Cuarzo Calacatta Misty (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-misty/03.webp",
        "alt": "Cuarzo Calacatta Misty (Guidoni) — vista 3"
      }
    ]
  },
  {
    "slug": "celestial-blue",
    "family": "cuarzo",
    "name": "Celestial Blue",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/celestial-blue/01.webp",
        "alt": "Cuarzo Celestial Blue (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/celestial-blue/02.webp",
        "alt": "Cuarzo Celestial Blue (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/celestial-blue/03.webp",
        "alt": "Cuarzo Celestial Blue (Guidoni) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/celestial-blue/04.webp",
        "alt": "Cuarzo Celestial Blue (Guidoni) — vista 4"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/celestial-blue/05.webp",
        "alt": "Cuarzo Celestial Blue (Guidoni) — vista 5"
      }
    ]
  },
  {
    "slug": "crema-pissa",
    "family": "cuarzo",
    "name": "Crema Pissa",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/crema-pissa/01.webp",
        "alt": "Cuarzo Crema Pissa (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/crema-pissa/02.webp",
        "alt": "Cuarzo Crema Pissa (Guidoni) — vista 2"
      }
    ]
  },
  {
    "slug": "calacatta-divine",
    "family": "cuarzo",
    "name": "Calacatta divine",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-divine/01.webp",
        "alt": "Cuarzo Calacatta divine (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-divine/02.webp",
        "alt": "Cuarzo Calacatta divine (Guidoni) — vista 2"
      }
    ]
  },
  {
    "slug": "calacatta-venato",
    "family": "cuarzo",
    "name": "Calacatta venato",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-venato/01.webp",
        "alt": "Cuarzo Calacatta venato (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-venato/02.webp",
        "alt": "Cuarzo Calacatta venato (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-venato/03.webp",
        "alt": "Cuarzo Calacatta venato (Guidoni) — vista 3"
      }
    ]
  },
  {
    "slug": "ferrara-black",
    "family": "cuarzo",
    "name": "Ferrara Black",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/ferrara-black/01.webp",
        "alt": "Cuarzo Ferrara Black (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/ferrara-black/02.webp",
        "alt": "Cuarzo Ferrara Black (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/ferrara-black/03.webp",
        "alt": "Cuarzo Ferrara Black (Guidoni) — vista 3"
      }
    ]
  },
  {
    "slug": "gri-claro",
    "family": "cuarzo",
    "name": "Gri Claro",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/gri-claro/01.webp",
        "alt": "Cuarzo Gri Claro (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/gri-claro/02.webp",
        "alt": "Cuarzo Gri Claro (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/gri-claro/03.webp",
        "alt": "Cuarzo Gri Claro (Guidoni) — vista 3"
      }
    ]
  },
  {
    "slug": "gris-olimpus",
    "family": "cuarzo",
    "name": "Gris Olimpus",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-olimpus/01.webp",
        "alt": "Cuarzo Gris Olimpus (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-olimpus/02.webp",
        "alt": "Cuarzo Gris Olimpus (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-olimpus/03.webp",
        "alt": "Cuarzo Gris Olimpus (Guidoni) — vista 3"
      }
    ]
  },
  {
    "slug": "marron-capuccino",
    "family": "cuarzo",
    "name": "Marrón Capuccino",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/marron-capuccino/01.webp",
        "alt": "Cuarzo Marrón Capuccino (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/marron-capuccino/02.webp",
        "alt": "Cuarzo Marrón Capuccino (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/marron-capuccino/03.webp",
        "alt": "Cuarzo Marrón Capuccino (Guidoni) — vista 3"
      }
    ]
  },
  {
    "slug": "marron-patagonia",
    "family": "cuarzo",
    "name": "Marrón Patagónia",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/marron-patagonia/01.webp",
        "alt": "Cuarzo Marrón Patagónia (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/marron-patagonia/02.webp",
        "alt": "Cuarzo Marrón Patagónia (Guidoni) — vista 2"
      }
    ]
  },
  {
    "slug": "molokini-blue",
    "family": "cuarzo",
    "name": "Molokini Blue",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/molokini-blue/01.webp",
        "alt": "Cuarzo Molokini Blue (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/molokini-blue/02.webp",
        "alt": "Cuarzo Molokini Blue (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/molokini-blue/03.webp",
        "alt": "Cuarzo Molokini Blue (Guidoni) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/molokini-blue/04.webp",
        "alt": "Cuarzo Molokini Blue (Guidoni) — vista 4"
      }
    ]
  },
  {
    "slug": "negro-absoluto",
    "family": "cuarzo",
    "name": "Negro Absoluto",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-absoluto/01.webp",
        "alt": "Cuarzo Negro Absoluto (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-absoluto/02.webp",
        "alt": "Cuarzo Negro Absoluto (Guidoni) — vista 2"
      }
    ]
  },
  {
    "slug": "negro-goya",
    "family": "cuarzo",
    "name": "Negro Goya",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-goya/01.webp",
        "alt": "Cuarzo Negro Goya (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-goya/02.webp",
        "alt": "Cuarzo Negro Goya (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-goya/03.webp",
        "alt": "Cuarzo Negro Goya (Guidoni) — vista 3"
      }
    ]
  },
  {
    "slug": "negro-marquina",
    "family": "cuarzo",
    "name": "Negro Marquina",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-marquina/01.webp",
        "alt": "Cuarzo Negro Marquina (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-marquina/02.webp",
        "alt": "Cuarzo Negro Marquina (Guidoni) — vista 2"
      }
    ]
  },
  {
    "slug": "negro-stellar",
    "family": "cuarzo",
    "name": "Negro Stellar",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-stellar/01.webp",
        "alt": "Cuarzo Negro Stellar (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-stellar/02.webp",
        "alt": "Cuarzo Negro Stellar (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-stellar/03.webp",
        "alt": "Cuarzo Negro Stellar (Guidoni) — vista 3"
      }
    ]
  },
  {
    "slug": "palisades-gold",
    "family": "cuarzo",
    "name": "Palisades Gold",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/palisades-gold/01.webp",
        "alt": "Cuarzo Palisades Gold (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/palisades-gold/02.webp",
        "alt": "Cuarzo Palisades Gold (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/palisades-gold/03.webp",
        "alt": "Cuarzo Palisades Gold (Guidoni) — vista 3"
      }
    ]
  },
  {
    "slug": "rojo-indigo",
    "family": "cuarzo",
    "name": "Rojo Indigo",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/rojo-indigo/01.webp",
        "alt": "Cuarzo Rojo Indigo (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/rojo-indigo/02.webp",
        "alt": "Cuarzo Rojo Indigo (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/rojo-indigo/03.webp",
        "alt": "Cuarzo Rojo Indigo (Guidoni) — vista 3"
      }
    ]
  },
  {
    "slug": "smoky-patagonia",
    "family": "cuarzo",
    "name": "Smoky Patagonia",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/smoky-patagonia/01.webp",
        "alt": "Cuarzo Smoky Patagonia (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/smoky-patagonia/02.webp",
        "alt": "Cuarzo Smoky Patagonia (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/smoky-patagonia/03.webp",
        "alt": "Cuarzo Smoky Patagonia (Guidoni) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/smoky-patagonia/04.webp",
        "alt": "Cuarzo Smoky Patagonia (Guidoni) — vista 4"
      }
    ]
  },
  {
    "slug": "suggar-white",
    "family": "cuarzo",
    "name": "Suggar white",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/suggar-white/01.webp",
        "alt": "Cuarzo Suggar white (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/suggar-white/02.webp",
        "alt": "Cuarzo Suggar white (Guidoni) — vista 2"
      }
    ]
  },
  {
    "slug": "terrazo-white",
    "family": "cuarzo",
    "name": "Terrazo white",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/terrazo-white/01.webp",
        "alt": "Cuarzo Terrazo white (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/terrazo-white/02.webp",
        "alt": "Cuarzo Terrazo white (Guidoni) — vista 2"
      }
    ]
  },
  {
    "slug": "verde-apple",
    "family": "cuarzo",
    "name": "Verde Apple",
    "brand": "Guidoni",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/verde-apple/01.webp",
        "alt": "Cuarzo Verde Apple (Guidoni) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/verde-apple/02.webp",
        "alt": "Cuarzo Verde Apple (Guidoni) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/verde-apple/03.webp",
        "alt": "Cuarzo Verde Apple (Guidoni) — vista 3"
      }
    ]
  },
  {
    "slug": "arabescato-cervaiole",
    "family": "cuarzo",
    "name": "Arabescato Cervaiole",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/arabescato-cervaiole/01.webp",
        "alt": "Cuarzo Arabescato Cervaiole (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/arabescato-cervaiole/02.webp",
        "alt": "Cuarzo Arabescato Cervaiole (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/arabescato-cervaiole/03.webp",
        "alt": "Cuarzo Arabescato Cervaiole (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "basaltina",
    "family": "cuarzo",
    "name": "Basaltina",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/basaltina/01.webp",
        "alt": "Cuarzo Basaltina (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/basaltina/02.webp",
        "alt": "Cuarzo Basaltina (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/basaltina/03.webp",
        "alt": "Cuarzo Basaltina (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "bianco-luxe",
    "family": "cuarzo",
    "name": "Bianco Luxe",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/bianco-luxe/01.webp",
        "alt": "Cuarzo Bianco Luxe (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/bianco-luxe/02.webp",
        "alt": "Cuarzo Bianco Luxe (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/bianco-luxe/03.webp",
        "alt": "Cuarzo Bianco Luxe (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "bianco-silver",
    "family": "cuarzo",
    "name": "Bianco Silver",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/bianco-silver/01.webp",
        "alt": "Cuarzo Bianco Silver (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/bianco-silver/02.webp",
        "alt": "Cuarzo Bianco Silver (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/bianco-silver/03.webp",
        "alt": "Cuarzo Bianco Silver (Purastone) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/bianco-silver/04.webp",
        "alt": "Cuarzo Bianco Silver (Purastone) — vista 4"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/bianco-silver/05.webp",
        "alt": "Cuarzo Bianco Silver (Purastone) — vista 5"
      }
    ]
  },
  {
    "slug": "blanco-cana",
    "family": "cuarzo",
    "name": "Blanco Cana",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-cana/01.webp",
        "alt": "Cuarzo Blanco Cana (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-cana/02.webp",
        "alt": "Cuarzo Blanco Cana (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-cana/03.webp",
        "alt": "Cuarzo Blanco Cana (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "blanco-glitter",
    "family": "cuarzo",
    "name": "Blanco Glitter",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-glitter/01.webp",
        "alt": "Cuarzo Blanco Glitter (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-glitter/02.webp",
        "alt": "Cuarzo Blanco Glitter (Purastone) — vista 2"
      }
    ]
  },
  {
    "slug": "blanco-icon",
    "family": "cuarzo",
    "name": "Blanco Icon",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-icon/01.webp",
        "alt": "Cuarzo Blanco Icon (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-icon/02.webp",
        "alt": "Cuarzo Blanco Icon (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-icon/03.webp",
        "alt": "Cuarzo Blanco Icon (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "blanco-nube",
    "family": "cuarzo",
    "name": "Blanco Nube",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-nube/01.webp",
        "alt": "Cuarzo Blanco Nube (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-nube/02.webp",
        "alt": "Cuarzo Blanco Nube (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-nube/03.webp",
        "alt": "Cuarzo Blanco Nube (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "blanco-paloma-purastone",
    "family": "cuarzo",
    "name": "Blanco Paloma",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-paloma-purastone/01.webp",
        "alt": "Cuarzo Blanco Paloma (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-paloma-purastone/02.webp",
        "alt": "Cuarzo Blanco Paloma (Purastone) — vista 2"
      }
    ]
  },
  {
    "slug": "calacatta-clasico",
    "family": "cuarzo",
    "name": "Calacatta Clásico",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-clasico/01.webp",
        "alt": "Cuarzo Calacatta Clásico (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-clasico/02.webp",
        "alt": "Cuarzo Calacatta Clásico (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-clasico/03.webp",
        "alt": "Cuarzo Calacatta Clásico (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "calacatta-d-or",
    "family": "cuarzo",
    "name": "Calacatta D_or",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-d-or/01.webp",
        "alt": "Cuarzo Calacatta D_or (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-d-or/02.webp",
        "alt": "Cuarzo Calacatta D_or (Purastone) — vista 2"
      }
    ]
  },
  {
    "slug": "calacatta-gold-purastone",
    "family": "cuarzo",
    "name": "Calacatta Gold",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-gold-purastone/01.webp",
        "alt": "Cuarzo Calacatta Gold (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-gold-purastone/02.webp",
        "alt": "Cuarzo Calacatta Gold (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-gold-purastone/03.webp",
        "alt": "Cuarzo Calacatta Gold (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "calacatta-versalles",
    "family": "cuarzo",
    "name": "Calacatta Versalles",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-versalles/01.webp",
        "alt": "Cuarzo Calacatta Versalles (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-versalles/02.webp",
        "alt": "Cuarzo Calacatta Versalles (Purastone) — vista 2"
      }
    ]
  },
  {
    "slug": "cemento",
    "family": "cuarzo",
    "name": "Cemento",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/cemento/01.webp",
        "alt": "Cuarzo Cemento (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/cemento/02.webp",
        "alt": "Cuarzo Cemento (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/cemento/03.webp",
        "alt": "Cuarzo Cemento (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "concrete",
    "family": "cuarzo",
    "name": "Concrete",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/concrete/01.webp",
        "alt": "Cuarzo Concrete (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/concrete/02.webp",
        "alt": "Cuarzo Concrete (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/concrete/03.webp",
        "alt": "Cuarzo Concrete (Purastone) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/concrete/04.webp",
        "alt": "Cuarzo Concrete (Purastone) — vista 4"
      }
    ]
  },
  {
    "slug": "concrete-dark",
    "family": "cuarzo",
    "name": "Concrete Dark",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/concrete-dark/01.webp",
        "alt": "Cuarzo Concrete Dark (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/concrete-dark/02.webp",
        "alt": "Cuarzo Concrete Dark (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/concrete-dark/03.webp",
        "alt": "Cuarzo Concrete Dark (Purastone) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/concrete-dark/04.webp",
        "alt": "Cuarzo Concrete Dark (Purastone) — vista 4"
      }
    ]
  },
  {
    "slug": "concrete-sand",
    "family": "cuarzo",
    "name": "Concrete Sand",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/concrete-sand/01.webp",
        "alt": "Cuarzo Concrete Sand (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/concrete-sand/02.webp",
        "alt": "Cuarzo Concrete Sand (Purastone) — vista 2"
      }
    ]
  },
  {
    "slug": "crema-pisa",
    "family": "cuarzo",
    "name": "Crema Pisa",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/crema-pisa/01.webp",
        "alt": "Cuarzo Crema Pisa (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/crema-pisa/02.webp",
        "alt": "Cuarzo Crema Pisa (Purastone) — vista 2"
      }
    ]
  },
  {
    "slug": "estatuario-venato",
    "family": "cuarzo",
    "name": "Estatuario Venato",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/estatuario-venato/01.webp",
        "alt": "Cuarzo Estatuario Venato (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/estatuario-venato/02.webp",
        "alt": "Cuarzo Estatuario Venato (Purastone) — vista 2"
      }
    ]
  },
  {
    "slug": "greyge",
    "family": "cuarzo",
    "name": "Greyge",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/greyge/01.webp",
        "alt": "Cuarzo Greyge (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/greyge/02.webp",
        "alt": "Cuarzo Greyge (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/greyge/03.webp",
        "alt": "Cuarzo Greyge (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "gris-fosil",
    "family": "cuarzo",
    "name": "Gris Fosil",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-fosil/01.webp",
        "alt": "Cuarzo Gris Fosil (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-fosil/02.webp",
        "alt": "Cuarzo Gris Fosil (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-fosil/03.webp",
        "alt": "Cuarzo Gris Fosil (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "gris-zen",
    "family": "cuarzo",
    "name": "Gris Zen",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-zen/01.webp",
        "alt": "Cuarzo Gris Zen (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-zen/02.webp",
        "alt": "Cuarzo Gris Zen (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-zen/03.webp",
        "alt": "Cuarzo Gris Zen (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "gris-topo",
    "family": "cuarzo",
    "name": "Gris topo",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-topo/01.webp",
        "alt": "Cuarzo Gris topo (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-topo/02.webp",
        "alt": "Cuarzo Gris topo (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-topo/03.webp",
        "alt": "Cuarzo Gris topo (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "negro-betun",
    "family": "cuarzo",
    "name": "Negro Betún",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-betun/01.webp",
        "alt": "Cuarzo Negro Betún (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-betun/02.webp",
        "alt": "Cuarzo Negro Betún (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-betun/03.webp",
        "alt": "Cuarzo Negro Betún (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "negro-glitter",
    "family": "cuarzo",
    "name": "Negro Glitter",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-glitter/01.webp",
        "alt": "Cuarzo Negro Glitter (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-glitter/02.webp",
        "alt": "Cuarzo Negro Glitter (Purastone) — vista 2"
      }
    ]
  },
  {
    "slug": "nero-marquina",
    "family": "cuarzo",
    "name": "Nero Marquina",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/nero-marquina/01.webp",
        "alt": "Cuarzo Nero Marquina (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/nero-marquina/02.webp",
        "alt": "Cuarzo Nero Marquina (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/nero-marquina/03.webp",
        "alt": "Cuarzo Nero Marquina (Purastone) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/nero-marquina/04.webp",
        "alt": "Cuarzo Nero Marquina (Purastone) — vista 4"
      }
    ]
  },
  {
    "slug": "noir",
    "family": "cuarzo",
    "name": "Noir",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/noir/01.webp",
        "alt": "Cuarzo Noir (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/noir/02.webp",
        "alt": "Cuarzo Noir (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/noir/03.webp",
        "alt": "Cuarzo Noir (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "pura-statuarietto",
    "family": "cuarzo",
    "name": "Pura Statuarietto",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/pura-statuarietto/01.webp",
        "alt": "Cuarzo Pura Statuarietto (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/pura-statuarietto/02.webp",
        "alt": "Cuarzo Pura Statuarietto (Purastone) — vista 2"
      }
    ]
  },
  {
    "slug": "porfido-gris",
    "family": "cuarzo",
    "name": "Pórfido Gris",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/porfido-gris/01.webp",
        "alt": "Cuarzo Pórfido Gris (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/porfido-gris/02.webp",
        "alt": "Cuarzo Pórfido Gris (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/porfido-gris/03.webp",
        "alt": "Cuarzo Pórfido Gris (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "statuario",
    "family": "cuarzo",
    "name": "Statuario",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/statuario/01.webp",
        "alt": "Cuarzo Statuario (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/statuario/02.webp",
        "alt": "Cuarzo Statuario (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/statuario/03.webp",
        "alt": "Cuarzo Statuario (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "taj",
    "family": "cuarzo",
    "name": "Taj",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/taj/01.webp",
        "alt": "Cuarzo Taj (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/taj/02.webp",
        "alt": "Cuarzo Taj (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/taj/03.webp",
        "alt": "Cuarzo Taj (Purastone) — vista 3"
      }
    ]
  },
  {
    "slug": "terrazzo-white",
    "family": "cuarzo",
    "name": "Terrazzo White",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/terrazzo-white/01.webp",
        "alt": "Cuarzo Terrazzo White (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/terrazzo-white/02.webp",
        "alt": "Cuarzo Terrazzo White (Purastone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/terrazzo-white/03.webp",
        "alt": "Cuarzo Terrazzo White (Purastone) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/terrazzo-white/04.webp",
        "alt": "Cuarzo Terrazzo White (Purastone) — vista 4"
      }
    ]
  },
  {
    "slug": "venatino",
    "family": "cuarzo",
    "name": "Venatino",
    "brand": "Purastone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/venatino/01.webp",
        "alt": "Cuarzo Venatino (Purastone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/venatino/02.webp",
        "alt": "Cuarzo Venatino (Purastone) — vista 2"
      }
    ]
  },
  {
    "slug": "aluminio-nube",
    "family": "cuarzo",
    "name": "Aluminio Nube",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/aluminio-nube/01.webp",
        "alt": "Cuarzo Aluminio Nube (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/aluminio-nube/02.webp",
        "alt": "Cuarzo Aluminio Nube (Silestone) — vista 2"
      }
    ]
  },
  {
    "slug": "blanco-stellar-silestone",
    "family": "cuarzo",
    "name": "Blanco Stellar",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-stellar-silestone/01.webp",
        "alt": "Cuarzo Blanco Stellar (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-stellar-silestone/02.webp",
        "alt": "Cuarzo Blanco Stellar (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-stellar-silestone/03.webp",
        "alt": "Cuarzo Blanco Stellar (Silestone) — vista 3"
      }
    ]
  },
  {
    "slug": "blanco-zeus",
    "family": "cuarzo",
    "name": "Blanco Zeus",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-zeus/01.webp",
        "alt": "Cuarzo Blanco Zeus (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-zeus/02.webp",
        "alt": "Cuarzo Blanco Zeus (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/blanco-zeus/03.webp",
        "alt": "Cuarzo Blanco Zeus (Silestone) — vista 3"
      }
    ]
  },
  {
    "slug": "bohemian-flame",
    "family": "cuarzo",
    "name": "Bohemian Flame",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/bohemian-flame/01.avif",
        "alt": "Cuarzo Bohemian Flame (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/bohemian-flame/02.avif",
        "alt": "Cuarzo Bohemian Flame (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/bohemian-flame/03.avif",
        "alt": "Cuarzo Bohemian Flame (Silestone) — vista 3"
      }
    ]
  },
  {
    "slug": "brass-relish",
    "family": "cuarzo",
    "name": "Brass Relish",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/brass-relish/01.avif",
        "alt": "Cuarzo Brass Relish (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/brass-relish/02.avif",
        "alt": "Cuarzo Brass Relish (Silestone) — vista 2"
      }
    ]
  },
  {
    "slug": "calacatta-classic",
    "family": "cuarzo",
    "name": "Calacatta Classic",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-classic/01.webp",
        "alt": "Cuarzo Calacatta Classic (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-classic/02.webp",
        "alt": "Cuarzo Calacatta Classic (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-classic/03.webp",
        "alt": "Cuarzo Calacatta Classic (Silestone) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-classic/04.webp",
        "alt": "Cuarzo Calacatta Classic (Silestone) — vista 4"
      }
    ]
  },
  {
    "slug": "calacatta-gold-silestone",
    "family": "cuarzo",
    "name": "Calacatta Gold",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-gold-silestone/01.webp",
        "alt": "Cuarzo Calacatta Gold (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-gold-silestone/02.webp",
        "alt": "Cuarzo Calacatta Gold (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/calacatta-gold-silestone/03.webp",
        "alt": "Cuarzo Calacatta Gold (Silestone) — vista 3"
      }
    ]
  },
  {
    "slug": "charcoal",
    "family": "cuarzo",
    "name": "Charcoal",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/charcoal/01.webp",
        "alt": "Cuarzo Charcoal (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/charcoal/02.webp",
        "alt": "Cuarzo Charcoal (Silestone) — vista 2"
      }
    ]
  },
  {
    "slug": "concrete-pulse",
    "family": "cuarzo",
    "name": "Concrete Pulse",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/concrete-pulse/01.avif",
        "alt": "Cuarzo Concrete Pulse (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/concrete-pulse/02.avif",
        "alt": "Cuarzo Concrete Pulse (Silestone) — vista 2"
      }
    ]
  },
  {
    "slug": "ethereal-glow",
    "family": "cuarzo",
    "name": "Ethereal Glow",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/ethereal-glow/01.avif",
        "alt": "Cuarzo Ethereal Glow (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/ethereal-glow/02.avif",
        "alt": "Cuarzo Ethereal Glow (Silestone) — vista 2"
      }
    ]
  },
  {
    "slug": "gris-expo",
    "family": "cuarzo",
    "name": "Gris Expo",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-expo/01.avif",
        "alt": "Cuarzo Gris Expo (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/gris-expo/02.avif",
        "alt": "Cuarzo Gris Expo (Silestone) — vista 2"
      }
    ]
  },
  {
    "slug": "jardin-emerald",
    "family": "cuarzo",
    "name": "Jardin Emerald",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/jardin-emerald/01.avif",
        "alt": "Cuarzo Jardin Emerald (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/jardin-emerald/02.avif",
        "alt": "Cuarzo Jardin Emerald (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/jardin-emerald/03.avif",
        "alt": "Cuarzo Jardin Emerald (Silestone) — vista 3"
      }
    ]
  },
  {
    "slug": "kensho",
    "family": "cuarzo",
    "name": "Kensho",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/kensho/01.webp",
        "alt": "Cuarzo Kensho (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/kensho/02.webp",
        "alt": "Cuarzo Kensho (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/kensho/03.webp",
        "alt": "Cuarzo Kensho (Silestone) — vista 3"
      }
    ]
  },
  {
    "slug": "lime-delight",
    "family": "cuarzo",
    "name": "Lime Delight",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/lime-delight/01.avif",
        "alt": "Cuarzo Lime Delight (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/lime-delight/02.avif",
        "alt": "Cuarzo Lime Delight (Silestone) — vista 2"
      }
    ]
  },
  {
    "slug": "linen-cream",
    "family": "cuarzo",
    "name": "Linen Cream",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/linen-cream/01.avif",
        "alt": "Cuarzo Linen Cream (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/linen-cream/02.avif",
        "alt": "Cuarzo Linen Cream (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/linen-cream/03.avif",
        "alt": "Cuarzo Linen Cream (Silestone) — vista 3"
      }
    ]
  },
  {
    "slug": "lyra",
    "family": "cuarzo",
    "name": "Lyra",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/lyra/01.webp",
        "alt": "Cuarzo Lyra (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/lyra/02.webp",
        "alt": "Cuarzo Lyra (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/lyra/03.webp",
        "alt": "Cuarzo Lyra (Silestone) — vista 3"
      }
    ]
  },
  {
    "slug": "marengo",
    "family": "cuarzo",
    "name": "Marengo",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/marengo/01.avif",
        "alt": "Cuarzo Marengo (Silestone) — vista principal"
      }
    ]
  },
  {
    "slug": "marquina",
    "family": "cuarzo",
    "name": "Marquina",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/marquina/01.avif",
        "alt": "Cuarzo Marquina (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/marquina/02.avif",
        "alt": "Cuarzo Marquina (Silestone) — vista 2"
      }
    ]
  },
  {
    "slug": "miami-vena",
    "family": "cuarzo",
    "name": "Miami Vena",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/miami-vena/01.avif",
        "alt": "Cuarzo Miami Vena (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/miami-vena/02.avif",
        "alt": "Cuarzo Miami Vena (Silestone) — vista 2"
      }
    ]
  },
  {
    "slug": "miami-white",
    "family": "cuarzo",
    "name": "Miami White",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/miami-white/01.avif",
        "alt": "Cuarzo Miami White (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/miami-white/02.avif",
        "alt": "Cuarzo Miami White (Silestone) — vista 2"
      }
    ]
  },
  {
    "slug": "negro-tebas",
    "family": "cuarzo",
    "name": "Negro Tebas",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-tebas/01.avif",
        "alt": "Cuarzo Negro Tebas (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/negro-tebas/02.avif",
        "alt": "Cuarzo Negro Tebas (Silestone) — vista 2"
      }
    ]
  },
  {
    "slug": "noka",
    "family": "cuarzo",
    "name": "Noka",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/noka/01.webp",
        "alt": "Cuarzo Noka (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/noka/02.webp",
        "alt": "Cuarzo Noka (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/noka/03.webp",
        "alt": "Cuarzo Noka (Silestone) — vista 3"
      }
    ]
  },
  {
    "slug": "parisien-bleu",
    "family": "cuarzo",
    "name": "Parisien Bleu",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/parisien-bleu/01.avif",
        "alt": "Cuarzo Parisien Bleu (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/parisien-bleu/02.avif",
        "alt": "Cuarzo Parisien Bleu (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/parisien-bleu/03.avif",
        "alt": "Cuarzo Parisien Bleu (Silestone) — vista 3"
      }
    ]
  },
  {
    "slug": "pearl-jasmine",
    "family": "cuarzo",
    "name": "Pearl Jasmine",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/pearl-jasmine/01.webp",
        "alt": "Cuarzo Pearl Jasmine (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/pearl-jasmine/02.webp",
        "alt": "Cuarzo Pearl Jasmine (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/pearl-jasmine/03.webp",
        "alt": "Cuarzo Pearl Jasmine (Silestone) — vista 3"
      }
    ]
  },
  {
    "slug": "romantic-ash",
    "family": "cuarzo",
    "name": "Romantic Ash",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/romantic-ash/01.avif",
        "alt": "Cuarzo Romantic Ash (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/romantic-ash/02.avif",
        "alt": "Cuarzo Romantic Ash (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/romantic-ash/03.avif",
        "alt": "Cuarzo Romantic Ash (Silestone) — vista 3"
      }
    ]
  },
  {
    "slug": "victorian-silver",
    "family": "cuarzo",
    "name": "Victorian Silver",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/victorian-silver/01.avif",
        "alt": "Cuarzo Victorian Silver (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/victorian-silver/02.avif",
        "alt": "Cuarzo Victorian Silver (Silestone) — vista 2"
      }
    ]
  },
  {
    "slug": "white-storm",
    "family": "cuarzo",
    "name": "White Storm",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/white-storm/01.avif",
        "alt": "Cuarzo White Storm (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/white-storm/02.avif",
        "alt": "Cuarzo White Storm (Silestone) — vista 2"
      }
    ]
  },
  {
    "slug": "yukon",
    "family": "cuarzo",
    "name": "Yukon",
    "brand": "Silestone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/cuarzo/yukon/01.webp",
        "alt": "Cuarzo Yukon (Silestone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/yukon/02.webp",
        "alt": "Cuarzo Yukon (Silestone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/cuarzo/yukon/03.webp",
        "alt": "Cuarzo Yukon (Silestone) — vista 3"
      }
    ]
  },
  {
    "slug": "amsterdam-grey",
    "family": "sinterizados",
    "name": "Amsterdam Grey",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/amsterdam-grey/01.webp",
        "alt": "Sinterizados Amsterdam Grey (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "atlantis",
    "family": "sinterizados",
    "name": "Atlantis",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/atlantis/01.webp",
        "alt": "Sinterizados Atlantis (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "brazil-super-white",
    "family": "sinterizados",
    "name": "Brazil Super White",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/brazil-super-white/01.webp",
        "alt": "Sinterizados Brazil Super White (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "calacatta-paonazzo",
    "family": "sinterizados",
    "name": "Calacatta Paonazzo",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-paonazzo/01.webp",
        "alt": "Sinterizados Calacatta Paonazzo (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "invisible-grey",
    "family": "sinterizados",
    "name": "Invisible Grey",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/invisible-grey/01.webp",
        "alt": "Sinterizados Invisible Grey (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "mirage-grey",
    "family": "sinterizados",
    "name": "Mirage Grey",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/mirage-grey/01.webp",
        "alt": "Sinterizados Mirage Grey (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "negro-marquina",
    "family": "sinterizados",
    "name": "Negro Marquina",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/negro-marquina/01.webp",
        "alt": "Sinterizados Negro Marquina (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "patagonia-gold",
    "family": "sinterizados",
    "name": "Patagonia Gold",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/patagonia-gold/01.webp",
        "alt": "Sinterizados Patagonia Gold (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "pure-black",
    "family": "sinterizados",
    "name": "Pure Black",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/pure-black/01.webp",
        "alt": "Sinterizados Pure Black (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "pure-super-white",
    "family": "sinterizados",
    "name": "Pure Super White",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/pure-super-white/01.webp",
        "alt": "Sinterizados Pure Super White (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "sahara-noir",
    "family": "sinterizados",
    "name": "Sahara Noir",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/sahara-noir/01.webp",
        "alt": "Sinterizados Sahara Noir (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "salma-bone",
    "family": "sinterizados",
    "name": "Salma Bone",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/salma-bone/01.webp",
        "alt": "Sinterizados Salma Bone (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "syrac",
    "family": "sinterizados",
    "name": "Syrac",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/syrac/01.webp",
        "alt": "Sinterizados Syrac (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "taj-mahal",
    "family": "sinterizados",
    "name": "Taj Mahal",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/taj-mahal/01.webp",
        "alt": "Sinterizados Taj Mahal (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "tundra-greige",
    "family": "sinterizados",
    "name": "Tundra Greige",
    "brand": "Arklam",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/tundra-greige/01.webp",
        "alt": "Sinterizados Tundra Greige (Arklam) — vista principal"
      }
    ]
  },
  {
    "slug": "absolute-black",
    "family": "sinterizados",
    "name": "Absolute Black",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/absolute-black/01.webp",
        "alt": "Sinterizados Absolute Black (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/absolute-black/02.webp",
        "alt": "Sinterizados Absolute Black (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/absolute-black/03.webp",
        "alt": "Sinterizados Absolute Black (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "alpinus-white",
    "family": "sinterizados",
    "name": "Alpinus White",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/alpinus-white/01.webp",
        "alt": "Sinterizados Alpinus White (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/alpinus-white/02.webp",
        "alt": "Sinterizados Alpinus White (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/alpinus-white/03.webp",
        "alt": "Sinterizados Alpinus White (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "arabescato-wow",
    "family": "sinterizados",
    "name": "Arabescato Wow",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/arabescato-wow/01.webp",
        "alt": "Sinterizados Arabescato Wow (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/arabescato-wow/02.webp",
        "alt": "Sinterizados Arabescato Wow (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/arabescato-wow/03.webp",
        "alt": "Sinterizados Arabescato Wow (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "aria-25",
    "family": "sinterizados",
    "name": "Aria 25",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/aria-25/01.webp",
        "alt": "Sinterizados Aria 25 (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/aria-25/02.webp",
        "alt": "Sinterizados Aria 25 (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "aurora",
    "family": "sinterizados",
    "name": "Aurora",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/aurora/01.webp",
        "alt": "Sinterizados Aurora (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/aurora/02.webp",
        "alt": "Sinterizados Aurora (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "bianco-lasa",
    "family": "sinterizados",
    "name": "Bianco Lasa",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/bianco-lasa/01.webp",
        "alt": "Sinterizados Bianco Lasa (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/bianco-lasa/02.webp",
        "alt": "Sinterizados Bianco Lasa (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/bianco-lasa/03.webp",
        "alt": "Sinterizados Bianco Lasa (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "blanco-jade",
    "family": "sinterizados",
    "name": "Blanco Jade",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/blanco-jade/01.webp",
        "alt": "Sinterizados Blanco Jade (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/blanco-jade/02.webp",
        "alt": "Sinterizados Blanco Jade (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/blanco-jade/03.webp",
        "alt": "Sinterizados Blanco Jade (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "blanco-zen",
    "family": "sinterizados",
    "name": "Blanco Zen",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/blanco-zen/01.webp",
        "alt": "Sinterizados Blanco Zen (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/blanco-zen/02.webp",
        "alt": "Sinterizados Blanco Zen (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "brescia-imperiale",
    "family": "sinterizados",
    "name": "Brescia Imperiale",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/brescia-imperiale/01.webp",
        "alt": "Sinterizados Brescia Imperiale (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/brescia-imperiale/02.webp",
        "alt": "Sinterizados Brescia Imperiale (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/brescia-imperiale/03.webp",
        "alt": "Sinterizados Brescia Imperiale (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "bronze-armani",
    "family": "sinterizados",
    "name": "Bronze Armani",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/bronze-armani/01.webp",
        "alt": "Sinterizados Bronze Armani (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/bronze-armani/02.webp",
        "alt": "Sinterizados Bronze Armani (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/bronze-armani/03.webp",
        "alt": "Sinterizados Bronze Armani (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "calacatta-antico",
    "family": "sinterizados",
    "name": "Calacatta Antico",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-antico/01.webp",
        "alt": "Sinterizados Calacatta Antico (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-antico/02.webp",
        "alt": "Sinterizados Calacatta Antico (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "calacatta-borghini",
    "family": "sinterizados",
    "name": "Calacatta Borghini",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-borghini/01.webp",
        "alt": "Sinterizados Calacatta Borghini (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-borghini/02.webp",
        "alt": "Sinterizados Calacatta Borghini (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "calacatta-vagli",
    "family": "sinterizados",
    "name": "Calacatta Vagli",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-vagli/01.webp",
        "alt": "Sinterizados Calacatta Vagli (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-vagli/02.webp",
        "alt": "Sinterizados Calacatta Vagli (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "calacatta-viola",
    "family": "sinterizados",
    "name": "Calacatta Viola",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-viola/01.webp",
        "alt": "Sinterizados Calacatta Viola (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-viola/02.webp",
        "alt": "Sinterizados Calacatta Viola (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-viola/03.webp",
        "alt": "Sinterizados Calacatta Viola (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "camouflage",
    "family": "sinterizados",
    "name": "Camouflage",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/camouflage/01.webp",
        "alt": "Sinterizados Camouflage (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/camouflage/02.webp",
        "alt": "Sinterizados Camouflage (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/camouflage/03.webp",
        "alt": "Sinterizados Camouflage (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "camouflage-light",
    "family": "sinterizados",
    "name": "Camouflage Light",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/camouflage-light/01.webp",
        "alt": "Sinterizados Camouflage Light (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/camouflage-light/02.webp",
        "alt": "Sinterizados Camouflage Light (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "ceppo-carabelas",
    "family": "sinterizados",
    "name": "Ceppo Carabelas",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/ceppo-carabelas/01.webp",
        "alt": "Sinterizados Ceppo Carabelas (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/ceppo-carabelas/02.webp",
        "alt": "Sinterizados Ceppo Carabelas (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/ceppo-carabelas/03.webp",
        "alt": "Sinterizados Ceppo Carabelas (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "ceppo-di-gre",
    "family": "sinterizados",
    "name": "Ceppo di Gre",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/ceppo-di-gre/01.webp",
        "alt": "Sinterizados Ceppo di Gre (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/ceppo-di-gre/02.webp",
        "alt": "Sinterizados Ceppo di Gre (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/ceppo-di-gre/03.webp",
        "alt": "Sinterizados Ceppo di Gre (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "coralina",
    "family": "sinterizados",
    "name": "Coralina",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/coralina/01.webp",
        "alt": "Sinterizados Coralina (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/coralina/02.webp",
        "alt": "Sinterizados Coralina (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/coralina/03.webp",
        "alt": "Sinterizados Coralina (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "dazzle",
    "family": "sinterizados",
    "name": "Dazzle",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/dazzle/01.webp",
        "alt": "Sinterizados Dazzle (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/dazzle/02.webp",
        "alt": "Sinterizados Dazzle (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/dazzle/03.webp",
        "alt": "Sinterizados Dazzle (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "desert-black",
    "family": "sinterizados",
    "name": "Desert Black",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/desert-black/01.webp",
        "alt": "Sinterizados Desert Black (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/desert-black/02.webp",
        "alt": "Sinterizados Desert Black (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/desert-black/03.webp",
        "alt": "Sinterizados Desert Black (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "dalmata",
    "family": "sinterizados",
    "name": "Dálmata",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/dalmata/01.webp",
        "alt": "Sinterizados Dálmata (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/dalmata/02.webp",
        "alt": "Sinterizados Dálmata (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/dalmata/03.webp",
        "alt": "Sinterizados Dálmata (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "ember",
    "family": "sinterizados",
    "name": "Ember",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/ember/01.webp",
        "alt": "Sinterizados Ember (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/ember/02.webp",
        "alt": "Sinterizados Ember (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "fior-di-bosco",
    "family": "sinterizados",
    "name": "Fior di Bosco",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/fior-di-bosco/01.webp",
        "alt": "Sinterizados Fior di Bosco (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/fior-di-bosco/02.webp",
        "alt": "Sinterizados Fior di Bosco (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/fior-di-bosco/03.webp",
        "alt": "Sinterizados Fior di Bosco (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "gris-manhattan",
    "family": "sinterizados",
    "name": "Gris Manhattan",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/gris-manhattan/01.webp",
        "alt": "Sinterizados Gris Manhattan (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/gris-manhattan/02.webp",
        "alt": "Sinterizados Gris Manhattan (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/gris-manhattan/03.webp",
        "alt": "Sinterizados Gris Manhattan (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "ivory-desert",
    "family": "sinterizados",
    "name": "Ivory Desert",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/ivory-desert/01.webp",
        "alt": "Sinterizados Ivory Desert (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/ivory-desert/02.webp",
        "alt": "Sinterizados Ivory Desert (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "lava-black",
    "family": "sinterizados",
    "name": "Lava Black",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/lava-black/01.webp",
        "alt": "Sinterizados Lava Black (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/lava-black/02.webp",
        "alt": "Sinterizados Lava Black (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/lava-black/03.webp",
        "alt": "Sinterizados Lava Black (Pura Prima) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/lava-black/04.webp",
        "alt": "Sinterizados Lava Black (Pura Prima) — vista 4"
      }
    ]
  },
  {
    "slug": "limestone",
    "family": "sinterizados",
    "name": "Limestone",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/limestone/01.webp",
        "alt": "Sinterizados Limestone (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/limestone/02.webp",
        "alt": "Sinterizados Limestone (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/limestone/03.webp",
        "alt": "Sinterizados Limestone (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "lumiere",
    "family": "sinterizados",
    "name": "Lumière",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/lumiere/01.webp",
        "alt": "Sinterizados Lumière (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/lumiere/02.webp",
        "alt": "Sinterizados Lumière (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/lumiere/03.webp",
        "alt": "Sinterizados Lumière (Pura Prima) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/lumiere/04.webp",
        "alt": "Sinterizados Lumière (Pura Prima) — vista 4"
      }
    ]
  },
  {
    "slug": "marquina",
    "family": "sinterizados",
    "name": "Marquina",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/marquina/01.webp",
        "alt": "Sinterizados Marquina (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/marquina/02.webp",
        "alt": "Sinterizados Marquina (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "metro-cream",
    "family": "sinterizados",
    "name": "Metro Cream",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/metro-cream/01.webp",
        "alt": "Sinterizados Metro Cream (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/metro-cream/02.webp",
        "alt": "Sinterizados Metro Cream (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "metro-grey",
    "family": "sinterizados",
    "name": "Metro Grey",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/metro-grey/01.webp",
        "alt": "Sinterizados Metro Grey (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/metro-grey/02.webp",
        "alt": "Sinterizados Metro Grey (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/metro-grey/03.webp",
        "alt": "Sinterizados Metro Grey (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "negresco",
    "family": "sinterizados",
    "name": "Negresco",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/negresco/01.webp",
        "alt": "Sinterizados Negresco (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/negresco/02.webp",
        "alt": "Sinterizados Negresco (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "onyx-black",
    "family": "sinterizados",
    "name": "Onyx Black",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/onyx-black/01.webp",
        "alt": "Sinterizados Onyx Black (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/onyx-black/02.webp",
        "alt": "Sinterizados Onyx Black (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "onyx-white",
    "family": "sinterizados",
    "name": "Onyx White",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/onyx-white/01.webp",
        "alt": "Sinterizados Onyx White (Pura Prima) — vista principal"
      }
    ]
  },
  {
    "slug": "ora-gold",
    "family": "sinterizados",
    "name": "Ora Gold",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/ora-gold/01.webp",
        "alt": "Sinterizados Ora Gold (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/ora-gold/02.webp",
        "alt": "Sinterizados Ora Gold (Pura Prima) — vista 2"
      }
    ]
  },
  {
    "slug": "patagonia-gold-pura-prima",
    "family": "sinterizados",
    "name": "Patagonia Gold",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/patagonia-gold-pura-prima/01.webp",
        "alt": "Sinterizados Patagonia Gold (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/patagonia-gold-pura-prima/02.webp",
        "alt": "Sinterizados Patagonia Gold (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/patagonia-gold-pura-prima/03.webp",
        "alt": "Sinterizados Patagonia Gold (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "summer-calm",
    "family": "sinterizados",
    "name": "Summer Calm",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/summer-calm/01.webp",
        "alt": "Sinterizados Summer Calm (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/summer-calm/02.webp",
        "alt": "Sinterizados Summer Calm (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/summer-calm/03.webp",
        "alt": "Sinterizados Summer Calm (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "taj-mahal-pura-prima",
    "family": "sinterizados",
    "name": "Taj Mahal",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/taj-mahal-pura-prima/01.webp",
        "alt": "Sinterizados Taj Mahal (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/taj-mahal-pura-prima/02.webp",
        "alt": "Sinterizados Taj Mahal (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/taj-mahal-pura-prima/03.webp",
        "alt": "Sinterizados Taj Mahal (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "titanium-black",
    "family": "sinterizados",
    "name": "Titanium Black",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/titanium-black/01.webp",
        "alt": "Sinterizados Titanium Black (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/titanium-black/02.webp",
        "alt": "Sinterizados Titanium Black (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/titanium-black/03.webp",
        "alt": "Sinterizados Titanium Black (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "toscana-vena",
    "family": "sinterizados",
    "name": "Toscana Vena",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/toscana-vena/01.webp",
        "alt": "Sinterizados Toscana Vena (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/toscana-vena/02.webp",
        "alt": "Sinterizados Toscana Vena (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/toscana-vena/03.webp",
        "alt": "Sinterizados Toscana Vena (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "travertino-navona",
    "family": "sinterizados",
    "name": "Travertino Navona",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/travertino-navona/01.webp",
        "alt": "Sinterizados Travertino Navona (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/travertino-navona/02.webp",
        "alt": "Sinterizados Travertino Navona (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/travertino-navona/03.webp",
        "alt": "Sinterizados Travertino Navona (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "travertino-silver",
    "family": "sinterizados",
    "name": "Travertino Silver",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/travertino-silver/01.webp",
        "alt": "Sinterizados Travertino Silver (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/travertino-silver/02.webp",
        "alt": "Sinterizados Travertino Silver (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/travertino-silver/03.webp",
        "alt": "Sinterizados Travertino Silver (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "tundra-dark",
    "family": "sinterizados",
    "name": "Tundra Dark",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/tundra-dark/01.webp",
        "alt": "Sinterizados Tundra Dark (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/tundra-dark/02.webp",
        "alt": "Sinterizados Tundra Dark (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/tundra-dark/03.webp",
        "alt": "Sinterizados Tundra Dark (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "vena-oro",
    "family": "sinterizados",
    "name": "Vena Oro",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/vena-oro/01.webp",
        "alt": "Sinterizados Vena Oro (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/vena-oro/02.webp",
        "alt": "Sinterizados Vena Oro (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/vena-oro/03.webp",
        "alt": "Sinterizados Vena Oro (Pura Prima) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/vena-oro/04.webp",
        "alt": "Sinterizados Vena Oro (Pura Prima) — vista 4"
      }
    ]
  },
  {
    "slug": "verde-selva",
    "family": "sinterizados",
    "name": "Verde Selva",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/verde-selva/01.webp",
        "alt": "Sinterizados Verde Selva (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/verde-selva/02.webp",
        "alt": "Sinterizados Verde Selva (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/verde-selva/03.webp",
        "alt": "Sinterizados Verde Selva (Pura Prima) — vista 3"
      }
    ]
  },
  {
    "slug": "macchia-vecchia",
    "family": "sinterizados",
    "name": "Macchia vecchia",
    "brand": "Pura Prima",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/macchia-vecchia/01.webp",
        "alt": "Sinterizados Macchia vecchia (Pura Prima) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/macchia-vecchia/02.webp",
        "alt": "Sinterizados Macchia vecchia (Pura Prima) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/macchia-vecchia/03.webp",
        "alt": "Sinterizados Macchia vecchia (Pura Prima) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/macchia-vecchia/04.webp",
        "alt": "Sinterizados Macchia vecchia (Pura Prima) — vista 4"
      }
    ]
  },
  {
    "slug": "armani-grey",
    "family": "sinterizados",
    "name": "Armani Grey",
    "brand": "Vertek",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/armani-grey/01.webp",
        "alt": "Sinterizados Armani Grey (Vertek) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/armani-grey/02.webp",
        "alt": "Sinterizados Armani Grey (Vertek) — vista 2"
      }
    ]
  },
  {
    "slug": "calacatta-luxury",
    "family": "sinterizados",
    "name": "Calacatta Luxury",
    "brand": "Vertek",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-luxury/01.webp",
        "alt": "Sinterizados Calacatta Luxury (Vertek) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-luxury/02.webp",
        "alt": "Sinterizados Calacatta Luxury (Vertek) — vista 2"
      }
    ]
  },
  {
    "slug": "greece-white",
    "family": "sinterizados",
    "name": "Greece White",
    "brand": "Vertek",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/greece-white/01.webp",
        "alt": "Sinterizados Greece White (Vertek) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/greece-white/02.webp",
        "alt": "Sinterizados Greece White (Vertek) — vista 2"
      }
    ]
  },
  {
    "slug": "negro-marquina-vertek",
    "family": "sinterizados",
    "name": "Negro Marquina",
    "brand": "Vertek",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/negro-marquina-vertek/01.webp",
        "alt": "Sinterizados Negro Marquina (Vertek) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/negro-marquina-vertek/02.webp",
        "alt": "Sinterizados Negro Marquina (Vertek) — vista 2"
      }
    ]
  },
  {
    "slug": "negro-puro",
    "family": "sinterizados",
    "name": "Negro Puro",
    "brand": "Vertek",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/negro-puro/01.webp",
        "alt": "Sinterizados Negro Puro (Vertek) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/negro-puro/02.webp",
        "alt": "Sinterizados Negro Puro (Vertek) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/negro-puro/03.webp",
        "alt": "Sinterizados Negro Puro (Vertek) — vista 3"
      }
    ]
  },
  {
    "slug": "pulpis",
    "family": "sinterizados",
    "name": "Pulpis",
    "brand": "Vertek",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/pulpis/01.webp",
        "alt": "Sinterizados Pulpis (Vertek) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/pulpis/02.webp",
        "alt": "Sinterizados Pulpis (Vertek) — vista 2"
      }
    ]
  },
  {
    "slug": "taj-mahal-vertek",
    "family": "sinterizados",
    "name": "Taj Mahal",
    "brand": "Vertek",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/taj-mahal-vertek/01.webp",
        "alt": "Sinterizados Taj Mahal (Vertek) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/taj-mahal-vertek/02.webp",
        "alt": "Sinterizados Taj Mahal (Vertek) — vista 2"
      }
    ]
  },
  {
    "slug": "terrazzo-ceppo",
    "family": "sinterizados",
    "name": "Terrazzo Ceppo",
    "brand": "Vertek",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/terrazzo-ceppo/01.webp",
        "alt": "Sinterizados Terrazzo Ceppo (Vertek) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/terrazzo-ceppo/02.webp",
        "alt": "Sinterizados Terrazzo Ceppo (Vertek) — vista 2"
      }
    ]
  },
  {
    "slug": "travertino-navona-vertek",
    "family": "sinterizados",
    "name": "Travertino Navona",
    "brand": "Vertek",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/travertino-navona-vertek/01.webp",
        "alt": "Sinterizados Travertino Navona (Vertek) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/travertino-navona-vertek/02.webp",
        "alt": "Sinterizados Travertino Navona (Vertek) — vista 2"
      }
    ]
  },
  {
    "slug": "tundra-gray",
    "family": "sinterizados",
    "name": "Tundra Gray",
    "brand": "Vertek",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/tundra-gray/01.webp",
        "alt": "Sinterizados Tundra Gray (Vertek) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/tundra-gray/02.webp",
        "alt": "Sinterizados Tundra Gray (Vertek) — vista 2"
      }
    ]
  },
  {
    "slug": "aged-clay",
    "family": "sinterizados",
    "name": "Aged Clay",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/aged-clay/01.webp",
        "alt": "Sinterizados Aged Clay (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/aged-clay/02.webp",
        "alt": "Sinterizados Aged Clay (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/aged-clay/03.webp",
        "alt": "Sinterizados Aged Clay (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "aged-dark",
    "family": "sinterizados",
    "name": "Aged Dark",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/aged-dark/01.webp",
        "alt": "Sinterizados Aged Dark (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/aged-dark/02.webp",
        "alt": "Sinterizados Aged Dark (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/aged-dark/03.webp",
        "alt": "Sinterizados Aged Dark (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "amazonite",
    "family": "sinterizados",
    "name": "Amazonite",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/amazonite/01.webp",
        "alt": "Sinterizados Amazonite (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/amazonite/02.webp",
        "alt": "Sinterizados Amazonite (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/amazonite/03.webp",
        "alt": "Sinterizados Amazonite (Xstone) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/amazonite/04.webp",
        "alt": "Sinterizados Amazonite (Xstone) — vista 4"
      }
    ]
  },
  {
    "slug": "aria-white",
    "family": "sinterizados",
    "name": "Aria White",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/aria-white/01.webp",
        "alt": "Sinterizados Aria White (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/aria-white/02.webp",
        "alt": "Sinterizados Aria White (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/aria-white/03.webp",
        "alt": "Sinterizados Aria White (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "ars-beige",
    "family": "sinterizados",
    "name": "Ars Beige",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/ars-beige/01.webp",
        "alt": "Sinterizados Ars Beige (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/ars-beige/02.webp",
        "alt": "Sinterizados Ars Beige (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/ars-beige/03.webp",
        "alt": "Sinterizados Ars Beige (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "artic-patagonia",
    "family": "sinterizados",
    "name": "Artic Patagonia",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/artic-patagonia/01.webp",
        "alt": "Sinterizados Artic Patagonia (Xstone) — vista principal"
      }
    ]
  },
  {
    "slug": "astana-grey",
    "family": "sinterizados",
    "name": "Astana Grey",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/astana-grey/01.webp",
        "alt": "Sinterizados Astana Grey (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/astana-grey/02.webp",
        "alt": "Sinterizados Astana Grey (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/astana-grey/03.webp",
        "alt": "Sinterizados Astana Grey (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "basalt-black",
    "family": "sinterizados",
    "name": "Basalt Black",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/basalt-black/01.webp",
        "alt": "Sinterizados Basalt Black (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/basalt-black/02.webp",
        "alt": "Sinterizados Basalt Black (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/basalt-black/03.webp",
        "alt": "Sinterizados Basalt Black (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "bianco-statuario",
    "family": "sinterizados",
    "name": "Bianco Statuario",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/bianco-statuario/01.webp",
        "alt": "Sinterizados Bianco Statuario (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/bianco-statuario/02.webp",
        "alt": "Sinterizados Bianco Statuario (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/bianco-statuario/03.webp",
        "alt": "Sinterizados Bianco Statuario (Xstone) — vista 3"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/bianco-statuario/04.webp",
        "alt": "Sinterizados Bianco Statuario (Xstone) — vista 4"
      }
    ]
  },
  {
    "slug": "bottega-acero",
    "family": "sinterizados",
    "name": "Bottega Acero",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/bottega-acero/01.webp",
        "alt": "Sinterizados Bottega Acero (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/bottega-acero/02.webp",
        "alt": "Sinterizados Bottega Acero (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/bottega-acero/03.webp",
        "alt": "Sinterizados Bottega Acero (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "bottega-antracite",
    "family": "sinterizados",
    "name": "Bottega Antracite",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/bottega-antracite/01.webp",
        "alt": "Sinterizados Bottega Antracite (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/bottega-antracite/02.webp",
        "alt": "Sinterizados Bottega Antracite (Xstone) — vista 2"
      }
    ]
  },
  {
    "slug": "calacatta-antico-xstone",
    "family": "sinterizados",
    "name": "Calacatta Antico",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-antico-xstone/01.webp",
        "alt": "Sinterizados Calacatta Antico (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-antico-xstone/02.webp",
        "alt": "Sinterizados Calacatta Antico (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-antico-xstone/03.webp",
        "alt": "Sinterizados Calacatta Antico (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "calacatta-gold",
    "family": "sinterizados",
    "name": "Calacatta Gold",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-gold/01.webp",
        "alt": "Sinterizados Calacatta Gold (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-gold/02.webp",
        "alt": "Sinterizados Calacatta Gold (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-gold/03.webp",
        "alt": "Sinterizados Calacatta Gold (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "calacatta-green",
    "family": "sinterizados",
    "name": "Calacatta Green​",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-green/01.webp",
        "alt": "Sinterizados Calacatta Green​ (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/calacatta-green/02.webp",
        "alt": "Sinterizados Calacatta Green​ (Xstone) — vista 2"
      }
    ]
  },
  {
    "slug": "carrara",
    "family": "sinterizados",
    "name": "Carrara",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/carrara/01.webp",
        "alt": "Sinterizados Carrara (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/carrara/02.webp",
        "alt": "Sinterizados Carrara (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/carrara/03.webp",
        "alt": "Sinterizados Carrara (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "ewood-camel",
    "family": "sinterizados",
    "name": "Ewood Camel",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/ewood-camel/01.webp",
        "alt": "Sinterizados Ewood Camel (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/ewood-camel/02.webp",
        "alt": "Sinterizados Ewood Camel (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/ewood-camel/03.webp",
        "alt": "Sinterizados Ewood Camel (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "glem-white",
    "family": "sinterizados",
    "name": "Glem White",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/glem-white/01.webp",
        "alt": "Sinterizados Glem White (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/glem-white/02.webp",
        "alt": "Sinterizados Glem White (Xstone) — vista 2"
      }
    ]
  },
  {
    "slug": "grigio-orobico",
    "family": "sinterizados",
    "name": "Grigio Orobico",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/grigio-orobico/01.webp",
        "alt": "Sinterizados Grigio Orobico (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/grigio-orobico/02.webp",
        "alt": "Sinterizados Grigio Orobico (Xstone) — vista 2"
      }
    ]
  },
  {
    "slug": "invisible-white",
    "family": "sinterizados",
    "name": "Invisible White",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/invisible-white/01.webp",
        "alt": "Sinterizados Invisible White (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/invisible-white/02.webp",
        "alt": "Sinterizados Invisible White (Xstone) — vista 2"
      }
    ]
  },
  {
    "slug": "kala-white",
    "family": "sinterizados",
    "name": "Kala White",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/kala-white/01.webp",
        "alt": "Sinterizados Kala White (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/kala-white/02.webp",
        "alt": "Sinterizados Kala White (Xstone) — vista 2"
      }
    ]
  },
  {
    "slug": "liem-dark",
    "family": "sinterizados",
    "name": "Liem Dark",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/liem-dark/01.webp",
        "alt": "Sinterizados Liem Dark (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/liem-dark/02.webp",
        "alt": "Sinterizados Liem Dark (Xstone) — vista 2"
      }
    ]
  },
  {
    "slug": "liem-grey",
    "family": "sinterizados",
    "name": "Liem Grey",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/liem-grey/01.webp",
        "alt": "Sinterizados Liem Grey (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/liem-grey/02.webp",
        "alt": "Sinterizados Liem Grey (Xstone) — vista 2"
      }
    ]
  },
  {
    "slug": "moon-white",
    "family": "sinterizados",
    "name": "Moon White",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/moon-white/01.webp",
        "alt": "Sinterizados Moon White (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/moon-white/02.webp",
        "alt": "Sinterizados Moon White (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/moon-white/03.webp",
        "alt": "Sinterizados Moon White (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "negro-marquina-xstone",
    "family": "sinterizados",
    "name": "Negro Marquina",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/negro-marquina-xstone/01.webp",
        "alt": "Sinterizados Negro Marquina (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/negro-marquina-xstone/02.webp",
        "alt": "Sinterizados Negro Marquina (Xstone) — vista 2"
      }
    ]
  },
  {
    "slug": "orobico-dark",
    "family": "sinterizados",
    "name": "Orobico Dark",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/orobico-dark/01.webp",
        "alt": "Sinterizados Orobico Dark (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/orobico-dark/02.webp",
        "alt": "Sinterizados Orobico Dark (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/orobico-dark/03.webp",
        "alt": "Sinterizados Orobico Dark (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "paonazzo-biondo",
    "family": "sinterizados",
    "name": "Paonazzo Biondo",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/paonazzo-biondo/01.webp",
        "alt": "Sinterizados Paonazzo Biondo (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/paonazzo-biondo/02.webp",
        "alt": "Sinterizados Paonazzo Biondo (Xstone) — vista 2"
      }
    ]
  },
  {
    "slug": "port-laurent",
    "family": "sinterizados",
    "name": "Port Laurent",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/port-laurent/01.webp",
        "alt": "Sinterizados Port Laurent (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/port-laurent/02.webp",
        "alt": "Sinterizados Port Laurent (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/port-laurent/03.webp",
        "alt": "Sinterizados Port Laurent (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "solo-black",
    "family": "sinterizados",
    "name": "Solo Black",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/solo-black/01.webp",
        "alt": "Sinterizados Solo Black (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/solo-black/02.webp",
        "alt": "Sinterizados Solo Black (Xstone) — vista 2"
      }
    ]
  },
  {
    "slug": "tadel-sand",
    "family": "sinterizados",
    "name": "Tadel Sand",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/tadel-sand/01.webp",
        "alt": "Sinterizados Tadel Sand (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/tadel-sand/02.webp",
        "alt": "Sinterizados Tadel Sand (Xstone) — vista 2"
      }
    ]
  },
  {
    "slug": "taj-mahal-xstone",
    "family": "sinterizados",
    "name": "Taj Mahal",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/taj-mahal-xstone/01.webp",
        "alt": "Sinterizados Taj Mahal (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/taj-mahal-xstone/02.webp",
        "alt": "Sinterizados Taj Mahal (Xstone) — vista 2"
      }
    ]
  },
  {
    "slug": "tura",
    "family": "sinterizados",
    "name": "Tura",
    "brand": "Xstone",
    "images": [
      {
        "src": "/assets/materiales/catalogo/sinterizados/tura/01.webp",
        "alt": "Sinterizados Tura (Xstone) — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/tura/02.webp",
        "alt": "Sinterizados Tura (Xstone) — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/sinterizados/tura/03.webp",
        "alt": "Sinterizados Tura (Xstone) — vista 3"
      }
    ]
  },
  {
    "slug": "arabescatto",
    "family": "marmol",
    "name": "Arabescatto",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/arabescatto/01.webp",
        "alt": "Mármol Arabescatto — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/arabescatto/02.webp",
        "alt": "Mármol Arabescatto — vista 2"
      }
    ]
  },
  {
    "slug": "blanco-turco",
    "family": "marmol",
    "name": "Blanco Turco",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/blanco-turco/01.webp",
        "alt": "Mármol Blanco Turco — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/blanco-turco/02.webp",
        "alt": "Mármol Blanco Turco — vista 2"
      }
    ]
  },
  {
    "slug": "botticino",
    "family": "marmol",
    "name": "Botticino",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/botticino/01.webp",
        "alt": "Mármol Botticino — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/botticino/02.webp",
        "alt": "Mármol Botticino — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/botticino/03.webp",
        "alt": "Mármol Botticino — vista 3"
      }
    ]
  },
  {
    "slug": "calacatta",
    "family": "marmol",
    "name": "Calacatta",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/calacatta/01.webp",
        "alt": "Mármol Calacatta — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/calacatta/02.webp",
        "alt": "Mármol Calacatta — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/calacatta/03.webp",
        "alt": "Mármol Calacatta — vista 3"
      }
    ]
  },
  {
    "slug": "calacatta-vagli-oro",
    "family": "marmol",
    "name": "Calacatta Vagli Oro",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/calacatta-vagli-oro/01.webp",
        "alt": "Mármol Calacatta Vagli Oro — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/calacatta-vagli-oro/02.webp",
        "alt": "Mármol Calacatta Vagli Oro — vista 2"
      }
    ]
  },
  {
    "slug": "carrara",
    "family": "marmol",
    "name": "Carrara",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/carrara/01.webp",
        "alt": "Mármol Carrara — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/carrara/02.webp",
        "alt": "Mármol Carrara — vista 2"
      }
    ]
  },
  {
    "slug": "crema-marfil",
    "family": "marmol",
    "name": "Crema Marfil",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/crema-marfil/01.webp",
        "alt": "Mármol Crema Marfil — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/crema-marfil/02.webp",
        "alt": "Mármol Crema Marfil — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/crema-marfil/03.webp",
        "alt": "Mármol Crema Marfil — vista 3"
      }
    ]
  },
  {
    "slug": "crema-perlado",
    "family": "marmol",
    "name": "Crema Perlado",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/crema-perlado/01.webp",
        "alt": "Mármol Crema Perlado — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/crema-perlado/02.webp",
        "alt": "Mármol Crema Perlado — vista 2"
      }
    ]
  },
  {
    "slug": "desert-brown",
    "family": "marmol",
    "name": "Desert Brown",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/desert-brown/01.webp",
        "alt": "Mármol Desert Brown — vista principal"
      }
    ]
  },
  {
    "slug": "galala",
    "family": "marmol",
    "name": "Galala",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/galala/01.webp",
        "alt": "Mármol Galala — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/galala/02.webp",
        "alt": "Mármol Galala — vista 2"
      }
    ]
  },
  {
    "slug": "goflan-silver",
    "family": "marmol",
    "name": "Goflan Silver",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/goflan-silver/01.webp",
        "alt": "Mármol Goflan Silver — vista principal"
      }
    ]
  },
  {
    "slug": "marron-bosque",
    "family": "marmol",
    "name": "Marrón Bosque",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/marron-bosque/01.webp",
        "alt": "Mármol Marrón Bosque — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/marron-bosque/02.webp",
        "alt": "Mármol Marrón Bosque — vista 2"
      }
    ]
  },
  {
    "slug": "marron-emperador",
    "family": "marmol",
    "name": "Marrón Emperador",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/marron-emperador/01.webp",
        "alt": "Mármol Marrón Emperador — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/marron-emperador/02.webp",
        "alt": "Mármol Marrón Emperador — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/marron-emperador/03.webp",
        "alt": "Mármol Marrón Emperador — vista 3"
      }
    ]
  },
  {
    "slug": "michelangelo",
    "family": "marmol",
    "name": "Michelangelo",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/michelangelo/01.webp",
        "alt": "Mármol Michelangelo — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/michelangelo/02.webp",
        "alt": "Mármol Michelangelo — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/michelangelo/03.webp",
        "alt": "Mármol Michelangelo — vista 3"
      }
    ]
  },
  {
    "slug": "moon-beige",
    "family": "marmol",
    "name": "Moon Beige",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/moon-beige/01.webp",
        "alt": "Mármol Moon Beige — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/moon-beige/02.webp",
        "alt": "Mármol Moon Beige — vista 2"
      }
    ]
  },
  {
    "slug": "negro-marquina",
    "family": "marmol",
    "name": "Negro Marquina",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/negro-marquina/01.webp",
        "alt": "Mármol Negro Marquina — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/negro-marquina/02.webp",
        "alt": "Mármol Negro Marquina — vista 2"
      }
    ]
  },
  {
    "slug": "piedra-jura-beige",
    "family": "marmol",
    "name": "Piedra Jura Beige",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/piedra-jura-beige/01.webp",
        "alt": "Mármol Piedra Jura Beige — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/piedra-jura-beige/02.webp",
        "alt": "Mármol Piedra Jura Beige — vista 2"
      }
    ]
  },
  {
    "slug": "piedra-jura-grey",
    "family": "marmol",
    "name": "Piedra Jura Grey",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/piedra-jura-grey/01.webp",
        "alt": "Mármol Piedra Jura Grey — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/piedra-jura-grey/02.webp",
        "alt": "Mármol Piedra Jura Grey — vista 2"
      }
    ]
  },
  {
    "slug": "portoro",
    "family": "marmol",
    "name": "Portoro",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/portoro/01.webp",
        "alt": "Mármol Portoro — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/portoro/02.webp",
        "alt": "Mármol Portoro — vista 2"
      }
    ]
  },
  {
    "slug": "rojo-alicante",
    "family": "marmol",
    "name": "Rojo Alicante",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/rojo-alicante/01.webp",
        "alt": "Mármol Rojo Alicante — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/rojo-alicante/02.webp",
        "alt": "Mármol Rojo Alicante — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/rojo-alicante/03.webp",
        "alt": "Mármol Rojo Alicante — vista 3"
      }
    ]
  },
  {
    "slug": "rojo-verona",
    "family": "marmol",
    "name": "Rojo Verona",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/rojo-verona/01.webp",
        "alt": "Mármol Rojo Verona — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/rojo-verona/02.webp",
        "alt": "Mármol Rojo Verona — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/rojo-verona/03.webp",
        "alt": "Mármol Rojo Verona — vista 3"
      }
    ]
  },
  {
    "slug": "rosa-perlino",
    "family": "marmol",
    "name": "Rosa Perlino",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/rosa-perlino/01.webp",
        "alt": "Mármol Rosa Perlino — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/rosa-perlino/02.webp",
        "alt": "Mármol Rosa Perlino — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/rosa-perlino/03.webp",
        "alt": "Mármol Rosa Perlino — vista 3"
      }
    ]
  },
  {
    "slug": "rosso-levanto",
    "family": "marmol",
    "name": "Rosso Levanto",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/rosso-levanto/01.webp",
        "alt": "Mármol Rosso Levanto — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/rosso-levanto/02.webp",
        "alt": "Mármol Rosso Levanto — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/rosso-levanto/03.webp",
        "alt": "Mármol Rosso Levanto — vista 3"
      }
    ]
  },
  {
    "slug": "travertino-al-agua",
    "family": "marmol",
    "name": "Travertino Al Agua",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/travertino-al-agua/01.webp",
        "alt": "Mármol Travertino Al Agua — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/travertino-al-agua/02.webp",
        "alt": "Mármol Travertino Al Agua — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/travertino-al-agua/03.webp",
        "alt": "Mármol Travertino Al Agua — vista 3"
      }
    ]
  },
  {
    "slug": "travertino-veta",
    "family": "marmol",
    "name": "Travertino Veta",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/travertino-veta/01.webp",
        "alt": "Mármol Travertino Veta — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/travertino-veta/02.webp",
        "alt": "Mármol Travertino Veta — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/travertino-veta/03.webp",
        "alt": "Mármol Travertino Veta — vista 3"
      }
    ]
  },
  {
    "slug": "travertino-veta-rustico",
    "family": "marmol",
    "name": "Travertino Veta Rústico",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/travertino-veta-rustico/01.webp",
        "alt": "Mármol Travertino Veta Rústico — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/travertino-veta-rustico/02.webp",
        "alt": "Mármol Travertino Veta Rústico — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/travertino-veta-rustico/03.webp",
        "alt": "Mármol Travertino Veta Rústico — vista 3"
      }
    ]
  },
  {
    "slug": "tundra-grey-claro",
    "family": "marmol",
    "name": "Tundra Grey Claro",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/tundra-grey-claro/01.webp",
        "alt": "Mármol Tundra Grey Claro — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/tundra-grey-claro/02.webp",
        "alt": "Mármol Tundra Grey Claro — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/tundra-grey-claro/03.webp",
        "alt": "Mármol Tundra Grey Claro — vista 3"
      }
    ]
  },
  {
    "slug": "tundra-grey",
    "family": "marmol",
    "name": "Tundra Grey",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/tundra-grey/01.webp",
        "alt": "Mármol Tundra Grey — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/tundra-grey/02.webp",
        "alt": "Mármol Tundra Grey — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/tundra-grey/03.webp",
        "alt": "Mármol Tundra Grey — vista 3"
      }
    ]
  },
  {
    "slug": "venato-satuario",
    "family": "marmol",
    "name": "Venato Satuario",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/venato-satuario/01.webp",
        "alt": "Mármol Venato Satuario — vista principal"
      }
    ]
  },
  {
    "slug": "verde-bosque",
    "family": "marmol",
    "name": "Verde Bosque",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/verde-bosque/01.webp",
        "alt": "Mármol Verde Bosque — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/verde-bosque/02.webp",
        "alt": "Mármol Verde Bosque — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/verde-bosque/03.webp",
        "alt": "Mármol Verde Bosque — vista 3"
      }
    ]
  },
  {
    "slug": "verde-remigiatto",
    "family": "marmol",
    "name": "Verde Remigiatto",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/verde-remigiatto/01.webp",
        "alt": "Mármol Verde Remigiatto — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/verde-remigiatto/02.webp",
        "alt": "Mármol Verde Remigiatto — vista 2"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/verde-remigiatto/03.webp",
        "alt": "Mármol Verde Remigiatto — vista 3"
      }
    ]
  },
  {
    "slug": "verde-guatemala",
    "family": "marmol",
    "name": "Verde guatemala",
    "images": [
      {
        "src": "/assets/materiales/catalogo/marmol/verde-guatemala/01.webp",
        "alt": "Mármol Verde guatemala — vista principal"
      },
      {
        "src": "/assets/materiales/catalogo/marmol/verde-guatemala/02.webp",
        "alt": "Mármol Verde guatemala — vista 2"
      }
    ]
  }
];

export function getFamilyMeta(slug: MaterialFamilySlug): MaterialFamilyMeta {
  return MATERIAL_FAMILIES_META[slug];
}

export function getModelsByFamily(family: MaterialFamilySlug): MaterialModel[] {
  return MATERIAL_MODELS.filter((m) => m.family === family);
}

export function getAvailableBrandsForFamily(family: MaterialFamilySlug): string[] {
  const meta = MATERIAL_FAMILIES_META[family];
  if (!meta.hasBrandFilter) return [];

  const models = getModelsByFamily(family);
  const present = new Set(models.map((m) => m.brand).filter((b): b is string => Boolean(b)));
  const ordered = (meta.brandOrder || []).filter((b) => present.has(b));
  const extras = Array.from(present).filter((b) => !ordered.includes(b)).sort();
  return [...ordered, ...extras];
}

export function getModelBySlug(
  family: MaterialFamilySlug,
  slug: string
): MaterialModel | undefined {
  return MATERIAL_MODELS.find((m) => m.family === family && m.slug === slug);
}

export function getModelHref(model: MaterialModel): string {
  return `/materiales/${model.family}/${model.slug}`;
}
