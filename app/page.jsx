"use client"; // Ensure this component is client-side rendered

import { motion } from "framer-motion";
import Link from "next/link";
import { FaDownload, FaGithub } from "react-icons/fa";
import { FiLinkedin } from "react-icons/fi";
import { RiInstagramFill } from "react-icons/ri";
import BackgroundAnimation from "@/components/BackgroundAnimation";
import { useInView } from "react-intersection-observer";
import Project from "@/components/Project";
import { useState, useEffect } from "react";

const downloadButton = {
  hover: {
    scale: 1.1,
    textShadow: "0px 0px 0px rgb(255,255,255)",
    boxShadow: "0px 0px 0px rgb(255,255,255)",
    borderColor: "white",
    color: "white",
    transition: {
      yoyo: Infinity,
    },
  },
  visible: {
    borderColor: "green",
    transition: { type: "spring", stiffness: 200, duration: 1.5 },
  },
};

export default function Home() {
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            window.history.replaceState(null, '', `#${id}`);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const { ref, inView } = useInView({
    threshold: 0.2, // Trigger when 20% of the component is in view
    triggerOnce: true,
  });

  const { ref: aboutRef, inView: aboutInView } = useInView({
    threshold: 0.3,
    triggerOnce: false, // Allow re-triggering
  });

  const { ref: contactRef, inView: contactInView } = useInView({
    threshold: 0.5,
    triggerOnce: false,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://formspree.io/f/xnnbozoe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message
        })
      });
      
      if (response.ok) {
        alert('Message sent successfully!');
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to send message. Please try again.');
    }
  };

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/My_CV.pdf';
    link.download = 'Ajeet_Prajapat_CV.pdf';
    link.click();
  };

  return (
    <div>
      <section id="home" className="relative flex justify-between h-screen items-center mx-8 overflow-hidden">
        <BackgroundAnimation />
        <div>
          <span className="text-white sm:text-xl text-sm">
            Welcome To My Portfolio
          </span>
          <h1 className="sm:text-7xl text-3xl font-heading sm:leading-[90px] leading-[30px] tracking-wide font-semibold text-white sm:mt-3 mt-2 sm:mb-7 mb-3">
            Hello I'm <br />
            <span className="text-green-500">Ajeet Prajapat</span>
          </h1>
          <p className="text-[#9CA29D] sm:text-sm text-[6.5px] font-bold sm:w-[650px] w-[300px] leading-[20px]">
            a BTech 3rd year Computer Science student with a passion for coding
            and developing innovative solutions. I aspire to become a skilled
            software engineer and am excited to share my journey and projects
            with you.
          </p>
          <div className="flex sm:gap-10 gap-4 text-green-500 sm:mt-16 mt-8 items-center overflow-hidden">
            <div className="p-2">
              <motion.button
                variants={downloadButton}
                whileHover="hover"
                animate="visible"
                onClick={handleDownloadCV}
                className="flex sm:text-xl text-[8px] gap-2 border-2 py-2 sm:px-8 px-4 border-green-500 text-green-500 rounded-3xl"
              >
                Download CV
                <FaDownload />
              </motion.button>
            </div>
            <Link href="https://github.com/Ajeet887">
              <motion.div
                variants={downloadButton}
                whileHover="hover"
                animate="visible"
              >
                <FaGithub className="sm:text-3xl text-md" />
              </motion.div>
            </Link>
            <Link href="https://www.linkedin.com/in/ajeet112">
              <motion.div
                variants={downloadButton}
                whileHover="hover"
                animate="visible"
              >
                <FiLinkedin className="sm:text-3xl text-md" />
              </motion.div>
            </Link>
            <Link href="/">
              <motion.div
                variants={downloadButton}
                whileHover="hover"
                animate="visible"
              >
                <RiInstagramFill className="sm:text-3xl text-md" />
              </motion.div>
            </Link>
          </div>
        </div>
        <div className="sm:mr-16 mr-2 w-[300px] sm:min-w-[400px] min-w-[200px] relative">
          {/* Glowing Ring Effect */}
          <motion.div 
            className="absolute inset-0 rounded-full border-4 border-green-400/50"
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              rotate: { duration: 8, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
          />
          
          {/* Floating Particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-green-400 rounded-full"
              style={{
                top: `${20 + i * 10}%`,
                left: `${15 + i * 12}%`
              }}
              animate={{
                y: [-10, 10, -10],
                x: [-5, 5, -5],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3
              }}
            />
          ))}
          
          <motion.img
            src="/profilepic2.jpg"
            className="rounded-full relative z-10 shadow-2xl shadow-green-500/20"
            alt="Profile Photo"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </section>
      
      
      <section id="projects" className="h-screen mx-8 flex flex-col justify-center overflow-hidden">
        <h1 className="font-title uppercase sm:text-5xl text-[30px] text-white mb-8 text-center">
          Projects
        </h1>
        <Project />
      </section>

      {/* Enhanced About Me Section */}
      <section ref={aboutRef} id="about" className="h-screen bg-transparent text-white mx-8 flex flex-col justify-center overflow-hidden py-4">
        <motion.h1 
          className="font-title uppercase sm:text-5xl text-[30px] text-white mb-2 text-center"
          initial={{ opacity: 0, y: -50 }}
          animate={aboutInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
        >
          About Me
        </motion.h1>
        <div className="max-w-6xl w-full mx-auto flex-1 flex items-center">
          <motion.div
            className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 backdrop-blur-sm rounded-3xl p-6 border border-gray-700/30 shadow-2xl w-full"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={aboutInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.01, borderColor: "rgba(34, 197, 94, 0.4)" }}
          >
            <motion.h2 
              className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent text-center mb-4"
              initial={{ opacity: 0, y: -30 }}
              animate={aboutInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Get to Know Me
            </motion.h2>
            
            <div className="grid lg:grid-cols-2 gap-6 items-start">
              {/* Left Column - Description */}
              <motion.div
                className="space-y-4 text-center"
                initial={{ opacity: 0, x: -50 }}
                animate={aboutInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <motion.p
                  className="text-gray-300 text-base leading-relaxed text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={aboutInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  Motivated and detail-oriented <span className="text-green-400 font-semibold">B.Tech Computer Science</span> student 
                  with a strong foundation in data structures, algorithms, and web development. 
                  Passionate about problem-solving and competitive programming, with hands-on 
                  experience in building responsive and efficient web applications using 
                  <span className="text-blue-400 font-medium"> React</span>, 
                  <span className="text-green-400 font-medium"> Node.js</span>, and 
                  <span className="text-purple-400 font-medium"> Bootstrap</span>.
                </motion.p>
                
                <motion.p
                  className="text-gray-300 text-base leading-relaxed text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={aboutInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1 }}
                >
                  Strong understanding of software development principles and committed to 
                  continuous learning and growth in the field of 
                  <span className="text-green-400 font-semibold"> software engineering</span>.
                </motion.p>
                
                {/* Interests/Hobbies */}
                <motion.div
                  className="mt-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={aboutInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1.2 }}
                >
                  <h4 className="text-base font-semibold text-blue-400 mb-2">Beyond Coding</h4>
                  <div className="flex flex-wrap gap-3">
                    {["🏏 Cricket", "🏓 Table Tennis", "🎤 Singing", "💻 Competitive Programming", "📚 Learning"].map((hobby, index) => (
                      <motion.span
                        key={hobby}
                        className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-full text-sm text-gray-300 font-medium"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={aboutInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ duration: 0.4, delay: 1.4 + index * 0.1 }}
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.3)" }}
                      >
                        {hobby}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
              
              {/* Right Column - Skills */}
              <motion.div
                className="space-y-4"
                initial={{ opacity: 0, x: 50 }}
                animate={aboutInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <h3 className="text-lg font-semibold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent text-center mb-3">Technical Skills</h3>
                
                <div className="space-y-3">
                  {[
                    { category: "Programming Languages", skills: ["C++", "C", "Java", "Python", "JavaScript"], color: "from-green-400 to-blue-500" },
                    { category: "Web Technologies", skills: ["React", "Node.js", "Bootstrap", "HTML/CSS"], color: "from-blue-400 to-purple-500" },
                    { category: "Databases", skills: ["MongoDB", "DBMS"], color: "from-purple-400 to-pink-500" },
                    { category: "Version Control", skills: ["Git", "GitHub"], color: "from-pink-400 to-red-500" },
                    { category: "Computer Science", skills: ["OOPs", "Data Structures", "Algorithms", "OS", "CN", "Problem Solving"], color: "from-yellow-400 to-orange-500" }
                  ].map((skillGroup, groupIndex) => (
                    <motion.div
                      key={skillGroup.category}
                      className="bg-gray-700/20 rounded-xl p-4 border border-gray-600/30"
                      initial={{ opacity: 0, y: 20 }}
                      animate={aboutInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.6, delay: 1 + groupIndex * 0.1 }}
                      whileHover={{ scale: 1.02, borderColor: "rgba(34, 197, 94, 0.4)" }}
                    >
                      <h4 className={`text-sm font-semibold mb-3 bg-gradient-to-r ${skillGroup.color} bg-clip-text text-transparent`}>
                        {skillGroup.category}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {skillGroup.skills.map((skill, skillIndex) => (
                          <motion.span
                            key={skill}
                            className="px-3 py-1.5 bg-gray-600/40 border border-gray-500/40 rounded-lg text-gray-300 text-xs font-medium"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={aboutInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.3, delay: 1.2 + groupIndex * 0.1 + skillIndex * 0.05 }}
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
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} id="contact" className="h-screen bg-transparent text-white mx-8 flex items-center justify-center overflow-hidden">
        <div className="max-w-6xl w-full">
          <motion.h1 
            className="font-title uppercase sm:text-5xl text-[30px] text-white text-center mb-16"
            initial={{ opacity: 0, y: -50 }}
            animate={contactInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          >
            Contact Me
          </motion.h1>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Let's Connect Section */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, x: -100 }}
              animate={contactInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                className="bg-gradient-to-br from-green-500/20 to-blue-500/20 backdrop-blur-sm rounded-3xl p-6 border border-green-500/30 h-full"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={contactInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{ scale: 1.02, borderColor: "rgba(34, 197, 94, 0.6)" }}
              >
                <h3 className="text-2xl font-bold text-center text-green-400 mb-8">
                  Let's Connect
                </h3>
                
                <div className="space-y-4">
                  <motion.div
                    className="flex items-center gap-4 p-4 rounded-xl bg-gray-800/40 hover:bg-gray-700/40 transition-all duration-300"
                    initial={{ opacity: 0, x: 20 }}
                    animate={contactInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    whileHover={{ x: 5, scale: 1.02 }}
                  >
                    <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                      <span className="text-green-400 text-xl">📧</span>
                    </div>
                    <div>
                      <span className="text-green-400 font-medium block text-sm">Email</span>
                      <span className="text-white text-sm">prajapatajeet22@gmail.com</span>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    className="flex items-center gap-4 p-4 rounded-xl bg-gray-800/40 hover:bg-gray-700/40 transition-all duration-300"
                    initial={{ opacity: 0, x: 20 }}
                    animate={contactInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    whileHover={{ x: 5, scale: 1.02 }}
                  >
                    <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <FiLinkedin className="text-blue-400 text-xl" />
                    </div>
                    <div>
                      <span className="text-blue-400 font-medium block text-sm">LinkedIn</span>
                      <Link href="https://www.linkedin.com/in/ajeet112" className="text-white hover:text-blue-300 transition-colors text-sm">
                        Connect with me
                      </Link>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    className="flex items-center gap-4 p-4 rounded-xl bg-gray-800/40 hover:bg-gray-700/40 transition-all duration-300"
                    initial={{ opacity: 0, x: 20 }}
                    animate={contactInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1 }}
                    whileHover={{ x: 5, scale: 1.02 }}
                  >
                    <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                      <FaGithub className="text-purple-400 text-xl" />
                    </div>
                    <div>
                      <span className="text-purple-400 font-medium block text-sm">GitHub</span>
                      <Link href="https://github.com/Ajeet887" className="text-white hover:text-purple-300 transition-colors text-sm">
                        View my projects
                      </Link>
                    </div>
                  </motion.div>
                </div>
                
                <motion.div
                  className="mt-6 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={contactInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1.2 }}
                >
                  <p className="text-gray-400 italic text-sm">
                    "Let's build something amazing together!"
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
            
            {/* Contact Form */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, x: 100 }}
              animate={contactInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.div
                className="bg-gray-800/30 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50 h-full"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={contactInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                whileHover={{ scale: 1.01, borderColor: "rgba(34, 197, 94, 0.5)" }}
              >
                <h3 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mb-8 text-center">
                  Send Me a Message
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={contactInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.6, delay: 0.8 }}
                    >
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your Name"
                        className="w-full px-4 py-4 bg-gray-700/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                        required
                      />
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={contactInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.6, delay: 1 }}
                    >
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Your Email"
                        className="w-full px-4 py-4 bg-gray-700/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                        required
                      />
                    </motion.div>
                  </div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={contactInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1.2 }}
                  >
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Subject"
                      className="w-full px-4 py-4 bg-gray-700/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300"
                      required
                    />
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={contactInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1.4 }}
                  >
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Your Message"
                      rows={6}
                      className="w-full px-4 py-4 bg-gray-700/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-300 resize-none"
                      required
                    ></textarea>
                  </motion.div>
                  
                  <motion.button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold text-lg rounded-xl hover:from-green-600 hover:to-blue-600 transition-all duration-300 shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={contactInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1.6 }}
                    whileHover={{ scale: 1.02, boxShadow: "0 15px 35px rgba(34, 197, 94, 0.3)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Send Message 🚀
                  </motion.button>
                </form>
                
                <motion.div
                  className="mt-6 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={contactInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1.8 }}
                >
                  <p className="text-gray-400 text-sm">
                    I'll get back to you as soon as possible!
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Copyright Footer */}
      <footer className="bg-gray-900/50 border-t border-gray-700/30 py-6 mx-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Ajeet Prajapat. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Built with React & Next.js
          </p>
        </div>
      </footer>
    </div>
  );
}