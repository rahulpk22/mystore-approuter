import ProductCard from "../productcard/ProductCard";

const featuredProducts = [
  {
    id: 1,
    title: "Premium Wireless Headphones",
    price: 4999,
    description: "High quality wireless headphones with noise cancellation.",
    category: "Electronics",
    image: "/images/headphone.jpg",
    rating: 4.8,
    reviews: 120,
  },

  {
    id: 2,
    title: "Smart Watch Series 5",
    price: 2999,
    description: "Track your fitness and stay connected.",
    category: "Electronics",
    image: "/images/watch.jpg",
    rating: 4.6,
    reviews: 95,
  },

  {
    id: 3,
    title: "Men Casual Jacket",
    price: 2499,
    description: "Stylish casual jacket for everyday wear.",
    category: "Men Fashion",
    image: "/images/jacket.jpg",
    rating: 4.5,
    reviews: 80,
  },

  {
    id: 4,
    title: "Women's Fashion Dress",
    price: 1999,
    description: "Elegant dress for modern fashion.",
    category: "Women Fashion",
    image: "/images/dress.jpg",
    rating: 4.7,
    reviews: 110,
  },
];

export default function FeaturedProducts() {
  return (
    <section className="max-w-7xl mx-auto py-14 px-6">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-mist-600">Featured Products</h2>

        <button
          className="
text-blue-600
font-semibold
text-yellow-600
"
        >
          View All
        </button>
      </div>

      <div
        className="
grid
grid-cols-1
sm:grid-cols-2
md:grid-cols-4
gap-6
"
      >
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
