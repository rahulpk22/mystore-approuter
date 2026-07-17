"use client";

import Image from "next/image";
import { useCart } from "@/app/context/CartContext";

export default function CartPage() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * (item.quantity ?? 1),
    0
  );

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h1 className=" text-mist-600 text-4xl font-bold mb-8">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <h2 className="text-xl text-mist-600">Your cart is empty</h2>
      ) : (
        <>
          {cartItems.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-6 border rounded-lg p-5 mb-5 shadow"
            >
              {/* Product Image */}
              <div>
                <Image
                  src={product.image}
                  alt={product.title}
                  width={100}
                  height={100}
                  className="object-contain"
                />
              </div>

              {/* Product Details */}
              <div className="flex-1">
                <h2 className="text-lg font-bold">{product.title}</h2>

                <p className="text-yellow-600 font-bold mt-2">
                  ${product.price}
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={() => decreaseQuantity(product.id)}
                    className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                  >
                    -
                  </button>

                  <span className="text-lg font-bold">
                    {product.quantity}
                  </span>

                  <button
                    onClick={() => increaseQuantity(product.id)}
                    className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    +
                  </button>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-yellow-600"
                >
                  Remove
                </button>
              </div>

              {/* Item Total */}
              <div className="text-right">
                <p className="font-semibold text-lg">
                  $
                  {(product.price * (product.quantity ?? 1)).toFixed(2)}
                </p>
              </div>
            </div>
          ))}

          {/* Cart Total */}
          <div className="mt-8 border-t pt-6 text-right">
            <h2 className="text-3xl font-bold">
              Total: ${totalPrice.toFixed(2)}
            </h2>

            <button className="mt-5 bg-mist-600 text-white px-8 py-3 rounded-lg hover:bg-yellow-500">
              Checkout
            </button>
          </div>
        </>
      )}
    </section>
  );
}