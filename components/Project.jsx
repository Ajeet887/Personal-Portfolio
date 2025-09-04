"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Project = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    
    // Auto-slide functionality
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % projects.length);
        }, 4000); // Change slide every 4 seconds
        
        return () => clearInterval(interval);
    }, []);
    
    const projects = [
        {
            id: 1,
            title: "Task Management Web App",
            description: "Built a task management system with user authentication and role-based access. Implemented backend with Node.js and Express; used MongoDB for persistent data storage. Features task creation, editing, and deletion with responsive UI.",
            technologies: "Node.js, Express.js, MongoDB, HTML/CSS",
            image: "/profilepic.jpg",
            github: "https://github.com/Ajeet887/TaskManager",
            live: "#"
        },
        {
            id: 2,
            title: "E-Commerce App",
            description: "A full-stack e-commerce application with user authentication.",
            technologies: "React, Node.js, MongoDB, Stripe",
            image: "/profilepic.jpg",
            github: "https://github.com/Ajeet887",
            live: "#"
        },
        {
            id: 3,
            title: "Personal Portfolio Website",
            description: "Created a high-performance portfolio site to showcase technical skills, projects, and resume. Used Next.js for server-side rendering and routing optimization.",
            technologies: "Next.js, HTML/CSS, JavaScript",
            image: "/profilepic.jpg",
            github: "https://github.com/Ajeet887",
            live: "#"
        }
    ];

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % projects.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
    };

    return (
        <div className="relative w-full mx-auto mt-8 px-8">
            <div className="relative sm:h-[30rem] h-[35rem] overflow-hidden rounded-lg bg-gray-800 shadow-2xl px-12 py-8">
                {/* Navigation Arrow - Right side only */}
                <motion.button
                    onClick={nextSlide}
                    whileHover={{ scale: 1.1, x: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute -right-12 top-1/2 -translate-y-1/2 bg-green-500 hover:bg-green-600 text-white p-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl z-10"
                >
                    <motion.svg 
                        width="24" 
                        height="24" 
                        viewBox="0 0 24 24" 
                        fill="none"
                        animate={{ x: [0, 3, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <path 
                            d="M9 18L15 12L9 6" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                        />
                    </motion.svg>
                </motion.button>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 300 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -300 }}
                        transition={{ duration: 0.5 }}
                        className="h-full flex sm:flex-row flex-col items-center"
                    >
                        <div className="w-full text-white">
                            <span className="text-green-500 font-num sm:text-6xl text-4xl font-bold">
                                {String(projects[currentIndex].id).padStart(2, '0')}
                            </span>
                            <h2 className="sm:text-5xl text-3xl font-title text-green-500 sm:mt-6 mt-4 sm:mb-6 mb-4">
                                {projects[currentIndex].title}
                            </h2>
                            <p className="text-gray-300 sm:mb-6 mb-4 leading-relaxed sm:text-xl text-lg">
                                {projects[currentIndex].description}
                            </p>
                            <div className="sm:mb-8 mb-6">
                                <span className="sm:text-lg text-base text-gray-400">
                                    {projects[currentIndex].technologies}
                                </span>
                            </div>
                            <div className="flex gap-4">
                                <a 
                                    href={projects[currentIndex].github}
                                    className="sm:px-6 px-4 sm:py-3 py-2 border border-green-500 text-green-500 rounded hover:bg-green-500 hover:text-black transition-colors sm:text-lg text-base"
                                >
                                    GitHub
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
            
            {/* Dots Indicator */}
            <div className="flex justify-center mt-4 gap-2">
                {projects.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            index === currentIndex ? 'bg-green-500 scale-125' : 'bg-gray-600 hover:bg-gray-500'
                        }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default Project;
