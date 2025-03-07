// components/Cards.js

import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

const services = [
  {
    id: 1,
    title: "Software Development",
    description: "Crafting tailored software solutions to meet unique business needs, ensuring optimal performance and scalability.",
  },
  {
    id: 2,
    title: "Web Development",
    description: "Building responsive, user-friendly websites using modern technologies like HTML, CSS, JavaScript, and frameworks such as React.",
  },
  {
    id: 3,
    title: "Cloud Services",
    description: "Leveraging cloud platforms like AWS, Azure, and Google Cloud to deploy, manage, and scale applications effectively.",
  },
  {
    id: 4,
    title: "Software Maintenance and Support",
    description: "Providing ongoing maintenance, updates, and support to ensure software remains secure and functional.",
  },
];

const Cards = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % services.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + services.length) % services.length);
  };

  return (
    <div className="relative w-full max-w-lg mx-auto mt-8">
      <div className="flex justify-center overflow-hidden">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            className={`flex-shrink-0 w-full p-6 bg-gray-800 rounded-lg shadow-lg transition-transform duration-500 ${
              index === currentIndex ? "block" : "hidden"
            }`}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: index === currentIndex ? 1 : 0, x: index === currentIndex ? 0 : 100 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="flex text-3xl justify-between">
              <span className="text-green-500 font-num">{`0${service.id}`}</span>
              <FaArrowRight className="text-green-500" />
            </h1>
            <h1 className="font-title mt-4 text-green-500 text-2xl border-b-2 pb-2 border-[#726D6D]">
              {service.title}
            </h1>
            <p className="text-[#ffffffa4] text-sm mt-4">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
      <div className="absolute top-1/2 left-0 transform -translate-y-1/2">
        <button onClick={prevSlide} className="bg-green-500 text-white p-2 rounded-full">
          Prev
        </button>
      </div>
      <div className="absolute top-1/2 right-0 transform -translate-y-1/2">
        <button onClick={nextSlide} className="bg-green-500 text-white p-2 rounded-full">
          Next
        </button>
      </div>
    </div>
  );
};

export default Cards;
