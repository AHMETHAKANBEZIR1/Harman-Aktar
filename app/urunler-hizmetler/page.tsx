import { CategoryList } from "@/components/sections/products/CategoryList";
import { MiniFaqList } from "@/components/sections/products/MiniFaqList";

export default function ProductsServicesPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
          Ürünler ve Hizmetlerimiz
        </h1>
        <p className="text-sm text-slate-700 sm:text-base">
          Her ihtiyaca özel bitkisel çözümler
        </p>
      </div>
      <CategoryList />
      <MiniFaqList />
    </div>
  );
}
