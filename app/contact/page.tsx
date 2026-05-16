export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Contact Us</h1>
      <p className="text-gray-500 mb-8">We&apos;re here to help. Reach out anytime!</p>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            placeholder="Your name"
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            placeholder="your@email.com"
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
          <textarea
            rows={4}
            placeholder="How can we help you?"
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-600 resize-none"
          />
        </div>
        <button className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold transition">
          Send Message
        </button>
      </div>

      <div className="mt-8 text-center text-gray-500 text-sm space-y-1">
        <p>📧 support@pharmacare.com</p>
        <p>📞 +20 100 000 0000</p>
        <p>🕐 Available 24/7</p>
      </div>
    </div>
  );
}
