import { useListProducts } from "@workspace/api-client-react";
import { ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { useState } from "react";
import { Link } from "wouter";

function ProductImageCarousel({ images, name }: { images: string[]; name: string }) {
  const [idx, setIdx] = useState(0);
  if (images.length === 0) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <ShoppingBag className="h-16 w-16 text-muted-foreground/30" />
      </div>
    );
  }
  return (
    <div className="relative h-full w-full group/carousel">
      <img
        src={images[idx]}
        alt={`${name} ${idx + 1}`}
        className="h-full w-full object-cover transition-opacity duration-200"
      />
      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setIdx((i) => (i - 1 + images.length) % images.length); }}
            className="absolute left-1 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/50 text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setIdx((i) => (i + 1) % images.length); }}
            className="absolute right-1 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/50 text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => { e.stopPropagation(); setIdx(i); }}
                className={`h-1.5 rounded-full transition-all ${i === idx ? "w-4 bg-white" : "w-1.5 bg-white/50"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function Shop() {
  useSEO({
    title: "Shop | SBC – Swedish Beatbox Community",
    description:
      "Köp merchandise och produkter från Swedish Beatbox Community. Stöd den svenska beatboxscenen.",
  });
  const { data: products, isLoading } = useListProducts({ active: true });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-extrabold mb-3">SBC Shop</h1>
        <p className="text-lg text-muted-foreground mb-12">
          Klä dig i SBC-merch och visa ditt stöd för svensk beatboxing.
        </p>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-xl border border-border bg-card overflow-hidden animate-pulse">
              <div className="aspect-square bg-muted" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-3 bg-muted rounded w-1/2" />
                <div className="h-5 bg-muted rounded w-1/4 mt-2" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && products && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => {
            const allImages = p.images?.length
              ? p.images
              : p.imageUrl
              ? [p.imageUrl]
              : [];
            return (
              <Link key={p.id} href={`/shop/${p.id}`} className="group rounded-xl border border-border bg-card overflow-hidden hover:border-primary/50 transition-colors block">
                <div className="aspect-square bg-muted overflow-hidden" onClick={(e) => e.preventDefault()}>
                  <ProductImageCarousel images={allImages} name={p.name} />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold group-hover:text-primary transition-colors">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{p.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-primary">{p.price.toFixed(0)} kr</span>
                    <span className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground">
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Visa
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {!isLoading && (!products || products.length === 0) && (
        <div className="text-center py-24">
          <ShoppingBag className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-muted-foreground">Shopen kommer snart. Håll utkik!</p>
        </div>
      )}
    </div>
  );
}
