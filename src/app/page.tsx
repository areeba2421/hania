export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
          Growify
        </h1>
        <p className="text-lg md:text-2xl mb-6">
          Empowering businesses with digital growth strategies 🚀
        </p>
        <button className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform">
          Get Started
        </button>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 md:px-20 text-center">
        <h2 className="text-4xl font-bold mb-12 text-gray-800">Our Services</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Marketing",
              desc: "Boost your reach with smart campaigns.",
              icon: "📢",
            },
            {
              title: "Web Development",
              desc: "Responsive & modern websites for your brand.",
              icon: "💻",
            },
            {
              title: "Consulting",
              desc: "Smart advice to grow your business faster.",
              icon: "📊",
            },
          ].map((service, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-transform"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-r from-indigo-50 to-blue-50 py-20 px-6 md:px-20 text-center">
        <h2 className="text-4xl font-bold mb-12">Why Choose Us?</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="p-6 bg-white rounded-2xl shadow hover:scale-105 transition-transform">
            <h3 className="text-2xl font-semibold mb-2">💡 Innovation</h3>
            <p>Creative solutions for modern challenges.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:scale-105 transition-transform">
            <h3 className="text-2xl font-semibold mb-2">⚡ Speed</h3>
            <p>Fast delivery without compromising quality.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:scale-105 transition-transform">
            <h3 className="text-2xl font-semibold mb-2">🤝 Support</h3>
            <p>24/7 customer support for your success.</p>
          </div>
        </div>
      </section>

      {/* Image CTA Section */}
      <section className="relative py-20">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="Business teamwork"
          className="w-full h-96 object-cover rounded-2xl shadow-xl"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center drop-shadow-lg">
            Building Future Businesses Together ✨
          </h2>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-6 md:px-20 text-center">
        <h2 className="text-4xl font-bold mb-12">Our Pricing Plans</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { title: "Basic", price: "$99", features: ["1 Website", "Email Support", "Basic Analytics"] },
            { title: "Standard", price: "$199", features: ["3 Websites", "Priority Support", "Advanced Analytics"] },
            { title: "Premium", price: "$399", features: ["Unlimited Websites", "24/7 Support", "Full Analytics Suite"] },
          ].map((plan, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-lg hover:scale-105 transition-transform border"
            >
              <h3 className="text-2xl font-bold mb-4">{plan.title}</h3>
              <p className="text-4xl font-extrabold text-blue-600 mb-6">
                {plan.price}
              </p>
              <ul className="space-y-2 text-gray-600 mb-6">
                {plan.features.map((f, j) => (
                  <li key={j}>✅ {f}</li>
                ))}
              </ul>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center py-6 mt-10">
        © 2025 Growify Solutions | Designed with ❤️ using TailwindCSS
      </footer>
    </main>
  );
}
