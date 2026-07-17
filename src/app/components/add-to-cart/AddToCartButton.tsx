"use client";

import { Product } from "@/app/types/product";

import { useCart } from "@/app/context/CartContext";

interface Props {
  product: Product;
}

export default function AddToCartButton({ product }: Props) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="
            mt-8
            bg-black
            text-white
            px-8
            py-3
            rounded-lg
            font-semibold
            hover:bg-yellow-600
            transition
            
            "
    >
      Add To Cart
    </button>
  );
}
