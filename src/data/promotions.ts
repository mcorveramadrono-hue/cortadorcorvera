// Sistema central de promociones de productos.
// Cualquier sitio que muestre un producto puede leer aquí su promoción activa.

export type PromotionType = "free-shipping" | "free-knife" | "coupon-10" | "destacado";

export interface Promotion {
  productId: string;
  type: PromotionType;
  badge: string;        // texto del badge corto
  title: string;        // título largo en página de ofertas
  description: string;  // descripción para tarjeta
  featured?: boolean;   // se muestra en el home (las demás solo en /ofertas)
  cta?: string;
}

export const PROMOTIONS: Promotion[] = [
  {
    // Destacado: aparece en ofertas pero no cambia precio ni envío.
    productId: "sobres-jamon-cebo-iberico",
    type: "destacado",
    badge: "CORTADO A CUCHILLO",
    title: "Sobres de Jamón de Cebo 50% Ibérico cortado a cuchillo",
    description:
      "Sobres de 90 g cortados a cuchillo y envasados al vacío, listos para servir. Desde 3 sobres por pedido.",
    featured: true,
  },
  {
    productId: "am-jamon-cebo-campo-50",
    type: "free-shipping",
    badge: "ENVÍO GRATUITO",
    title: "Envío gratuito · Jamón Ibérico Cebo de Campo 50% Ángel Martín e Hijos",
    description:
      "Cerdos criados al aire libre en la dehesa, alimentados con piensos naturales y pastos. Envío gratis incluido.",
    featured: true,
  },
  {
    productId: "jamon-reserva-familiar",
    type: "free-shipping",
    badge: "ENVÍO GRATUITO",
    title: "Envío gratuito · Jamón César Nieto Reserva Familiar <7kg",
    description:
      "Tradición y sabor de Guijuelo con envío gratis a toda la península al añadirlo a tu cesta.",
    featured: true,
  },
  {
    productId: "epicum-jamon-cebo-iberico",
    type: "free-shipping",
    badge: "ENVÍO GRATUITO",
    title: "Envío gratuito · Jamón Cebo 50% Ibérico Epicum",
    description: "Cebo ibérico Epicum con más de 28 meses de curación y envío gratuito incluido.",
    featured: true,
  },
  {
    productId: "lajoya-jamon-bellota-100",
    type: "free-knife",
    badge: "CORTE A CUCHILLO GRATIS",
    title: "Corte a cuchillo gratis con el Jamón Bellota 100% Ibérico Jabugo La Joya",
    description:
      "Servicio de corte a cuchillo profesional incluido sin coste adicional al añadirlo al carrito.",
  },
  {
    productId: "lajoya-jamon-bellota-50",
    type: "free-knife",
    badge: "CORTE A CUCHILLO GRATIS",
    title: "Corte a cuchillo gratis con el Jamón Bellota 50% Ibérico Jabugo La Joya",
    description:
      "Servicio de corte a cuchillo profesional incluido sin coste adicional al añadirlo al carrito.",
  },
  {
    productId: "finura-jamon-cebo-iberico",
    type: "free-shipping",
    badge: "ENVÍO GRATUITO",
    title: "Envío gratuito · Jamón Cebo 50% Ibérico Finura",
    description: "Cebo ibérico Finura de ganadería propia con envío gratuito incluido.",
  },
  {
    productId: "lajoya-jamon-cebo-50",
    type: "coupon-10",
    badge: "10€ DE REGALO",
    title: "10€ de regalo con tu Jamón Cebo 50% Ibérico La Joya",
    description:
      "Llévate este jamón y recibirás por email un código único de 10€ de descuento aplicable a tu siguiente compra superior a 150€.",
  },
];

export function getPromotion(productId: string): Promotion | undefined {
  return PROMOTIONS.find((p) => p.productId === productId);
}

export const FEATURED_PROMOTIONS = PROMOTIONS.filter((p) => p.featured);
