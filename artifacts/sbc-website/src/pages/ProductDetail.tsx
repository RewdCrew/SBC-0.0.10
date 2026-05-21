import { useState } from "react";
import { Link, useParams } from "wouter";
import { useGetProduct } from "@workspace/api-client-react";
import { ChevronLeft, ShoppingBag, ChevronRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

export default function ProductDetail() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);
  const { data: product, isLoading, isError } = useGetProduct(id);

  const allImages: string[] = product
    ? product.images?.length
      ? product.images
      : product.imageUrl
      ? [product.imageUrl]
      : []
    : [];

  const [activeIdx, setActiveIdx] = useState(0);

  useSEO({
    title: product ? `${product.name} | SBC Shop` : "Produkt | SBC Shop",
    description: product?.description || "SBC merchandise",
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="aspect-square bg-muted rounded-2xl animate-pulse" />
            <div className="flex gap-3">
              {[1, 2, 3].map((i) => <div key={i} className="h-20 w-20 rounded-xl bg-muted animate-pulse" />)}
            </div>
          </div>
          <div className="space-y-5 pt-4">
            <div className="h-4 bg-muted rounded w-24 animate-pulse" />
            <div className="h-10 bg-muted rounded w-3/4 animate-pulse" />
            <div className="h-8 bg-muted rounded w-1/4 animate-pulse" />
            <div className="space-y-2">
              <div className="h-4 bg-muted rounded animate-pulse" />
              <div className="h-4 bg-muted rounded w-5/6 animate-pulse" />
              <div className="h-4 bg-muted rounded w-4/6 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 text-center">
        <ShoppingBag className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Produkten hittades inte</h1>
        <p className="text-muted-foreground mb-8">Den här produkten finns inte längre.</p>
        <Link href="/shop" className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90">
          <ChevronLeft className="h-4 w-4" /> Tillbaka till shoppen
        </Link>
      </div>
    );
  }

  const prevImg = () => setActiveIdx((i) => (i - 1 + allImages.length) % allImages.length);
  const nextImg = () => setActiveIdx((i) => (i + 1) % allImages.length);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/shop" className="hover:text-foreground transition-colors">Shop</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-foreground font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Left — image gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted border border-border group">
            {allImages.length > 0 ? (
              <>
                <img
                  key={activeIdx}
                  src={allImages[activeIdx]}
                  alt={`${product.name} ${activeIdx + 1}`}
                  className="h-full w-full object-cover"
                />
                {allImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImg}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextImg}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                      {allImages.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setActiveIdx(i)}
                          className={`rounded-full transition-all ${i === activeIdx ? "h-2 w-6 bg-white" : "h-2 w-2 bg-white/50 hover:bg-white/80"}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="h-full w-full flex items-center justify-center">
                <ShoppingBag className="h-24 w-24 text-muted-foreground/20" />
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {allImages.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {allImages.map((url, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  className={`flex-shrink-0 h-20 w-20 rounded-xl overflow-hidden border-2 transition-all ${
                    i === activeIdx ? "border-primary" : "border-border hover:border-muted-foreground"
                  }`}
                >
                  <img src={url} alt={`Miniatyr ${i + 1}`} className="h-full w-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right — product info */}
        <div className="flex flex-col pt-2">
          <span className="text-xs font-bold uppercase tracking-widest text-primary mb-3">SBC Merch</span>
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight mb-5">{product.name}</h1>
          <div className="text-3xl font-bold text-primary mb-6">{product.price.toFixed(0)} kr</div>

          {product.description && (
            <p className="text-muted-foreground leading-relaxed mb-8 text-base">{product.description}</p>
          )}

          <div className="space-y-3 mb-8">
            <a
              href={`mailto:Swebeatbox@gmail.com?subject=Beställning: ${encodeURIComponent(product.name)}&body=Hej! Jag vill beställa: ${encodeURIComponent(product.name)}%0A%0APris: ${product.price.toFixed(0)} kr%0A%0A[Fyll i antal och övrig info här]`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 text-base font-bold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <ShoppingBag className="h-5 w-5" />
              Beställ via e-post
            </a>
            <Link
              href="/shop"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-border py-4 text-sm font-semibold text-muted-foreground hover:text-foreground hover:border-muted-foreground transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              Tillbaka till shoppen
            </Link>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 space-y-2 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground mb-1">Leverans & betalning</p>
            <p>Beställ via e-post och vi återkommer med prisuppgift och betalningsinformation.</p>
            <p>Kontakt: <span className="text-primary">Swebeatbox@gmail.com</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
