import ProductCard from "../components/productcard/ProductCard";
import SortSelect from "../components/sort/SortSelect";
import { getProducts } from "../services/productService";

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;

    sort?: string;
  }>;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const products = await getProducts();

  const {
    search = "",

    sort = "default",
  } = await searchParams;

  let filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div
        className="
      flex
      justify-between
      items-center
      mb-8
      "
      >
        <h1 className="text-4xl font-bold  text-mist-600">Products</h1>

        <SortSelect />
      </div>

      <div
        className="
      grid
      grid-cols-1
      sm:grid-cols-2
      md:grid-cols-3
      lg:grid-cols-4
      gap-6
      "
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
