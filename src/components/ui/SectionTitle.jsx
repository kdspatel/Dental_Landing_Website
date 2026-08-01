import { motion } from "framer-motion";

export default function SectionTitle({
  badge,
  title,
  description,
  center = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={center ? "text-center" : ""}
    >
      <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
        {badge}
      </span>

      <h2 className="mt-5 text-5xl font-bold text-slate-900 leading-tight">
        {title}
      </h2>

      <p className="mt-5 text-slate-500 max-w-2xl mx-auto leading-8">
        {description}
      </p>
    </motion.div>
  );
}