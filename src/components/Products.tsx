import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ShoppingCart } from "lucide-react";
import { BRANDS, LOW_PRIORITY_BRANDS } from "@/data/products";
import cesarNietoImg from "@/assets/products/jamon-cebo-50.jpg";
import laJoyaImg from "@/assets/products/lajoya/jamon-cebo-50.png";
import sobresImg from "@/assets/products/epicum/sobres-cebo-50-2.jpg";
import angelMartinImg from "@/assets/products/angelmartin/jamon-bellota-do-75.jpg";
import castroFuerteImg from "@/assets/products/castrofuerte/jamon-bellota-100.jpg";

const brandImages: Record<string, string> = {
  "cesar-nieto": cesarNietoImg,
  "la-joya": laJoyaImg,
  "angel-martin": angelMartinImg,
  "corvera": sobresImg,
  "castro-fuerte": castroFuerteImg,
};

// La tarjeta de los sobres lleva a su página propia en vez de a una marca.
const brandCards: Record<string, { name: string; tagline: string; to: string; alt: string }> = {
  corvera: {
    name: "Sobres de Cebo Ibérico",
    tagline: "Cortados a cuchillo, 90 g al vacío",
    to: "/sobres-de-jamon-iberico",
    alt: "Sobres de jamón de cebo 50% ibérico cortado a cuchillo",
  },
};

const Products = () => {
  const navigate = useNavigate();

  return (
    <section id="productos" className="relative py-24 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <p className="text-sm tracking-[0.3em] uppercase text-primary font-medium">Catálogo</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Nuestras Marcas</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Compra jamones y paletas de César Nieto y Ángel Martín e Hijos, o elige nuestros sobres de cebo ibérico cortados a cuchillo. Descubre las opciones de bellota, cebo de campo y cebo en el catálogo de cada marca.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {BRANDS.filter((brand) => brandImages[brand.id] && !LOW_PRIORITY_BRANDS.includes(brand.id)).map((brand) => {
            const card = brandCards[brand.id];
            return (
            <Link
              key={brand.id}
              to={card?.to ?? `/tienda/${brand.id}?from=home`}
              className="group relative bg-card border border-border hover:border-primary transition-all duration-300 overflow-hidden text-left"
            >
              <div className="aspect-square md:aspect-[4/3] bg-transparent overflow-hidden flex items-center justify-center p-2 md:p-5 mix-blend-multiply">
                <img
                  src={brandImages[brand.id]}
                  alt={card?.alt ?? `Jamones ibéricos ${brand.name}`}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3 md:p-6 space-y-1 md:space-y-2">
                <h3 className="font-serif text-base md:text-xl font-bold text-foreground">{card?.name ?? brand.name}</h3>
                <p className="text-[11px] md:text-sm text-muted-foreground">{card?.tagline ?? brand.tagline}</p>
                <div className="pt-2 md:pt-3 inline-flex items-center gap-2 text-[10px] md:text-sm tracking-widest uppercase text-primary font-medium">
                  Ver catálogo
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
            );
          })}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-10">
          Gastos de envío: 5 € para pedidos inferiores a 20 kg · Envío gratuito a partir de 20 kg
        </p>

        <div className="text-center mt-8">
          <button
            onClick={() => navigate("/tienda")}
            className="inline-flex items-center justify-center gap-2 px-10 py-3 bg-primary text-primary-foreground text-sm tracking-widest uppercase hover:bg-primary/90 transition-colors"
          >
            <ShoppingCart size={16} />
            Ver Tienda
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;
