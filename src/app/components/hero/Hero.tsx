import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-blue-600 text-white
        

      "
      style={{
        backgroundImage: "url('/images/hero.2.jpg')",
      }}>

      <div className="max-w-7xl mx-auto px-6 py-24">

        <h1 className="text-5xl font-bold">
          Welcome to CART 99
        </h1>

        <p className="mt-6 text-lg max-w-2xl">
          Discover the latest fashion, electronics,
          jewellery and much more at the best prices.
        </p>

        <Link
          href="/products"
          className="inline-block mt-8 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
        >
          Shop Now
        </Link>

      </div>

    </section>
  );
}