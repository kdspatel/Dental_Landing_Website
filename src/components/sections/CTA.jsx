import { motion } from "framer-motion";
import {
  FaCalendarCheck,
  FaPhoneAlt,
  FaShieldAlt,
  FaClock,
} from "react-icons/fa";
import Button from "../ui/Button";

export default function CTA() {
  return (
    <section
      className="relative py-16 sm:py-20 lg:py-28 overflow-hidden"
      id="cta"
    >
      {/* Background */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-blue-700
          via-cyan-600
          to-blue-800
        "
      />

      <div
        className="
          absolute
          -top-24
          -left-24
          sm:-top-32
          sm:-left-32
          w-72
          h-72
          sm:w-96
          sm:h-96
          bg-white/10
          rounded-full
          blur-3xl
        "
      />

      <div
        className="
          absolute
          -bottom-24
          -right-24
          sm:-bottom-32
          sm:-right-32
          w-72
          h-72
          sm:w-96
          sm:h-96
          bg-cyan-300/20
          rounded-full
          blur-3xl
        "
      />

      <div
        className="
          relative
          max-w-6xl
          mx-auto
          px-4
          sm:px-6
          text-center
          text-white
        "
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
        >
          <span
            className="
              inline-flex
              items-center
              gap-2
              bg-white/20
              backdrop-blur-md
              px-4
              sm:px-5
              py-2
              rounded-full
              text-xs
              sm:text-sm
              font-semibold
            "
          >
            <FaClock />
            Limited Appointment Slots Available
          </span>

          <h2
            className="
              mt-6
              sm:mt-8
              text-3xl
              sm:text-4xl
              lg:text-6xl
              font-black
              leading-tight
            "
          >
            Ready To Transform
            <br />
            Your Smile?
          </h2>

          <p
            className="
              max-w-2xl
              mx-auto
              mt-5
              sm:mt-6
              text-blue-100
              text-base
              sm:text-lg
              leading-7
              sm:leading-8
            "
          >
            Book your consultation today and take the first step towards a
            healthier, confident smile with our dental experts.
          </p>

          {/* Buttons */}

          <div
            className="
              flex
              flex-col
              sm:flex-row
              justify-center
              gap-4
              sm:gap-5
              mt-8
              sm:mt-10
            "
          >
            <Button
              className="
                w-full
                sm:w-auto
                border
                border-white
                bg-transparent
                text-white
                hover:bg-white
                hover:text-blue-700
              "
            >
              <span
                onClick={() =>
                  document.getElementById("booking")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="flex items-center justify-center gap-3 cursor-pointer"
              >
                <FaCalendarCheck />
                Book Appointment
              </span>
            </Button>

            <Button
              className="
                w-full
                sm:w-auto
                border
                border-white
                bg-transparent
                text-white
                hover:bg-white
                hover:text-blue-700
              "
            >
              <span
                className="
                  flex
                  items-center
                  justify-center
                  gap-3
                "
              >
                <FaPhoneAlt />
                Call Clinic
              </span>
            </Button>
          </div>

          {/* Trust */}

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-3
              gap-4
              sm:gap-5
              mt-10
              sm:mt-14
            "
          >
            <div
              className="
                bg-white/10
                backdrop-blur-md
                rounded-2xl
                p-5
              "
            >
              <FaShieldAlt
                className="
                  mx-auto
                  text-2xl
                  mb-3
                "
              />

              <p className="font-bold text-sm sm:text-base">
                Trusted Care
              </p>
            </div>

            <div
              className="
                bg-white/10
                backdrop-blur-md
                rounded-2xl
                p-5
              "
            >
              <FaCalendarCheck
                className="
                  mx-auto
                  text-2xl
                  mb-3
                "
              />

              <p className="font-bold text-sm sm:text-base">
                Easy Booking
              </p>
            </div>

            <div
              className="
                bg-white/10
                backdrop-blur-md
                rounded-2xl
                p-5
              "
            >
              <FaClock
                className="
                  mx-auto
                  text-2xl
                  mb-3
                "
              />

              <p className="font-bold text-sm sm:text-base">
                Quick Response
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}