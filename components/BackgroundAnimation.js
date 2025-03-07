// components/BackgroundAnimation.js
import { motion } from "framer-motion";

const BackgroundAnimation = () => {
  const starVariants = {
    scroll: {
      y: ["0%", "100%"],
      opacity: [0, 1, 0],
      transition: {
        duration: 10,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full z-[-1] bg-black overflow-hidden">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className="w-1 h-1 bg-white rounded-full absolute"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          variants={starVariants}
          animate="scroll"
        />
      ))}
    </div>
  );
};

export default BackgroundAnimation;
