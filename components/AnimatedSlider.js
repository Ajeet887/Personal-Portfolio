"use client";  

import { motion, useAnimation } from "framer-motion";  
import { useEffect, useState } from "react";  

const slides = [  
  {  
    id: 1,  
    title: "Portfolio Website",  
    description: "A personal portfolio website to showcase my skills, projects, and experiences.",  
    technologies: "HTML, CSS, JavaScript, Next.js",  
    image: "/image1.jpg", // Replace with your actual image path  
  },  
  {  
    id: 2,  
    title: "Another Project",  
    description: "A brief description of the second project.",  
    technologies: "React, Node.js, Express",  
    image: "/image2.jpg", // Replace with your actual image path  
  },  
  {  
    id: 3,  
    title: "Yet Another Project",  
    description: "A brief description of the third project.",  
    technologies: "Python, Django, PostgreSQL",  
    image: "/image3.jpg", // Replace with your actual image path  
  },  
];  

export default function AnimatedSlider() {  
  const [currentSlide, setCurrentSlide] = useState(0);  
  const controls = useAnimation();  

  useEffect(() => {  
    controls.start({  
      x: -currentSlide * 100 + "%",  
      transition: { type: "spring", stiffness: 300, damping: 30 },  
    });  
  }, [currentSlide, controls]);  

  const nextSlide = () => {  
    setCurrentSlide((prev) => (prev + 1) % slides.length);  
  };  

  const prevSlide = () => {  
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);  
  };  

  return (  
    <div className="relative w-full h-[400px] overflow-hidden">  
      <motion.div  
        className="flex w-full h-full"  
        animate={controls}  
        style={{ width: `${slides.length * 100}%` }}  
      >  
        {slides.map((slide) => (  
          <div  
            key={slide.id}  
            className="w-full h-full flex-shrink-0 flex items-center justify-center"  
            style={{  
              backgroundImage: `url(${slide.image})`,  
              backgroundSize: "cover",  
              backgroundPosition: "center",  
            }}  
          >  
            <div className="bg-black bg-opacity-50 p-4 rounded text-white text-center">  
              <h2 className="text-3xl font-bold mb-2">{slide.title}</h2>  
              <p className="text-lg mb-4">{slide.description}</p>  
              <p className="text-sm">{slide.technologies}</p>  
            </div>  
          </div>  
        ))}  
      </motion.div>  

      <button  
        onClick={prevSlide}  
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"  
      >  
        {"<"}  
      </button>  
      <button  
        onClick={nextSlide}  
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"  
      >  
        {">"}  
      </button>  
    </div>  
  );  
}  