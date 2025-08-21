import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingCart, 
  Heart, 
  GraduationCap, 
  Briefcase, 
  Home, 
  Utensils,
  Camera,
  Gamepad2,
  Car,
  Plane,
  Building,
  Palette
} from 'lucide-react';

const Categories = () => {
  const sectors = [
    { icon: ShoppingCart, name: 'E-commerce & Retail', description: 'Online stores, marketplaces, inventory systems', gradient: 'from-green-400 to-blue-500' },
    { icon: Heart, name: 'Healthcare & Wellness', description: 'Medical apps, fitness trackers, telehealth platforms', gradient: 'from-red-400 to-pink-500' },
    { icon: GraduationCap, name: 'Education & E-learning', description: 'Learning platforms, course management, student portals', gradient: 'from-yellow-400 to-orange-500' },
    { icon: Briefcase, name: 'Business & Finance', description: 'CRM systems, accounting tools, financial dashboards', gradient: 'from-purple-400 to-indigo-500' },
    { icon: Home, name: 'Real Estate', description: 'Property listings, virtual tours, management systems', gradient: 'from-teal-400 to-green-500' },
    { icon: Utensils, name: 'Food & Restaurant', description: 'Ordering systems, delivery apps, reservation platforms', gradient: 'from-orange-400 to-red-500' },
    { icon: Camera, name: 'Media & Entertainment', description: 'Streaming platforms, photo galleries, content management', gradient: 'from-pink-400 to-purple-500' },
    { icon: Gamepad2, name: 'Gaming & Interactive', description: 'Mobile games, interactive experiences, tournaments', gradient: 'from-indigo-400 to-blue-500' },
    { icon: Car, name: 'Automotive', description: 'Car dealerships, service booking, fleet management', gradient: 'from-gray-400 to-blue-500' },
    { icon: Plane, name: 'Travel & Tourism', description: 'Booking platforms, travel guides, itinerary planners', gradient: 'from-cyan-400 to-teal-500' },
    { icon: Building, name: 'Corporate & Enterprise', description: 'Company websites, intranets, business applications', gradient: 'from-slate-400 to-gray-600' },
    { icon: Palette, name: 'Creative & Design', description: 'Portfolio sites, design agencies, art galleries', gradient: 'from-rose-400 to-pink-500' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Industries I Serve
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From startups to enterprises, I create tailored solutions for every sector
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sectors.map((sector, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-100"
            >
              <div className={`w-14 h-14 bg-gradient-to-r ${sector.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <sector.icon className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors">
                {sector.name}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {sector.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;