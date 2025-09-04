"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { FiLinkedin } from "react-icons/fi";
import { useInView } from "react-intersection-observer";
import { useState } from "react";

const Contact = () => {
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    const mailtoLink = `mailto:prajapatajeet22@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
    window.location.href = mailtoLink;
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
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
  );
};

export default Contact;