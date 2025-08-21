import { motion } from "framer-motion";

const WebServices = () => {
  const services = [
    {
      title: "React / Next.js Websites",
      description:
        "High-performance modern websites and web apps using React and Next.js.",
      price: "₹80,000 – ₹2,50,000",
      features: [
        "SEO Optimized",
        "Fast & Scalable",
        "SSR & SSG for performance",
      ],
    },
    {
      title: "WordPress Development",
      description:
        "Custom WordPress websites and blogs with themes, plugins, and WooCommerce.",
      price: "₹50,000 – ₹1,50,000",
      features: [
        "Custom themes & plugins",
        "WooCommerce for eCommerce",
        "Easy to manage CMS",
      ],
    },
    {
      title: "E-commerce Development",
      description:
        "Complete online store solutions with secure payments and user-friendly experience.",
      price: "₹1,50,000 – ₹5,00,000",
      features: [
        "Custom product catalogs",
        "Payment gateway integration",
        "Scalable for large stores",
      ],
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent"
        >
          Website Development Pricing
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition"
            >
              <h3 className="text-2xl font-bold mb-3 text-gray-800">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <p className="text-xl font-semibold text-blue-600 mb-4">
                {service.price}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="text-gray-700 text-sm">✔ {feature}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WebServices;
