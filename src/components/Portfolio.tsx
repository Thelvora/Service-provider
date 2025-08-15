'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { FaPlay } from 'react-icons/fa';

const Portfolio = () => {
  // Placeholder for images and videos
  const portfolioItems = [
    { type: 'image', src: 'https://via.placeholder.com/400x300.png?text=Solar+Installation', title: 'Solar Panel Installation', description: 'Residential solar panel setup.' },
    { type: 'video', src: 'https://via.placeholder.com/400x300.png?text=Commercial+Wiring', title: 'Commercial Wiring', description: 'Complete wiring for a new office building.' },
    { type: 'image', src: 'https://via.placeholder.com/400x300.png?text=House+Wiring', title: 'House Wiring', description: 'Full electrical wiring for a new home.' },
    { type: 'image', src: 'https://via.placeholder.com/400x300.png?text=Generator+Setup', title: 'Generator Setup', description: 'Installation of a backup generator.' },
    { type: 'video', src: 'https://via.placeholder.com/400x300.png?text=LED+Lighting+Upgrade', title: 'LED Lighting Upgrade', description: 'Upgrading office lighting to energy-efficient LEDs.' },
    { type: 'image', src: 'https://via.placeholder.com/400x300.png?text=Electrical+Maintenance', title: 'Electrical Maintenance', description: 'Routine maintenance for an industrial client.' },
    { type: 'image', src: 'https://via.placeholder.com/400x300.png?text=Security+System+Install', title: 'Security System Install', description: 'Installation of a complete security system.' },
    { type: 'video', src: 'https://via.placeholder.com/400x300.png?text=Panel+Upgrade', title: 'Electrical Panel Upgrade', description: 'Upgrading a home electrical panel.' },
  ];

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  return (
    <section id="portfolio" className="py-20 bg-gray-100">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">Our Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={cardVariants}
              className="bg-white rounded-lg shadow-lg overflow-hidden group"
            >
              <div className="relative">
                <img src={item.src} alt={item.title} className="w-full h-48 object-cover" />
                {item.type === 'video' && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <FaPlay className="text-white text-4xl" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-700">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-12">
          <button className="bg-blue-500 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-600 transition-colors">
            Load More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
