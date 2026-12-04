import jamonBellota100 from "@/assets/products/jamon-bellota-100.jpg";
import jamonBellota100DopCN from "@/assets/products/jamon-bellota-100-dop-cn.jpg";
import jamonBellota100DopCN2 from "@/assets/products/jamon-bellota-100-dop-cn-2.jpg";
import jamonReservaFamiliar from "@/assets/products/jamon-reserva-familiar-new.png";
import jamonBellota1002 from "@/assets/products/jamon-bellota-100-2.jpg";
import jamonBellota75 from "@/assets/products/jamon-bellota-75.jpg";
import jamonBellota752 from "@/assets/products/jamon-bellota-75-2.jpg";
import jamonCeboCampo50 from "@/assets/products/jamon-cebo-campo-50.jpg";
import jamonCeboCampo502 from "@/assets/products/jamon-cebo-campo-50-2.jpg";
import jamonCebo50 from "@/assets/products/jamon-cebo-50.jpg";
import jamonCebo502 from "@/assets/products/jamon-cebo-50-2.jpg";
import paletaBellota100 from "@/assets/products/paleta-bellota-100.webp";
import paletaBellota100Dop from "@/assets/products/paleta-bellota-100-dop-new.png";
import paletaBellota75Dop from "@/assets/products/paleta-bellota-75-dop-new.png";
import paletaBellota1002 from "@/assets/products/paleta-bellota-100-2.jpg";
import paletaBellota50 from "@/assets/products/paleta-bellota-50.jpg";
import paletaBellota502 from "@/assets/products/paleta-bellota-50-2.jpg";
import paletaCeboCampo50 from "@/assets/products/paleta-cebo-campo-50.jpg";
import paletaCeboCampo502 from "@/assets/products/paleta-cebo-campo-50-2.jpg";
import paletaCebo50 from "@/assets/products/paleta-cebo-50.jpg";
import paletaCebo502 from "@/assets/products/paleta-cebo-50-2.jpg";

// La Joya
import lajoyaJamonBellota100 from "@/assets/products/lajoya/jamon-bellota-100.png";
import lajoyaJamonBellota100Alt from "@/assets/products/lajoya/jamon-bellota-100-alt.png";
import lajoyaJamonBellota50 from "@/assets/products/lajoya/jamon-bellota-50.png";
import lajoyaJamonBellota50Alt from "@/assets/products/lajoya/jamon-bellota-50-alt.png";
import lajoyaJamonCebo50 from "@/assets/products/lajoya/jamon-cebo-50.png";
import lajoyaJamonCebo50Alt from "@/assets/products/lajoya/jamon-cebo-50-alt.png";
import lajoyaPaletaBellota100 from "@/assets/products/lajoya/paleta-bellota-100.png";
import lajoyaPaletaBellota50 from "@/assets/products/lajoya/paleta-bellota-50.png";
import lajoyaPaletaBellota50Alt from "@/assets/products/lajoya/paleta-bellota-50-alt.png";
import lajoyaPaletaCebo50 from "@/assets/products/lajoya/paleta-cebo-50.png";
import lajoyaAmbient1 from "@/assets/products/lajoya/ambient-1.jpg";
import lajoyaAmbient2 from "@/assets/products/lajoya/ambient-2.jpg";
import lajoyaAmbient3 from "@/assets/products/lajoya/ambient-3.jpg";
import lajoyaAmbient4 from "@/assets/products/lajoya/ambient-4.jpg";
import lajoyaAmbient5 from "@/assets/products/lajoya/ambient-5.jpg";
import lajoyaAmbient6 from "@/assets/products/lajoya/ambient-6.jpg";
import lajoyaCaja from "@/assets/products/lajoya/caja.png";

// Epicum & Finura
import epicumJamonCebo50 from "@/assets/products/epicum/jamon-cebo-50.jpg";
import epicumSobresCebo50 from "@/assets/products/epicum/sobres-cebo-50.jpg";
import epicumSobresCebo502 from "@/assets/products/epicum/sobres-cebo-50-2.jpg";
import epicumSobresCebo503 from "@/assets/products/epicum/sobres-cebo-50-3.jpg";
import finuraJamonCebo50 from "@/assets/products/finura/jamon-cebo-50.jpg";

