import { motion } from "motion/react";

export default function MotionLink({ href, className, children }) {
  return (
    <motion.a
      href={href}
      className={className}
      whileHover={{ x: 4 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      {children}
    </motion.a>
  );
}
