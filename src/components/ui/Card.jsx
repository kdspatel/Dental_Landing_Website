import { motion } from "framer-motion";

export default function Card({ children, className = "" }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className={`rounded-3xl bg-white shadow-lg hover:shadow-2xl ${className}`}
    >
      {children}
    </motion.div>
  );
}