// Castro Fuerte
import cfJamonBellota100 from "@/assets/products/castrofuerte/jamon-bellota-100.jpg";
import cfJamonBellota50 from "@/assets/products/castrofuerte/jamon-bellota-50.jpg";
import cfJamonCeboCampo50 from "@/assets/products/castrofuerte/jamon-cebo-campo-50.jpg";
import cfPaletaBellota100 from "@/assets/products/castrofuerte/paleta-bellota-100.jpg";
import cfPaletaBellota50 from "@/assets/products/castrofuerte/paleta-bellota-50.jpg";
import cfPaletaCeboCampo50 from "@/assets/products/castrofuerte/paleta-cebo-campo-50.jpg";
import cfJamonFN from "@/assets/products/castrofuerte/jamon-fn.jpg";
import cfPaletaFN from "@/assets/products/castrofuerte/paleta-fn.jpg";




// Angel Martín
import amJamonBellota100 from "@/assets/products/angelmartin/jamon-bellota-100-clean.jpg";
import amJamonBellotaDo75 from "@/assets/products/angelmartin/jamon-bellota-do-75.jpg";
import amJamonBellota50 from "@/assets/products/angelmartin/jamon-bellota-50.png";
import amJamonCebo50 from "@/assets/products/angelmartin/jamon-cebo-50.png";
import amJamonCebo50Alt from "@/assets/products/angelmartin/jamon-cebo-50-alt.png";
import amJamonCeboCampo50 from "@/assets/products/angelmartin/jamon-cebo-campo-50.jpg";
import amJamonCeboCampo50Alt from "@/assets/products/angelmartin/jamon-cebo-campo-50-alt.jpg";
import amPaletaBellotaDo75 from "@/assets/products/angelmartin/paleta-bellota-do-75.png";
import amPaletaBellotaDo75Alt from "@/assets/products/angelmartin/paleta-bellota-do-75-alt.png";
import amPaletaCeboCampo50 from "@/assets/products/angelmartin/paleta-cebo-campo-50.jpg";
import amPaletaCeboCampo50Alt from "@/assets/products/angelmartin/paleta-cebo-campo-50-alt.jpg";

export type Brand = "cesar-nieto" | "la-joya" | "epicum" | "finura" | "angel-martin" | "castro-fuerte" | "corvera";

export interface WeightOption {
  weight: number;
  price: number;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  pricePerKg: number;
  images: string[];
  weightOptions: WeightOption[];
  curing: string;
  campaign?: string;
  knifeSupplementPrice: number;
  category: "jamon" | "paleta";
  brand: Brand;
  available?: boolean;
  unavailableReason?: string;
  /** Producto vendido por unidades (ej. sobres loncheados de 90 g). */
  unit?: "sobre";
  /** Etiqueta singular de la unidad (ej. "sobre"). */
  unitLabel?: string;
  /** Peso de cada unidad en kg (para cálculos de envío). */
  unitWeightKg?: number;
  /** Cantidad mínima de unidades por pedido. */
  minQuantity?: number;
  /** Cantidad máxima de unidades por pedido. */
  maxQuantity?: number;
}


// El orden manda: las marcas prioritarias van primero en la portada, la tienda y los filtros.
export const BRANDS: { id: Brand; name: string; tagline: string }[] = [
  { id: "cesar-nieto", name: "César Nieto", tagline: "Tradición ibérica de Guijuelo" },
  { id: "angel-martin", name: "Ángel Martín e Hijos", tagline: "Elaboración artesanal desde 1923" },
  { id: "corvera", name: "Corvera Ibéricos", tagline: "Sobres cortados a cuchillo y envasados al vacío" },
  { id: "la-joya", name: "La Joya", tagline: "Jamón ibérico desde Jabugo" },
  { id: "castro-fuerte", name: "Castro Fuerte", tagline: "Ibéricos de dehesa extremeña" },
  { id: "epicum", name: "Epicum", tagline: "Cebo ibérico, +28 meses de curación" },
  { id: "finura", name: "Finura de Ibérico", tagline: "Cebo ibérico de ganadería propia" },
];

