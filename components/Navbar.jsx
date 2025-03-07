"use client";
import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const titleVariants = {
  hidden: {
    y: -250,
  },
  visible: {
    y: 0,
    transition: { type: "spring", duration: 1.5 },
  },
};

const Navbar = () => {
  const arr = ["Home", "Services", "My Works", "About Me"];
  return (
    <div className="fixed bg-transparent top-0 w-full bg-[#1A1A1A]">
      <div className="h-[100px] flex justify-between items-center max-w-screen-xl px-6">
        <motion.div
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          className="font-title sm:text-[50px] text-[40px] text-white"
        >
          Ajeet
          <motion.span
            animate={{ color: "#49CA65" }}
            transition={{ duration: 1.5 }}
          >
            .
          </motion.span>
        </motion.div>
        <div className="md:flex hidden gap-12 items-center uppercase">
          {arr.map((array, key) => (
            <Link
              href={`/${array.toLowerCase().replace(/ /g, "-")}`}
              key={key}
              className="text-[#c8c8c8] text-sm hover:text-green-500"
            >
              <motion.div
              >
                <span className="hover-underline">{array}</span>
              </motion.div>
            </Link>
          ))}
          <motion.button
            whileHover={{
              scale: 1.1,
              textShadow: "0px 0px 0px rgb(255,255,255)",
              boxShadow: "0px 0px 0px rgb(255,255,255)",
            }}
            transition={{ type: "spring", stiffness: 200 }}
            className="px-4 py-2 bg-green-600 rounded-3xl text-white font-semibold"
          >
            <Link href="/">Contact Me</Link>
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
