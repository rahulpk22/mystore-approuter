export default function AboutPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">

      <h1 className="text-mist-600 text-4xl font-bold mb-6">
        About Us
      </h1>

      <p className="text-lg leading-8 text-gray-700">
        Welcome to our E-Commerce Store. We provide high-quality
        products at affordable prices. Our mission is to deliver
        the best online shopping experience with secure payment,
        fast delivery, and excellent customer support.
      </p>

      <div className="mt-10 grid md:grid-cols-3 gap-6">

        <div className="border rounded-lg p-6 shadow">
          <h2 className="text-2xl font-semibold mb-3">
            Our Mission
          </h2>

          <p>
            Deliver quality products with exceptional customer service.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow">
          <h2 className="text-2xl font-semibold mb-3">
            Our Vision
          </h2>

          <p>
            Become one of the most trusted online shopping platforms.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow">
          <h2 className="text-2xl font-semibold mb-3">
            Why Choose Us
          </h2>

          <p>
            Quality products, secure shopping, easy returns, and fast delivery.
          </p>
        </div>

      </div>

    </section>
  );
}