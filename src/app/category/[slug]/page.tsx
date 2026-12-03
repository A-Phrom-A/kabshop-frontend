import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:7860";

  let categories: any[] = [];
  try {
    const catRes = await fetch(`${apiUrl}/api/categories`, { cache: "no-store" });
    if (catRes.ok) categories = await catRes.json();
  } catch {}

  const category = categories.find(
    (c) => c.slug === slug || c.name.toLowerCase().replace(/\s+/g, "-") === slug
  );

  if (!category) {
    notFound();
  }

  let categoryProducts: any[] = [];
  try {
    const prodRes = await fetch(`${apiUrl}/api/products?category_id=${category.id}`, {
      cache: "no-store",
    });
    if (prodRes.ok) categoryProducts = await prodRes.json();
  } catch {}

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="mb-8 flex flex-col items-start gap-4">
        <Link href="/" className="text-white/50 hover:text-gold flex items-center gap-2 transition-colors text-sm">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <div>
          <h1 className="text-4xl font-serif text-gold font-bold mb-2">{category.name}</h1>
          <p className="text-white/60">Explore our collection of premium {category.name.toLowerCase()}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
        {categoryProducts && categoryProducts.map((product) => (
          <ProductCard key={product.id} product={{...product, category: category.name}} />
        ))}
      </div>
    </div>
  );
}
