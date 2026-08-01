import { motion } from "framer-motion";

export default function FloatingCard({
  children,
  className = "",
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.8,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 0.5,
      }}
      className={`
        bg-white/90
        backdrop-blur-xl
        border
        border-white
        shadow-xl
        rounded-2xl
        sm:rounded-3xl
        px-4
        sm:px-5
        py-3
        sm:py-4
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}