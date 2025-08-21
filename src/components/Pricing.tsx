import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Zap, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';


const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      icon: Zap,
      price: '₹25,000',
      description: 'Perfect for small businesses and startups',
      features: [
        'Responsive website or basic mobile app',
        'Up to 5 pages/screens',
        'Contact form integration',
        'SEO optimization',
        '1 month support',
        'Source code included'
      ],
      gradient: 'from-blue-500 to-teal-500',
      popular: false
    },
    {
      name: 'Professional',
      icon: Star,
      price: '₹75,000',
      description: 'Most popular for growing businesses',
      features: [
        'Advanced website or mobile app',
        'Up to 15 pages/screens',
        'Database integration',
        'User authentication',
        'Payment integration',
        'Admin dashboard',
        '3 months support',
        'Source code included'
      ],
      gradient: 'from-purple-500 to-pink-500',
      popular: true
    },
    {
      name: 'Enterprise',
      icon: Crown,
      price: '₹1,50,000',
      description: 'Full-scale solutions for large organizations',
      features: [
        'Complex web application or mobile app',
        'Unlimited pages/screens',
        'Advanced integrations',
        'Multi-user roles',
        'Analytics & reporting',
        'API development',
        'Custom features',
        '6 months support',
        'Priority support',
        'Source code included'
      ],
      gradient: 'from-orange-500 to-red-500',
      popular: false
    }
  ];

  const paymentMethods = [
    { name: 'UPI Apps', methods: ['Google Pay', 'PhonePe', 'Paytm', 'BHIM UPI'] },
    { name: 'Net Banking', methods: ['All Major Banks', 'HDFC', 'SBI', 'ICICI', 'Axis'] },
    { name: 'Cards', methods: ['Visa', 'Mastercard', 'RuPay', 'American Express'] },
    { name: 'Digital Wallets', methods: ['Paytm Wallet', 'Amazon Pay', 'Mobikwik'] }
  ];
  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Transparent Pricing
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect package for your project. All prices include design, development, and deployment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border ${
                plan.popular ? 'border-purple-200 ring-4 ring-purple-100' : 'border-gray-100'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              <div className={`w-16 h-16 bg-gradient-to-r ${plan.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                <plan.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-2">{plan.name}</h3>
              <p className="text-gray-600 mb-6">{plan.description}</p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-800">{plan.price}</span>
                <span className="text-gray-600 ml-2">per project</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <div className={`w-5 h-5 bg-gradient-to-r ${plan.gradient} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link 
                to="/signup"
                className={`w-full block text-center py-4 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-8">
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Secure Payment Methods
            </span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {paymentMethods.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/30 hover:bg-white/90 transition-all duration-300"
              >
                <h4 className="font-semibold text-gray-800 mb-3">{category.name}</h4>
                <ul className="space-y-1">
                  {category.methods.map((method, methodIndex) => (
                    <li key={methodIndex} className="text-sm text-gray-600">
                      {method}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl p-6 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">50% advance payment</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">50% on project completion</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">Secure & encrypted transactions</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;