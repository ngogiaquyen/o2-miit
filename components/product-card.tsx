import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: string;
    category: string;
    images: string[];
  };
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`} className="group cursor-pointer block h-full">
      <div className="flex flex-col h-full">
        <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-primary/10 mb-4">
          <img
            src={product.images[0]}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-background px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm text-foreground">
            {product.category}
          </div>
        </div>
        <div className="flex flex-col flex-1">
          <h4 className="font-bold text-base md:text-lg mb-1 group-hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h4>
          <p className="text-muted-foreground text-sm mb-2">{product.category}</p>
          <p className="text-foreground font-extrabold mt-auto">{product.price}</p>
        </div>
      </div>
    </Link>
  );
}
