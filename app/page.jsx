"use client"; // Ensure this component is client-side rendered

import Services from "@/components/Services";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaDownload, FaGithub } from "react-icons/fa";
import { FiLinkedin } from "react-icons/fi";
import { RiInstagramFill } from "react-icons/ri";
import BackgroundAnimation from "@/components/BackgroundAnimation";
import { useInView } from "react-intersection-observer";
import AnimatedSlider from "@/components/AnimatedSlider"; // Import the new slider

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
  const { ref, inView } = useInView({
    threshold: 0.2, // Trigger when 20% of the component is in view
    triggerOnce: true,
  });

  return (
    <div>
      <section className="flex justify-between md:h-[78vh] h-[40vh] mt-[170px] xl:ml-0 ml-10">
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
            a BTech 2nd year Computer Science student with a passion for coding
            and developing innovative solutions. I aspire to become a skilled
            software engineer and am excited to share my journey and projects
            with you.
          </p>
          <div className="flex sm:gap-10 gap-4 text-green-500 sm:mt-16 mt-8 items-center">
            <Link href="/">
              <motion.button
                variants={downloadButton}
                whileHover="hover"
                animate="visible"
                className="flex sm:text-xl text-[8px] gap-2 border-2 py-2 sm:px-8 px-4 border-green-500 text-green-500 rounded-3xl"
              >
                Download CV
                <FaDownload />
              </motion.button>
            </Link>
            <Link href="/">
              <motion.div
                variants={downloadButton}
                whileHover="hover"
                animate="visible"
              >
                <FaGithub className="sm:text-3xl text-md" />
              </motion.div>
            </Link>
            <Link href="/">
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
        <div className="sm:mr-16 mr-2 w-[200px] sm:min-w-[300px] min-w-[150px]">
          <img
            src="/profilepic.jpg"
            className="rounded-full"
            alt="Profile Photo"
          />
        </div>
      </section>
      <section ref={ref} className="h-[90vh] mx-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <Services />
        </motion.div>
      </section>
      <section className="h-[85vh] mx-8 px-4 sm:px-6 lg:px-8 mt-28">
      <h1 className="font-title uppercase sm:text-5xl text-[30px] text-white">
        Projects
      </h1>
        <AnimatedSlider /> {/* Use the new animated slider */}
      </section>

      {/* Updated About Me Section */}
      <section className="bg-transparent text-white mx-8 my-24 p-8 rounded-lg shadow-lg">
      <h1 className="font-title uppercase sm:text-5xl text-[30px] text-white">
        About Me
      </h1>
        <motion.div
          className="flex flex-col items-center text-start"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold mb-6 text-gradient">
            Get to Know Me
          </h2>
          <motion.p
            className="text-gray-300 max-w-2xl font-bold mb-6 text-xl "
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Hi there! I'm Ajeet Prajapat, currently pursuing my BTech in
            Computer Science. My journey in programming started with C++ and has
            since expanded to JavaScript, Java, and Python. I am driven by a
            desire to solve complex problems and create impactful software
            solutions. When I'm not coding, you can find me playing cricket,
            table tennis, or singing my heart out. Let's connect and create
            something amazing together!
          </motion.p>
          <motion.div
            className="flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h3 className="text-lg font-semibold mb-2">Contact Information</h3>
            {/* Staggered animation for contact details */}
            <motion.p
              className="text-lg mb-1"
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Email: <span className="text-blue-400">pajeet@gmail.com</span>
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Link href="/" className="text-blue-400 mb-1">
                LinkedIn: www.linkedin.com
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <Link href="/" className="text-blue-400">
                GitHub: https://github.com
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Get in Touch Section */}
      <section className="bg-transparent text-white text-center p-8">
        <motion.h2
          className="text-xl text-red-400 font-bold mb-4"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Get in Touch With Us
        </motion.h2>
        <motion.p
          className="font-title  tracking-widest text-4xl mb-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          pjeet@gmail.com
        </motion.p>

        <div className="flex justify-between mx-56">
        <motion.div
          initial="hidden"
          animate="visible"
          className="font-title sm:text-[40px] text-[40px] text-white"
        >
          Ajeet
          <motion.span
            animate={{ color: "#49CA65" }}
            transition={{ duration: 1.5 }}
          >
            .
          </motion.span>
        </motion.div>
        <div className="flex justify-center space-x-4 mt-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <Link href="/">
              <FaGithub className="text-2xl hover:text-green-500" />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <Link href="/">
              <FiLinkedin className="text-2xl hover:text-green-500" />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 1.1 }}
          >
            <Link href="/">
              <RiInstagramFill className="text-2xl hover:text-green-500" />
            </Link>
          </motion.div>
        </div>
        </div>

        <footer className="mt-6 text-gray-400 text-sm">
          © 2023. All rights reserved.
        </footer>
      </section>
    </div>
  );
}
