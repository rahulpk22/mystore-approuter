export default function ContactPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-mist-600 text-4xl font-bold mb-8">Contact Us</h1>

      <form className="space-y-6">
        <div>
          <label className="block mb-2 font-semibold">Full Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">Subject</label>

          <input
            type="text"
            placeholder="Subject"
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">Message</label>

          <textarea
            rows={5}
            placeholder="Write your message"
            className="w-full border rounded-lg p-3"
          ></textarea>
        </div>

        <button className="bg-mist-600 text-white px-8 py-3 rounded-lg hover:bg-yellow-700">
          Send Message
        </button>
      </form>
    </section>
  );
}
