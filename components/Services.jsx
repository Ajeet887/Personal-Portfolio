import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { motion, useAnimation } from "framer-motion";
import Cards from "./Cards";
import { useInView } from "react-intersection-observer";

const Services = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const controls = useAnimation();
  const { ref, inView } = useInView({
    threshold: 0.2, // Trigger when 20% of the component is in view
    triggerOnce: true,
  });

  if (inView) {
    controls.start("visible");
  }

  return (
    <div ref={ref}>
      <h1 className="font-title uppercase sm:text-5xl text-[30px] text-white">
        Services
      </h1>
      {/* Desktop View */}
      <div className="md:flex hidden flex-wrap xl:justify-between justify-center items-center mx-4 my-10">
        {[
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
        ].map((service, index) => (
          <motion.div
            key={service.id}
            className={`w-[550px] my-8 p-6 rounded-lg shadow-lg h-[300px] bg-gray-800 ${hoveredIndex === index ? " text-white" : " text-black"}`}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            initial={{ opacity: 0, y: 50 }}
            animate={controls}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0 },
            }}
            whileHover={{ scale: 1.1, rotateY: 15 }}
            transition={{ type: "spring", stiffness: 300, duration: 0.3, delay: index * 0.1 }}
          >
            <h1 className="flex sm:text-5xl text-3xl justify-between">
              <span className={`font-num ${hoveredIndex === index ? "text-white" : "text-green-500"}`}>{`0${service.id}`}</span>
              <motion.div
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 300, duration: 0.3 }}
              >
                <FaArrowRight className={`${hoveredIndex === index ? "text-white" : "text-green-500"}`} />
              </motion.div>
            </h1>
            <h1 className={`font-title mt-9 ${hoveredIndex === index ? "text-white" : "text-green-500"} sm:text-4xl text-2xl border-b-2 pb-4 ${hoveredIndex === index ? "border-white" : "border-[#726D6D]"}`}>
              {service.title}
            </h1>
            <p className={`${hoveredIndex === index ? "text-white" : "text-gray-600"} sm:text-md text-sm mt-6`}>
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Mobile View */}
      <div className="md:hidden flex flex-col items-center mx-4">
        <Cards />
      </div>
    </div>
  );
};

export default Services;
