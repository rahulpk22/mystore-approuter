import Image from "next/image";
import { notFound } from "next/navigation";

import { getProductById } from "@/app/services/productService";
import AddToCartButton from "@/app/components/add-to-cart/AddToCartButton";

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetails({ params }: ProductPageProps) {
  const { id } = await params;

  const product = await getProductById(Number(id));

  if (!product) {
    notFound();
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div
        className="
        grid 
        md:grid-cols-2 
        gap-12
        items-center
      "
      >
        {/* Product Image */}

        <div
          className="
          bg-gray-100
          rounded-2xl
          p-10
          flex
          justify-center
          items-center
        "
        >
          <Image
            src={product.image}
            alt={product.title}
            width={400}
            height={400}
            className="
              object-contain
              h-96
            "
          />
        </div>

        {/* Product Details */}

        <div>
          {/* Category */}

          <p
            className="
            text-sm
            text-gray-500
            uppercase
            mb-3
          "
          >
            {product.category}
          </p>

          {/* Title */}

          <h1
            className="
            text-4xl
            font-bold
            leading-tight
          "
          >
            {product.title}
          </h1>

          {/* Rating */}

          <div
            className="
            flex
            items-center
            gap-3
            mt-5
          "
          >
            <span
              className="
              bg-yellow-600
              text-white
              px-3
              py-1
              rounded-md
            "
            >
              ⭐ {product.rating}
            </span>

            <span className="text-gray-500">{product.reviews} Reviews</span>
          </div>

          {/* Price */}

          <p
            className="
            text-3xl
            font-bold
            text-yellow-600
            mt-6
          "
          >
            ₹{product.price}
          </p>

          {/* Description */}

          <p
            className="
            text-gray-700
            mt-6
            leading-7
          "
          >
            {product.description}
          </p>

          {/* Features */}

          <div
            className="
            mt-8
            space-y-3
          "
          >
            <p>✅ Free Delivery Available</p>

            <p>✅ 7 Days Easy Return</p>

            <p>✅ Secure Payment</p>
          </div>

          {/* Add Cart Button */}

          <div className="mt-8">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </section>
  );
}
