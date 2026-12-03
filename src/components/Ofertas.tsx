import { Link, useNavigate } from "react-router-dom";
import { Tag, ArrowRight } from "lucide-react";
import { PROMOTIONS, type Promotion } from "@/data/promotions";
import { products } from "@/data/products";
import PromoBadge from "@/components/PromoBadge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const PromoCard = ({ promo }: { promo: Promotion }) => {
  const product = products.find((p) => p.id === promo.productId);
  if (!product) return null;

  const minPrice = product.weightOptions.length > 0
    ? Math.min(...product.weightOptions.map((o) => o.price))
    : null;

  return (
    <Link
      to={`/tienda/${product.brand}/${product.id}?from=ofertas`}
      className="group relative bg-card border border-border hover:border-primary transition-all duration-300 overflow-hidden text-left flex flex-col h-full"
    >
      <div className="relative aspect-square bg-background overflow-hidden flex items-center justify-center p-4 md:p-6">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
        <PromoBadge productId={product.id} className="absolute top-2 left-2" />
      </div>
      <div className="p-4 md:p-5 space-y-2 flex-1 flex flex-col">
        <h3 className="font-serif text-base font-bold text-foreground leading-tight">{product.name}</h3>
        <p className="text-xs md:text-sm text-muted-foreground flex-1 line-clamp-3">{promo.description}</p>
        {minPrice !== null && (
          <p className="text-sm font-semibold text-foreground">
            {product.unit === "sobre"
              ? `${minPrice.toFixed(2).replace('.', ',')} € / sobre`
              : `Desde ${minPrice.toFixed(2).replace('.', ',')} €`}
          </p>
        )}
        <div className="pt-2 inline-flex items-center gap-2 text-[10px] md:text-xs tracking-widest uppercase text-primary font-medium">
          Ver oferta →
        </div>
      </div>
    </Link>
  );
};

const Ofertas = () => {
  const navigate = useNavigate();

  return (
    <section id="ofertas" className="relative py-20 bg-corvera-cream overflow-hidden" aria-label="Ofertas especiales Corvera Ibéricos">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 space-y-4">
          <p className="text-sm tracking-[0.3em] uppercase text-primary font-medium flex items-center justify-center gap-2">
            <Tag size={16} /> Ofertas Especiales
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Promociones Exclusivas</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Aprovecha nuestras ofertas en jamones ibéricos seleccionados. Calidad Corvera con ventajas únicas.
          </p>
        </div>

        <Carousel opts={{ loop: true, align: "start" }} className="w-full">
          <CarouselContent>
            {PROMOTIONS.filter((promo) => products.find((p) => p.id === promo.productId)?.available !== false).map((promo) => (
              <CarouselItem key={promo.productId} className="basis-full md:basis-1/3">
                <PromoCard promo={promo} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2 md:-left-16 h-12 w-12 md:h-14 md:w-14 bg-primary text-primary-foreground border-primary hover:bg-primary/90 hover:text-primary-foreground shadow-lg opacity-100 [&>svg]:h-6 [&>svg]:w-6 md:[&>svg]:h-7 md:[&>svg]:w-7" />
          <CarouselNext className="right-2 md:-right-16 h-12 w-12 md:h-14 md:w-14 bg-primary text-primary-foreground border-primary hover:bg-primary/90 hover:text-primary-foreground shadow-lg opacity-100 [&>svg]:h-6 [&>svg]:w-6 md:[&>svg]:h-7 md:[&>svg]:w-7" />
        </Carousel>

        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/ofertas")}
            className="inline-flex items-center justify-center gap-2 px-10 py-3 border border-primary text-primary text-sm tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Ver todas las ofertas
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Ofertas;
