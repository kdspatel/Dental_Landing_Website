import { motion } from "framer-motion";
import {
  FaStar,
  FaCalendarCheck,
  FaUserCheck,
} from "react-icons/fa";
import FloatingCard from "./FloatingCard";

export default function HeroImage() {
  return (
    <div className="relative flex justify-center lg:justify-end">
      {/* Main Image Container */}

      <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg">
        {/* Glow Background */}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-tr
            from-blue-500/20
            to-cyan-400/20
            rounded-[30px]
            sm:rounded-[40px]
            lg:rounded-[50px]
            blur-3xl
          "
        />

        {/* Image */}

        <motion.div
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900"
            alt="Dental Specialist"
            className="
              relative
              z-10
              w-full
              h-[380px]
              sm:h-[500px]
              lg:h-[650px]
              object-cover
              rounded-[30px]
              sm:rounded-[40px]
              lg:rounded-[50px]
              shadow-2xl
            "
          />
        </motion.div>

        {/* Rating Card */}

        <FloatingCard
          className="
            absolute
            top-4
            left-2
            sm:top-8
            sm:-left-6
            lg:top-10
            lg:-left-10
            z-20
          "
        >
          <div className="flex items-center gap-3">
            <div
              className="
                w-10
                h-10
                sm:w-12
                sm:h-12
                rounded-full
                bg-yellow-100
                flex
                items-center
                justify-center
              "
            >
              <FaStar className="text-yellow-500" />
            </div>

            <div>
              <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                4.9/5 Rating
              </h4>

              <p className="text-xs sm:text-sm text-slate-500">
                Google Reviews
              </p>
            </div>
          </div>
        </FloatingCard>

        {/* Appointment Card */}

        <FloatingCard
          className="
            absolute
            bottom-24
            left-2
            sm:bottom-24
            sm:-left-6
            lg:bottom-28
            lg:-left-12
            z-20
          "
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div
              className="
                w-10
                h-10
                sm:w-12
                sm:h-12
                rounded-full
                bg-blue-100
                flex
                items-center
                justify-center
              "
            >
              <FaCalendarCheck className="text-blue-600" />
            </div>

            <div>
              <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                Same Day Booking
              </h4>

              <p className="text-xs sm:text-sm text-slate-500">
                Quick Consultation
              </p>
            </div>
          </div>
        </FloatingCard>

        {/* Patients Card */}

        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            bottom-4
            right-2
            sm:bottom-8
            sm:right-0
            lg:bottom-12
            lg:right-[-20px]
            z-20
            bg-white
            shadow-xl
            rounded-2xl
            sm:rounded-3xl
            px-4
            sm:px-6
            py-3
            sm:py-5
          "
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div
              className="
                w-10
                h-10
                sm:w-12
                sm:h-12
                rounded-full
                bg-green-100
                flex
                items-center
                justify-center
              "
            >
              <FaUserCheck className="text-green-600" />
            </div>

            <div>
              <h4 className="font-black text-lg sm:text-xl text-slate-900">
                5000+
              </h4>

              <p className="text-xs sm:text-sm text-slate-500">
                Happy Patients
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}