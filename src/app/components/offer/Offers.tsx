import Image from "next/image";

const offers = [
  {
    id: 1,
    title: "Free Shipping",
    description: "Get free shipping on orders above $50",
    image: "/images/Free Shipping.jpg",
  },

  {
    id: 2,
    title: "30% Discount",
    description: "Enjoy special weekend discount offers",
    image: "/images/discount.jpg",
  },

  {
    id: 3,
    title: "Easy Returns",
    description: "Return products easily within 7 days",
    image: "/images/returns.jpg",
  },
];

export default function Offers() {
  return (
    <section className="py-14 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-mist-600">Special Offers</h2>

          <button className="text-yellow-600 font-semibold">View All</button>
        </div>

        {/* Offer Cards */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="
                bg-white
                rounded-xl
                shadow-md
                overflow-hidden
                hover:shadow-xl
                transition
                duration-300
              "
            >
              {/* Offer Image */}

              <div className="relative h-48 w-full">
                <Image
                  src={offer.image}
                  alt={offer.title}
                  fill
                  className="
                    object-cover
                  "
                />
              </div>

              {/* Content */}

              <div className="p-6">
                <h3
                  className="
                  text-xl
                  font-bold
                  mb-3
                "
                >
                  {offer.title}
                </h3>

                <p
                  className="
                  text-gray-600
                "
                >
                  {offer.description}
                </p>

                <button
                  className="
                    mt-5
                    bg-yellow-600
                    text-white
                    px-5
                    py-2
                    rounded-lg
                    hover:bg-gray-600
                  "
                >
                  Shop Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
