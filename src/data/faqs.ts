/**
 * ==========================================================================
 * DATOS DE PREGUNTAS FRECUENTES (FAQ) — DODERA HERMANOS MARMOLERÍA
 * Preguntas y respuestas definitivas confirmadas por el cliente.
 * ==========================================================================
 */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_IS_PLACEHOLDER = false;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'ubicacion',
    question: '¿Dónde están ubicados?',
    answer:
      'Nuestro taller está ubicado en Zona Norte (Buenos Aires) y realizamos trabajos en toda CABA y Provincia de Buenos Aires.'
  },
  {
    id: 'medios-de-pago',
    question: '¿Qué medios de pago aceptan?',
    answer: 'Aceptamos efectivo, transferencia bancaria y tarjetas.'
  },
  {
    id: 'materiales',
    question: '¿Qué tipo de materiales trabajan?',
    answer:
      'Trabajamos mármoles naturales, granitos, cuarzo (Purastone, Silestone y Guidoni) y superficies sinterizadas de alta gama (Pura Prima, Xstone, Arklam y Vertek), además de piletas Johnson y Neue y mesas de arrime en hierro y piedra.'
  },
  {
    id: 'trabajos-a-medida',
    question: '¿Hacen trabajos a medida?',
    answer:
      'Sí, realizamos todos nuestros trabajos a medida según las dimensiones y terminaciones de cada proyecto: mesadas, islas, revestimientos, escaleras y bachas integradas.'
  },
  {
    id: 'medicion-envios-colocacion',
    question: '¿Hacen medición, envíos y colocación en obra?',
    answer:
      'Sí, realizamos mediciones en obra, envíos y colocación en CABA y Provincia de Buenos Aires (PBA).'
  },
  {
    id: 'plazos-de-entrega',
    question: '¿Cuál es el plazo estimado de entrega?',
    answer: 'El plazo estimado de fabricación y entrega es de 7 a 10 días hábiles.'
  },
  {
    id: 'arquitectos-estudios',
    question: '¿Trabajan con arquitectos, estudios o constructoras?',
    answer:
      'Sí, trabajamos junto a arquitectos, interioristas y estudios, ofreciendo acompañamiento técnico desde el cómputo de planos hasta la instalación en obra.'
  },
  {
    id: 'requisitos-presupuesto',
    question: '¿Qué necesito enviar para pedir un presupuesto?',
    answer:
      'Para cotizar tu proyecto solo necesitás enviarnos las medidas aproximadas y/o plano, junto con el material y color que estás buscando. Las cotizaciones son sin cargo.'
  },
  {
    id: 'como-consultar',
    question: '¿Dónde puedo realizar mi consulta o solicitar un presupuesto?',
    answer:
      'Podés escribirnos directamente por WhatsApp al +54 11 2824-2848 o desde la sección de Contacto de la web, y te asesoramos de forma personalizada.'
  }
];
