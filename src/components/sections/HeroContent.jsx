import { motion } from "framer-motion";
import {
  FaStar,
  FaCheckCircle,
  FaCalendarCheck,
  FaPhoneAlt,
} from "react-icons/fa";
import Button from "../ui/Button";

const benefits = [
  "Same-Day Appointments",
  "Certified Dental Specialists",
  "Insurance Accepted",
  "Advanced Dental Technology",
];

export default function HeroContent() {
  return (
    <div className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
      {/* Rating Badge */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 0.2,
        }}
        className="
          inline-flex
          items-center
          gap-2
          sm:gap-3
          bg-white
          shadow-lg
          border
          border-slate-100
          px-4
          sm:px-5
          py-2.5
          sm:py-3
          rounded-full
        "
      >
        <div className="flex text-yellow-400 text-sm sm:text-base">
          {[...Array(5)].map((_, index) => (
            <FaStar key={index} />
          ))}
        </div>

        <span className="text-xs sm:text-sm font-semibold text-slate-700">
          4.9 Rating • 2000+ Reviews
        </span>
      </motion.div>

      {/* Heading */}

      <motion.h1
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 0.3,
        }}
        className="
          mt-6
          sm:mt-8
          text-4xl
          sm:text-5xl
          lg:text-7xl
          font-black
          leading-tight
          lg:leading-[1.05]
          text-slate-900
        "
      >
        Your Perfect Smile

        <span className="block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
          Starts Here
        </span>
      </motion.h1>

      {/* Description */}

      <motion.p
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 0.5,
        }}
        className="
          mt-6
          sm:mt-7
          text-base
          sm:text-lg
          leading-7
          sm:leading-8
          text-slate-600
        "
      >
        Experience advanced dental care with expert specialists,
        modern technology and personalized treatments designed
        for a confident and healthy smile.
      </motion.p>

      {/* Benefits */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 0.6,
        }}
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          gap-4
          mt-8
        "
      >
        {benefits.map((item, index) => (
          <div
            key={index}
            className="
              flex
              items-center
              justify-center
              lg:justify-start
              gap-3
              text-slate-700
            "
          >
            <FaCheckCircle className="text-green-500 shrink-0" />

            <span className="font-medium text-sm sm:text-base">
              {item}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Buttons */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 0.7,
        }}
        className="
          flex
          flex-col
          sm:flex-row
          gap-4
          sm:gap-5
          mt-10
        "
      >
        <Button className="w-full sm:w-auto bg-blue-600 text-white hover:bg-blue-700">
          <span className="flex items-center justify-center gap-3">
            <FaCalendarCheck />
            Book Appointment
          </span>
        </Button>

        <Button
          variant="secondary"
          className="w-full sm:w-auto bg-white border border-slate-300 text-slate-800 hover:border-blue-600"
        >
          <span className="flex items-center justify-center gap-3">
            <FaPhoneAlt />
            Call Now
          </span>
        </Button>
      </motion.div>

      {/* Mini Stats */}

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 0.9,
        }}
        className="
          grid
          grid-cols-3
          gap-6
          sm:gap-10
          mt-12
          text-center
          lg:text-left
        "
      >
        <div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
            5000+
          </h3>

          <p className="text-slate-500 text-xs sm:text-sm">
            Happy Patients
          </p>
        </div>

        <div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
            15+
          </h3>

          <p className="text-slate-500 text-xs sm:text-sm">
            Years Experience
          </p>
        </div>

        <div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
            20+
          </h3>

          <p className="text-slate-500 text-xs sm:text-sm">
            Specialists
          </p>
        </div>
      </motion.div>
    </div>
  );
}