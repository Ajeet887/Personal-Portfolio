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
  const arr = ["Home", "My Works", "About Me", "Contact"];
  return (
    <div className="fixed bg-transparent top-0 w-full bg-[#1A1A1A] z-50">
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
          {arr.map((array, key) => {
            const sectionMap = {
              "Home": "#home",
              "My Works": "#projects",
              "Contact": "#contact",
              "About Me": "#about"
            };
            return (
              <Link
                href={sectionMap[array]}
                key={key}
                className="text-[#c8c8c8] text-sm hover:text-green-500"
              >
                <motion.div>
                  <span className="hover-underline">{array}</span>
                </motion.div>
              </Link>
            );
          })}

        </div>
      </div>
    </div>
  );
};

export default Navbar;
