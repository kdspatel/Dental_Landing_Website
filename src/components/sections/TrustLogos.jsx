import { motion } from "framer-motion";
import {
  FaGoogle,
  FaShieldAlt,
  FaTooth,
  FaAward,
} from "react-icons/fa";

const trustItems = [
  {
    icon: FaGoogle,
    title: "Google Reviews",
    subtitle: "4.9 Rating",
  },
  {
    icon: FaShieldAlt,
    title: "Certified Clinic",
    subtitle: "Trusted Care",
  },
  {
    icon: FaTooth,
    title: "Advanced Dental",
    subtitle: "Modern Technology",
  },
  {
    icon: FaAward,
    title: "15+ Years",
    subtitle: "Experience",
  },
];

export default function TrustLogos() {
  return (
    <div className="border-t border-slate-200 pt-8 sm:pt-10">
      <p
        className="
          text-center
          text-[11px]
          sm:text-sm
          uppercase
          tracking-[0.2em]
          text-slate-400
          font-semibold
          mb-6
          sm:mb-8
        "
      >
        Trusted By Patients Worldwide
      </p>

      <div
        className="
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-4
          sm:gap-6
        "
      >
        {trustItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.1,
              }}
              className="
                flex
                flex-col
                sm:flex-row
                items-center
                text-center
                sm:text-left
                gap-3
                sm:gap-4
                bg-white
                rounded-xl
                sm:rounded-2xl
                p-4
                sm:p-5
                shadow-sm
                border
                border-slate-100
                hover:shadow-lg
                transition
              "
            >
              <div
                className="
                  w-10
                  h-10
                  sm:w-12
                  sm:h-12
                  rounded-lg
                  sm:rounded-xl
                  bg-blue-50
                  flex
                  items-center
                  justify-center
                  shrink-0
                "
              >
                <Icon className="text-blue-600 text-lg sm:text-xl" />
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                  {item.title}
                </h4>

                <p className="text-xs sm:text-sm text-slate-500">
                  {item.subtitle}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}