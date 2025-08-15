'use client';
import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: "Electrical Materials",
      description: "We supply high-quality, genuine electrical materials for all your project needs, from wiring and cables to fixtures and fittings."
    },
    {
      title: "Electrical Works",
      description: "Our certified electricians handle all types of electrical works, including residential, commercial, and industrial wiring and installations."
    },
    {
      title: "Solar & Equipment Installation",
      description: "Go green with our professional solar panel and inverter installation services. We also install other heavy-duty electrical equipment."
    },
    {
      title: "Consultation & Maintenance",
      description: "We offer expert consultation for your electrical projects and provide routine maintenance to ensure your systems are safe and efficient."
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.5,
      },
    }),
  };

  return (
    <section id="services" className="py-20">
      <div className="container mx-auto text-center px-4">
        <h2 className="text-3xl font-bold mb-10">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="bg-white p-6 rounded-lg shadow-lg text-left"
            >
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