/** Marcas con poco peso comercial: no salen en la portada y van al final de la tienda. */
export const LOW_PRIORITY_BRANDS: Brand[] = ["epicum", "finura"];

/** Productos que se recomiendan en fichas y marcas sin stock. */
export const FEATURED_PRODUCT_IDS = ["sobres-jamon-cebo-iberico", "jamon-cebo-50", "am-jamon-cebo-campo-50"];

function generateWeightOptions(minKg: number, maxKg: number, stepKg: number, pricePerKg: number): WeightOption[] {
  const options: WeightOption[] = [];
  for (let w = minKg; w <= maxKg + 0.01; w += stepKg) {
    const weight = Math.round(w * 10) / 10;
    const price = Math.round(weight * pricePerKg * 100) / 100;
    const fmt = (n: number) => n.toFixed(1).replace('.', ',');
    options.push({
      weight,
      price,
      label: `${fmt(weight)} kg (aproximado)   ·   ${price.toFixed(2).replace('.', ',')} €`,
    });
  }
  return options;
}

export const products: Product[] = [
  // ====== CÉSAR NIETO — JAMONES ======
  {
    id: "jamon-bellota-100-dop",
    name: "Jamón Bellota 100% Ibérico D.O.P.",
    description: "Se obtiene a partir de cerdos de raza 100% ibérica. Se alimentan en exclusiva de hierba y bellotas, estando en libertad total en las Dehesas de Salamanca y Extremadura.",
    pricePerKg: 62.44,
    images: [jamonBellota100DopCN, jamonBellota100DopCN2],
    weightOptions: generateWeightOptions(6.5, 9.5, 0.5, 62.44),
    curing: "Más de 36 meses",
    campaign: "2020",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "cesar-nieto",
  },
  {
    id: "jamon-bellota-100",
    name: "Jamón Bellota 100% Ibérico",
    description: "De cerdos criados en libertad y alimentados con bellota. Elaborado de forma tradicional y curado más de 36 meses, destaca por su sabor intenso con toque dulce, su color característico y su textura suave y fundente.",
    pricePerKg: 53.19,
    images: [jamonBellota100, jamonBellota1002],
    weightOptions: generateWeightOptions(7.5, 8.5, 0.5, 53.19),
    curing: "Más de 36 meses",
    campaign: "2020",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "cesar-nieto",
  },
  {
    id: "jamon-bellota-75-dop",
    name: "Jamón Bellota Ibérico 75% D.O.P.",
    description: "Se obtiene a partir de cerdos de raza ibérica que se alimentan exclusivamente de hierba y bellotas, en total libertad en las Dehesas de Salamanca y Extremadura.",
    pricePerKg: 41.96,
    images: [jamonBellota75, jamonBellota752],
    weightOptions: generateWeightOptions(7, 10, 0.5, 41.96),
    curing: "Más de 36 meses",
    campaign: "2019",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "cesar-nieto",
  },
  {
    id: "jamon-cebo-campo-50",
    name: "Jamón Cebo de Campo 50% Ibérico",
    description: "Se obtiene de cruces selectos del Cerdo Ibérico, alcanzando un 50% de Raza Ibérica en su genética. Se alimentan de hierbas y otros recursos mientras campean libremente por fincas de César Nieto.",
    pricePerKg: 26.49,
    images: [jamonCeboCampo50, jamonCeboCampo502],
    weightOptions: generateWeightOptions(8, 10, 0.5, 26.49),
    curing: "Más de 30 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "cesar-nieto",
  },
  {
    id: "jamon-cebo-50",
    name: "Jamón Cebo 50% Ibérico",
    description: "Se obtiene a partir de cruces selectos del Cerdo Ibérico, con un 50% de la Raza Ibérica en su genética. Estos cerdos se crían en granjas que aseguran su bienestar animal y son alimentados con piensos naturales, a base de cereales de la máxima calidad.",
    pricePerKg: 23.58,
    images: [jamonCebo50, jamonCebo502],
    weightOptions: generateWeightOptions(8, 10, 0.5, 23.58),
    curing: "Más de 30 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "cesar-nieto",
  },
  {
    id: "jamon-reserva-familiar",
    name: "Jamón César Nieto Reserva Familiar <7kg",
    description: "Jamón seleccionado de forma artesanal, elaborado a partir de piezas escogidas por su excelente calidad y equilibrio de grasa infiltrada. Su curación lenta en bodegas naturales potencia un aroma intenso y un sabor suave y persistente en boca.",
    pricePerKg: 24.14,
    images: [jamonReservaFamiliar, jamonBellota1002],
    weightOptions: generateWeightOptions(7, 7, 0.5, 24.14),
    curing: "Más de 30 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "cesar-nieto",
  },
  // ====== CÉSAR NIETO — PALETAS ======
  {
    id: "paleta-bellota-100-dop",
    name: "Paleta Bellota 100% Ibérica D.O.P.",
    description: "Fruto de su prolongada curación de más de 24 meses, y de su alimentación natural a base de bellotas. Su color característico va del rosa intenso al rosa pálido con abundante grasa veteada.",
    pricePerKg: 34.87,
    images: [paletaBellota100Dop, paletaBellota502],
    weightOptions: generateWeightOptions(5, 6, 0.5, 34.87),
    curing: "Más de 24 meses",
    campaign: "2021",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "cesar-nieto",
  },
  {
    id: "paleta-bellota-100",
    name: "Paleta Bellota 100% Ibérica",
    description: "Curada más de 24 meses y procedente de cerdos criados en libertad y alimentados con bellotas. Elaborada de forma tradicional con menos sal gracias al clima de Guijuelo, destaca por su sabor intenso con matices delicados y toque dulce.",
    pricePerKg: 30.64,
    images: [paletaBellota100, paletaBellota502],
    weightOptions: generateWeightOptions(5, 6, 0.5, 30.64),
    curing: "Más de 24 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "cesar-nieto",
  },
  {
    id: "paleta-bellota-75-dop",
    name: "Paleta Bellota 75% Ibérica D.O.P.",
    description: "Fruto de su prolongada curación de más de 24 meses, y de su alimentación natural a base de bellotas. La proporción superior al 56% de ácido oleico en sus grasas la hacen untuosa a la vez que suave, se \"funde\" en el paladar.",
    pricePerKg: 29.30,
    images: [paletaBellota75Dop, paletaBellota502],
    weightOptions: generateWeightOptions(4, 6, 0.5, 29.30),
    curing: "Más de 24 meses",
    campaign: "2021",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "cesar-nieto",
  },
  {
    id: "paleta-bellota-50",
    name: "Paleta Bellota 50% Ibérica",
    description: "Fruto de su prolongada curación de más de 24 meses, y de su alimentación natural a base de bellotas. La proporción superior al 56% de ácido oleico en sus grasas la hacen untuosa a la vez que suave, se \"funde\" en el paladar.",
    pricePerKg: 27.97,
    images: [paletaBellota50, paletaBellota502],
    weightOptions: generateWeightOptions(4, 6, 0.5, 27.97),
    curing: "Más de 24 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "cesar-nieto",
  },
  {
    id: "paleta-cebo-campo-50",
    name: "Paleta Cebo de Campo 50% Ibérica",
    description: "Fruto de su prolongada curación superior a los 20 meses. Su color va del rosa oscuro al rosa claro con abundante grasa veteada. La elevada proporción de ácido oleico en sus grasas la hacen muy suave en boca a la vez que ligera.",
    pricePerKg: 25.31,
    images: [paletaCeboCampo50, paletaCeboCampo502],
    weightOptions: generateWeightOptions(4, 6, 0.5, 25.31),
    curing: "Más de 20 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "cesar-nieto",
  },
  {
    id: "paleta-cebo-50",
    name: "Paleta Cebo 50% Ibérica",
    description: "Se obtiene a partir de cruces selectos del Cerdo Ibérico, alcanzando un 50% de la Raza Ibérica en su genética. Estos cerdos se crían en granjas que aseguran su bienestar animal y son alimentados con piensos naturales a base de cereales de la máxima calidad.",
    pricePerKg: 22.65,
    images: [paletaCebo50, paletaCebo502],
    weightOptions: generateWeightOptions(4, 6, 0.5, 22.65),
    curing: "Más de 20 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "cesar-nieto",
  },

  // ====== LA JOYA — JAMONES ======
  {
    id: "lajoya-jamon-bellota-100-dop",
    name: "Jamón Bellota 100% Ibérico D.O.P. Jabugo",
    description: "La máxima expresión del ibérico de Jabugo. Curación lenta, aroma profundo, textura sedosa y ese brillo natural que solo dan los años. Una joya que transforma cada corte en celebración.",
    pricePerKg: 76.68,
    images: [lajoyaJamonBellota100, lajoyaAmbient1, lajoyaCaja],
    weightOptions: generateWeightOptions(7.5, 8.5, 0.5, 76.68),
    curing: "Más de 36 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "la-joya",
  },
  {
    id: "lajoya-jamon-bellota-100",
    name: "Jamón Bellota 100% Ibérico Jabugo",
    description: "Jamón de bellota 100% ibérico desde El Repilado, Jabugo. Curación lenta y aroma profundo, con textura sedosa y sabor elegante en cada corte.",
    pricePerKg: 71.88,
    images: [lajoyaJamonBellota100Alt, lajoyaAmbient1, lajoyaCaja],
    weightOptions: generateWeightOptions(7.5, 8.5, 0.5, 71.88),
    curing: "Más de 36 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "la-joya",
  },
  {
    id: "lajoya-jamon-bellota-50",
    name: "Jamón Bellota 50% Ibérico Jabugo",
    description: "Una pieza generosa, de sabor amable y persistente. La mejor puerta de entrada al universo de La Joya. Ideal para compartir, disfrutar y sorprender.",
    pricePerKg: 42.56,
    images: [lajoyaJamonBellota50, lajoyaAmbient2, lajoyaAmbient3, lajoyaCaja],
    weightOptions: generateWeightOptions(8.5, 9.5, 0.5, 42.56),
    curing: "Más de 30 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "la-joya",
  },
  {
    id: "lajoya-jamon-cebo-50",
    name: "Jamón Cebo 50% Ibérico Jabugo",
    description: "Una opción versátil para el día a día. Textura melosa, sabor redondo y un perfil amable que seduce a todos. Ideal para quienes buscan iniciarse en los ibéricos sin renunciar a la calidad.",
    pricePerKg: 26.40,
    images: [lajoyaJamonCebo50, lajoyaAmbient4, lajoyaAmbient3, lajoyaCaja],
    weightOptions: generateWeightOptions(8, 8.5, 0.5, 26.40),
    curing: "Más de 24 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "la-joya",
  },

  // ====== LA JOYA — PALETAS ======
  {
    id: "lajoya-paleta-bellota-100-dop",
    name: "Paleta Bellota 100% Ibérica D.O.P. Jabugo",
    description: "Paleta de bellota 100% ibérica con D.O.P. Jabugo. Curación lenta y sabor profundo en cada loncha.",
    pricePerKg: 52.222,
    images: [lajoyaPaletaBellota100, lajoyaAmbient5, lajoyaAmbient3, lajoyaCaja],
    weightOptions: generateWeightOptions(4.5, 5.5, 0.5, 52.22),
    curing: "Más de 24 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "la-joya",
  },
  {
    id: "lajoya-paleta-bellota-100",
    name: "Paleta Bellota 100% Ibérica Jabugo",
    description: "Paleta de bellota 100% ibérica de Jabugo. Aroma envolvente, sabor elegante y textura fundente.",
    pricePerKg: 45.80,
    images: [lajoyaPaletaBellota100, lajoyaAmbient5, lajoyaAmbient3, lajoyaCaja],
    weightOptions: generateWeightOptions(4.5, 5.5, 0.5, 45.80),
    curing: "Más de 24 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "la-joya",
  },
  {
    id: "lajoya-paleta-bellota-50",
    name: "Paleta Bellota 50% Ibérica Jabugo",
    description: "Paleta de bellota 50% ibérica. Sabor equilibrado y textura sedosa, ideal para compartir.",
    pricePerKg: 39.80,
    images: [lajoyaPaletaBellota50, lajoyaAmbient6, lajoyaAmbient3, lajoyaCaja],
    weightOptions: generateWeightOptions(4.5, 5.5, 0.5, 39.80),
    curing: "Más de 24 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "la-joya",
  },
  {
    id: "lajoya-paleta-cebo-50",
    name: "Paleta Cebo 50% Ibérica Jabugo",
    description: "Paleta de cebo 50% ibérica. Perfil delicado y sabor accesible, perfecto para iniciarse en el mundo ibérico.",
    pricePerKg: 29.80,
    images: [lajoyaPaletaCebo50, lajoyaAmbient4, lajoyaAmbient3, lajoyaCaja],
    weightOptions: generateWeightOptions(4.5, 5.5, 0.5, 29.80),
    curing: "Más de 20 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "la-joya",
  },

  // ====== EPICUM ======
  {
    id: "epicum-jamon-cebo-iberico",
    name: "Jamón de Cebo Ibérico Epicum 50%",
    description: "Jamón de cebo ibérico 50% raza ibérica con más de 28 meses de curación. Sabor equilibrado, textura melosa y un perfil amable, ideal para el día a día y para iniciarse en el ibérico sin renunciar a la calidad.",
    pricePerKg: 25.03,
    images: [epicumJamonCebo50],
    weightOptions: generateWeightOptions(8, 9.5, 0.5, 25.03),
    curing: "Más de 28 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "epicum",
    available: false,
  },
  {
    id: "sobres-jamon-cebo-iberico",
    name: "Sobres de Jamón de Cebo 50% Ibérico (cortado a cuchillo)",
    description: "Sobres de jamón de cebo 50% ibérico cortados a cuchillo y envasados al vacío. Cada sobre contiene 90 g de lonchas finas listas para servir, perfectas para una tabla, un picoteo o disfrutar en cualquier momento. Pedido mínimo de 3 sobres, máximo 20 sobres.",
    pricePerKg: 88.33,
    images: [epicumSobresCebo502, epicumSobresCebo50, epicumSobresCebo503],
    weightOptions: [
      { weight: 0.09, price: 7.95, label: "1 sobre · 90 g · 7,95 €" },
    ],
    curing: "Más de 28 meses",
    knifeSupplementPrice: 0,
    category: "jamon",
    brand: "corvera",
    unit: "sobre",
    unitLabel: "sobre",
    unitWeightKg: 0.09,
    minQuantity: 3,
    maxQuantity: 20,
  },


  // ====== FINURA DE IBÉRICO ======
  {
    id: "finura-jamon-cebo-iberico",
    name: "Jamón de Cebo Ibérico Finura 50%",
    description: "Jamón de cebo ibérico 50% raza ibérica de Finura de Ibérico, con sistema integral de producción y ganadería propia. Curación tradicional que aporta un sabor redondo y una textura suave en boca.",
    pricePerKg: 25.03,
    images: [finuraJamonCebo50],
    weightOptions: generateWeightOptions(8, 9.5, 0.5, 25.03),
    curing: "Más de 24 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "finura",
    available: false,
  },

  // ====== ÁNGEL MARTÍN E HIJOS ======
  {
    id: "am-jamon-bellota-100",
    name: "Jamón Ibérico Bellota 100%",
    description: "Jamón 100% ibérico de bellota elaborado artesanalmente por Ángel Martín e Hijos desde 1923. Cerdos criados en libertad en dehesas de Extremadura, Sierra de Sevilla y Sierra de Córdoba. Curación prolongada que aporta un sabor intenso, dulzón y jugoso.",
    pricePerKg: 51.87,
    images: [amJamonBellota100],
    weightOptions: generateWeightOptions(7, 9.5, 0.5, 51.87),
    curing: "Más de 36 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "angel-martin",
  },
  {
    id: "am-jamon-bellota-do-75",
    name: "Jamón Ibérico Bellota 75% D.O.",
    description: "Jamón ibérico de bellota 75% con Denominación de Origen. Elaboración artesanal de Ángel Martín e Hijos a partir de cerdos alimentados con bellotas y pastos naturales de la dehesa.",
    pricePerKg: 44.94,
    images: [amJamonBellotaDo75],
    weightOptions: generateWeightOptions(7, 10, 0.5, 44.94),
    curing: "Más de 36 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "angel-martin",
  },
  {
    id: "am-jamon-bellota-50",
    name: "Jamón Ibérico Bellota 50%",
    description: "Jamón ibérico de bellota 50% de Ángel Martín e Hijos. Equilibrio perfecto entre sabor intenso y textura jugosa, elaborado de forma artesanal en la dehesa.",
    pricePerKg: 33.17,
    images: [amJamonBellota50],
    weightOptions: generateWeightOptions(7.5, 8.5, 0.5, 33.17),
    curing: "Más de 30 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "angel-martin",
    available: false,
    unavailableReason: "En curación · próximamente disponible",
  },
  {
    id: "am-jamon-cebo-campo-50",
    name: "Jamón Ibérico Cebo de Campo 50%",
    description: "Jamón ibérico de cebo de campo 50%. Cerdos criados al aire libre en la dehesa, alimentados con piensos naturales y pastos. Sabor equilibrado y textura melosa.",
    pricePerKg: 23.84,
    images: [amJamonCeboCampo50, amJamonCeboCampo50Alt],
    weightOptions: generateWeightOptions(9, 10.5, 0.5, 23.84),
    curing: "Más de 24 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "angel-martin",
  },
  {
    id: "am-jamon-cebo-50",
    name: "Jamón Ibérico Cebo 50%",
    description: "Jamón ibérico de cebo 50% de Ángel Martín e Hijos. Cerdos alimentados con piensos naturales a base de cereales. Una entrada perfecta al mundo del ibérico.",
    pricePerKg: 23.70,
    images: [amJamonCebo50, amJamonCebo50Alt],
    weightOptions: generateWeightOptions(8, 9.5, 0.5, 23.70),
    curing: "Más de 24 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "angel-martin",
    available: false,
    unavailableReason: "En curación · próximamente disponible",
  },
  {
    id: "am-paleta-bellota-do-75",
    name: "Paleta Ibérica Bellota 75% D.O.",
    description: "Paleta ibérica de bellota 75% con Denominación de Origen. Elaboración artesanal de Ángel Martín e Hijos con curación lenta que potencia su aroma y sabor profundo.",
    pricePerKg: 29.00,
    images: [amPaletaBellotaDo75, amPaletaBellotaDo75Alt],
    weightOptions: generateWeightOptions(4.5, 5.5, 0.5, 29.00),
    curing: "Más de 24 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "angel-martin",
    available: false,
    unavailableReason: "En curación · próximamente disponible",
  },
  {
    id: "am-paleta-cebo-campo-50",
    name: "Paleta Ibérica Cebo de Campo 50%",
    description: "Paleta ibérica de cebo de campo 50%. Cerdos criados al aire libre en la dehesa con alimentación natural. Sabor suave y textura jugosa, ideal para el día a día.",
    pricePerKg: 20.99,
    images: [amPaletaCeboCampo50, amPaletaCeboCampo50Alt],
    weightOptions: generateWeightOptions(5.5, 6.5, 0.5, 20.99),
    curing: "Más de 20 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "angel-martin",
  },

  // ====== CASTRO FUERTE — JAMONES ======
  {
    id: "cf-jamon-bellota-100",
    name: "Jamón de Bellota 100% Ibérico Castro Fuerte",
    description: "Jamón de bellota 100% ibérico de Dehesas Castro Fuerte. Cerdos de raza 100% ibérica criados en libertad en la dehesa extremeña y alimentados con bellota durante la montanera. Curación prolongada que aporta un sabor intenso, dulzón y persistente, con una grasa infiltrada untuosa y veteada.",
    pricePerKg: 46.48,
    images: [cfJamonBellota100],
    weightOptions: generateWeightOptions(8, 9.5, 0.5, 46.48),
    curing: "Más de 36 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "castro-fuerte",
  },
  {
    id: "cf-jamon-bellota-50",
    name: "Jamón de Bellota 50% Ibérico Castro Fuerte",
    description: "Jamón de bellota 50% raza ibérica de Castro Fuerte. Cerdos alimentados con bellota y pastos naturales de la dehesa, con curación lenta que proporciona un sabor equilibrado, una textura melosa y un aroma profundo característico del ibérico de bellota.",
    pricePerKg: 44.06,
    images: [cfJamonBellota50],
    weightOptions: generateWeightOptions(8, 9.5, 0.5, 44.06),
    curing: "Más de 30 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "castro-fuerte",
  },
  {
    id: "cf-jamon-cebo-campo-50",
    name: "Jamón de Cebo de Campo 50% Ibérico Castro Fuerte",
    description: "Jamón de cebo de campo 50% ibérico de Castro Fuerte. Cerdos criados al aire libre en la dehesa, alimentados con piensos naturales, hierbas y pastos. Curación tradicional con un perfil suave, jugoso y muy equilibrado.",
    pricePerKg: 28.93,
    images: [cfJamonCeboCampo50],
    weightOptions: generateWeightOptions(8, 9.5, 0.5, 28.93),
    curing: "Más de 24 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "castro-fuerte",
  },
  {
    id: "cf-jamon-fn",
    name: "Jamón F/N Castro Fuerte (equivalencia bellota)",
    description: "Jamón Castro Fuerte F/N con equivalencia a bellota. Curación tradicional y perfil aromático similar al ibérico de bellota, con un precio más accesible. Ideal para hostelería y consumo habitual sin renunciar a la calidad de la dehesa.",
    pricePerKg: 23.61,
    images: [cfJamonFN],
    weightOptions: generateWeightOptions(8, 9.5, 0.5, 23.61),
    curing: "Más de 24 meses",
    knifeSupplementPrice: 50,
    category: "jamon",
    brand: "castro-fuerte",
  },

  // ====== CASTRO FUERTE — PALETAS ======
  {
    id: "cf-paleta-bellota-100",
    name: "Paleta de Bellota 100% Ibérica Castro Fuerte",
    description: "Paleta de bellota 100% ibérica de Dehesas Castro Fuerte. Procedente de cerdos de raza 100% ibérica criados en libertad y alimentados con bellota en la montanera. Curación lenta que potencia su aroma envolvente y un sabor profundo con notas dulces.",
    pricePerKg: 33.22,
    images: [cfPaletaBellota100],
    weightOptions: generateWeightOptions(5, 6, 0.5, 33.22),
    curing: "Más de 24 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "castro-fuerte",
  },
  {
    id: "cf-paleta-bellota-50",
    name: "Paleta de Bellota 50% Ibérica Castro Fuerte",
    description: "Paleta de bellota 50% raza ibérica de Castro Fuerte. Cerdos alimentados con bellota y recursos naturales de la dehesa. Sabor equilibrado, textura sedosa y un perfil aromático persistente, ideal para compartir.",
    pricePerKg: 30.80,
    images: [cfPaletaBellota50],
    weightOptions: generateWeightOptions(5, 6, 0.5, 30.80),
    curing: "Más de 20 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "castro-fuerte",
  },
  {
    id: "cf-paleta-cebo-campo-50",
    name: "Paleta de Cebo de Campo 50% Ibérica Castro Fuerte",
    description: "Paleta de cebo de campo 50% ibérica de Castro Fuerte. Cerdos criados al aire libre en la dehesa con alimentación natural a base de hierbas, pastos y piensos seleccionados. Perfil suave, jugoso y equilibrado, perfecto para el día a día.",
    pricePerKg: 27.17,
    images: [cfPaletaCeboCampo50],
    weightOptions: generateWeightOptions(5, 6, 0.5, 27.17),
    curing: "Más de 20 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "castro-fuerte",
  },
  {
    id: "cf-paleta-fn",
    name: "Paleta F/N Castro Fuerte (equivalencia bellota)",
    description: "Paleta Castro Fuerte F/N con equivalencia a bellota. Curación tradicional que aporta un perfil aromático y textura cercanos al ibérico de bellota, con un precio más accesible. Perfecta para el día a día y para hostelería.",
    pricePerKg: 22.81,
    images: [cfPaletaFN],
    weightOptions: generateWeightOptions(5, 6, 0.5, 22.81),
    curing: "Más de 20 meses",
    knifeSupplementPrice: 35,
    category: "paleta",
    brand: "castro-fuerte",
  },
];

