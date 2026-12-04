import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { products, BRANDS, FEATURED_PRODUCT_IDS } from "@/data/products";

/**
 * Enlaces a los productos destacados y disponibles. Se muestra en fichas y
 * marcas sin stock para que el visitante tenga algo que comprar.
 */
const AlternativasDisponibles = ({ className = "" }: { className?: string }) => {
  const items = FEATURED_PRODUCT_IDS.map((id) => products.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => !!p && p.available !== false,
  );
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="alternativas-titulo" className={`border border-border bg-corvera-cream/30 p-6 md:p-8 ${className}`}>
      <p className="text-xs tracking-[0.3em] uppercase text-primary font-medium mb-2">Disponibles ahora</p>
      <h2 id="alternativas-titulo" className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-6">
        Otros ibéricos que puedes pedir hoy
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {items.map((p) => {
          const minPrice = Math.min(...p.weightOptions.map((o) => o.price));
          return (
            <Link
              key={p.id}
              to={`/tienda/${p.brand}/${p.id}`}
              className="group bg-background border border-border hover:border-primary transition-colors flex flex-col"
            >
              <div className="bg-corvera-cream/30">
                <img src={p.images[0]} alt={p.name} loading="lazy" className="w-full h-44 object-contain p-3" />
              </div>
              <div className="p-4 flex-1 flex flex-col gap-2">
                {p.unit !== "sobre" && (
                  <p className="text-[11px] tracking-widest uppercase text-muted-foreground">
                    {BRANDS.find((b) => b.id === p.brand)?.name}
                  </p>
                )}
                <h3 className="font-serif text-base font-semibold text-foreground leading-tight">{p.name}</h3>
                <p className="font-serif text-base font-bold text-primary mt-auto">
                  {p.unit === "sobre"
                    ? `${minPrice.toFixed(2).replace(".", ",")} € / sobre`
                    : `Desde ${minPrice.toFixed(2).replace(".", ",")} €`}
                </p>
                <span className="inline-flex items-center gap-2 text-[11px] tracking-widest uppercase text-primary font-medium">
                  Ver producto
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default AlternativasDisponibles;
