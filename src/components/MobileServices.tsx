import { motion } from "framer-motion";

const MobileServices = () => {
  const services = [
    {
      title: "React Native Development",
      description:
        "Cross-platform apps for Android and iOS with one codebase, faster development, and reduced cost.",
      price: "₹40,000 – ₹1,20,000",
      features: [
        "Single codebase for iOS & Android",
        "Native-like performance",
        "Faster development cycle",
      ],
    },
    {
      title: "Flutter Development",
      description:
        "Beautiful UI with Google’s Flutter framework, high-performance cross-platform apps.",
      price: "₹35,000 – ₹1,00,000",
      features: [
        "Custom UI with Material & Cupertino widgets",
        "Cross-platform efficiency",
        "Hot reload for fast iteration",
      ],
    },
    {
      title: "Native iOS/Android",
      description:
        "High-performance apps built specifically for iOS or Android platforms with maximum efficiency.",
      price: "₹80,000 – ₹2,00,000",
      features: [
        "Swift / Kotlin development",
        "Full native APIs",
        "Best performance and security",
      ],
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
        >
          Mobile App Development Pricing
        </motion.h2>
        <p className="text-center text-gray-600 mb-12">
          Transparent one-time development cost. <span className="font-semibold text-red-500">Maintenance or ongoing support is not included.</span>
        </p>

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
              <p className="text-xl font-semibold text-purple-600 mb-4">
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

export default MobileServices;
