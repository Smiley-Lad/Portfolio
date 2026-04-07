import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const Reveal = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    margin: "-100px", // triggers a bit earlier
    amount: 0.2, // % of element visible
  });

  return (
    <div ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={
          isInView
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 60 } // 👈 THIS MAKES IT REPEAT
        }
        transition={{
          duration: 0.6,
          ease: "easeOut",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default Reveal;