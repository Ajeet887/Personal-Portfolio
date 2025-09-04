"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useInView } from "react-intersection-observer";

const About = () => {
  const { ref: aboutRef, inView: aboutInView } = useInView({
    threshold: 0.3,
    triggerOnce: false,
  });

  return (
    <section ref={aboutRef} id="about" className="h-screen bg-transparent text-white mx-8 flex flex-col justify-center overflow-hidden">
      <motion.h1 
        className="font-title uppercase sm:text-4xl text-[24px] text-white mb-4"
        initial={{ opacity: 0, y: -50 }}
        animate={aboutInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      >
        About Me
      </motion.h1>
      <div className="max-w-6xl w-full mx-auto">
        
        
        <div className="grid lg:grid-cols-2 gap-4 items-start">
          {/* Left Column - Main Content */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -100 }}
            animate={aboutInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h2 
              className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={aboutInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Get to Know Me
            </motion.h2>
            
            <motion.p
              className="text-gray-300 text-sm leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={aboutInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Hi there! I'm <span className="text-green-400 font-semibold">Ajeet Prajapat</span>, 
              currently pursuing my BTech in Computer Science. My journey in programming 
              started with C++ and has since expanded to JavaScript, Java, and Python.
            </motion.p>
            
            <motion.p
              className="text-gray-300 text-sm leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={aboutInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              I am driven by a desire to solve complex problems and create impactful 
              software solutions. When I'm not coding, you can find me playing cricket, 
              table tennis, or singing my heart out.
            </motion.p>
            
            {/* Skills Section */}
            <motion.div
              className="mt-4"
              initial={{ opacity: 0, y: 30 }}
              animate={aboutInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <h3 className="text-lg font-semibold text-green-400 mb-3">Skills</h3>
              
              <div className="space-y-2">
                {[
                  { category: "Programming Languages", skills: ["C++", "C", "Java", "Python", "JavaScript"] },
                  { category: "Web Technologies", skills: ["React", "Node.js", "Bootstrap", "HTML/CSS"] },
                  { category: "Databases", skills: ["MongoDB", "DBMS"] },
                  { category: "Version Control", skills: ["Git", "GitHub"] },
                  { category: "Computer Science", skills: ["OOPs", "Data Structures", "Algorithms", "OS", "CN", "Problem Solving"] }
                ].map((skillGroup, groupIndex) => (
                  <motion.div
                    key={skillGroup.category}
                    initial={{ opacity: 0, x: -20 }}
                    animate={aboutInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1.2 + groupIndex * 0.2 }}
                  >
                    <h4 className="text-sm font-medium text-white mb-2">{skillGroup.category}:</h4>
                    <div className="flex flex-wrap gap-1">
                      {skillGroup.skills.map((skill, skillIndex) => (
                        <motion.span
                          key={skill}
                          className="px-2 py-1 bg-gray-700/50 border border-gray-600/50 rounded-lg text-gray-300 text-xs font-medium"
                          initial={{ opacity: 0, scale: 0 }}
                          animate={aboutInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ duration: 0.4, delay: 1.4 + groupIndex * 0.2 + skillIndex * 0.1 }}
                          whileHover={{ 
                            scale: 1.05, 
                            backgroundColor: "rgba(34, 197, 94, 0.2)",
                            borderColor: "rgba(34, 197, 94, 0.5)",
                            color: "#4ade80"
                          }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
            
          
          {/* Right Column - Contact & Links */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 100 }}
            animate={aboutInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div
              className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/50"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={aboutInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              whileHover={{ scale: 1.02, borderColor: "rgba(34, 197, 94, 0.5)" }}
            >
              <h3 className="text-lg font-semibold mb-3 text-center text-white">
                Let's Connect
              </h3>
              
              <div className="space-y-2">
                <motion.div
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-700/30 transition-colors"
                  initial={{ opacity: 0, x: 20 }}
                  animate={aboutInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1 }}
                  whileHover={{ x: 5 }}
                >
                  <span className="text-green-400 font-medium text-sm">Email:</span>
                  <span className="text-blue-400 text-sm">prajapatajeet22@gmail.com</span>
                </motion.div>
                
                <motion.div
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-700/30 transition-colors"
                  initial={{ opacity: 0, x: 20 }}
                  animate={aboutInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  whileHover={{ x: 5 }}
                >
                  <span className="text-green-400 font-medium text-sm">LinkedIn:</span>
                  <Link href="https://www.linkedin.com/in/ajeet112" className="text-blue-400 hover:text-blue-300 transition-colors text-sm">
                    Connect with me
                  </Link>
                </motion.div>
                
                <motion.div
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-700/30 transition-colors"
                  initial={{ opacity: 0, x: 20 }}
                  animate={aboutInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1.4 }}
                  whileHover={{ x: 5 }}
                >
                  <span className="text-green-400 font-medium text-sm">GitHub:</span>
                  <Link href="https://github.com/Ajeet887" className="text-blue-400 hover:text-blue-300 transition-colors text-sm">
                    View my projects
                  </Link>
                </motion.div>
              </div>
            </motion.div>
            
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={aboutInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.6 }}
            >
              <p className="text-gray-400 italic text-sm">
                "Let's connect and create something amazing together!"
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;