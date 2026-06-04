import React, { type ReactNode } from "react";
import { motion, type Variants,  } from "framer-motion";

interface AnimatedWrapperProps {
  children: ReactNode;
}

const AnimatedWrapper: React.FC<AnimatedWrapperProps> = ({ children }) => {
  const childrenArray = React.Children.toArray(children);

  const variants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: index * 0.15, // Adjust delay if necessary
      },
    }),
  };

  return (
    <>
      {childrenArray.map((child, index) => (
        <motion.div
          key={index}
          initial="hidden"
          animate="visible"
          variants={variants}
          custom={index}
          className="w-full"
        >
          {child}
        </motion.div>
      ))}
    </>
  );
};

export default AnimatedWrapper;
