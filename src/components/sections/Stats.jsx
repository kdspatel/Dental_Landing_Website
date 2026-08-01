import { motion } from "framer-motion";
import {
  FaSmile,
  FaUserMd,
  FaAward,
  FaStar,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaSmile />,
    number: "5000+",
    label: "Happy Patients",
  },
  {
    icon: <FaUserMd />,
    number: "20+",
    label: "Dental Experts",
  },
  {
    icon: <FaAward />,
    number: "15+",
    label: "Years Experience",
  },
  {
    icon: <FaStar />,
    number: "4.9/5",
    label: "Google Rating",
  },
];

export default function Stats() {
  return (
    <section className="py-16 sm:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div
          className="
            grid
            grid-cols-2
            lg:grid-cols-4
            gap-4
            sm:gap-6
          "
        >
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="
                bg-white
                rounded-2xl
                sm:rounded-3xl
                p-5
                sm:p-8
                shadow-lg
                text-center
              "
            >
              <div
                className="
                  w-12
                  h-12
                  sm:w-16
                  sm:h-16
                  mx-auto
                  rounded-xl
                  sm:rounded-2xl
                  bg-blue-100
                  flex
                  items-center
                  justify-center
                  text-blue-600
                  text-xl
                  sm:text-2xl
                "
              >
                {item.icon}
              </div>

              <h3 className="mt-4 sm:mt-6 text-2xl sm:text-4xl font-black text-slate-900">
                {item.number}
              </h3>

              <p className="mt-2 text-xs sm:text-base text-slate-500">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}