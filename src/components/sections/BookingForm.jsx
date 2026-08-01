import { motion } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCalendarAlt,
  FaTooth,
  FaClock,
  FaShieldAlt,
} from "react-icons/fa";
import Button from "../ui/Button";

export default function BookingForm() {
  return (
    <section
      className="relative py-16 sm:py-20 lg:py-28 bg-slate-50"
      id="booking"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Content */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
          >
            <span
              className="
                inline-block
                bg-blue-100
                text-blue-700
                px-4
                sm:px-5
                py-2
                rounded-full
                text-xs
                sm:text-sm
                font-semibold
              "
            >
              Book Your Consultation
            </span>

            <h2
              className="
                mt-5
                text-3xl
                sm:text-4xl
                lg:text-5xl
                font-black
                text-slate-900
                leading-tight
              "
            >
              Start Your Journey
              <span className="block text-blue-600">
                To A Better Smile
              </span>
            </h2>

            <p
              className="
                mt-5
                text-base
                sm:text-lg
                text-slate-600
                leading-7
                sm:leading-8
              "
            >
              Schedule your consultation with our dental specialists.
              Our team will contact you shortly to confirm your appointment.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start sm:items-center gap-4">
                <div
                  className="
                    w-11
                    h-11
                    sm:w-12
                    sm:h-12
                    rounded-xl
                    bg-green-100
                    flex
                    items-center
                    justify-center
                    shrink-0
                  "
                >
                  <FaShieldAlt className="text-green-600" />
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-base sm:text-lg">
                    Trusted Dental Experts
                  </h4>

                  <p className="text-sm text-slate-500">
                    Certified specialists and modern equipment
                  </p>
                </div>
              </div>

              <div className="flex items-start sm:items-center gap-4">
                <div
                  className="
                    w-11
                    h-11
                    sm:w-12
                    sm:h-12
                    rounded-xl
                    bg-blue-100
                    flex
                    items-center
                    justify-center
                    shrink-0
                  "
                >
                  <FaClock className="text-blue-600" />
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-base sm:text-lg">
                    Quick Response
                  </h4>

                  <p className="text-sm text-slate-500">
                    We contact you within 15 minutes
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Card */}

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            className="
              bg-white
              rounded-3xl
              sm:rounded-[40px]
              shadow-2xl
              p-5
              sm:p-8
              lg:p-10
              border
              border-slate-100
            "
          >
            <h3
              className="
                text-xl
                sm:text-2xl
                font-black
                text-slate-900
                mb-6
                sm:mb-8
              "
            >
              Request Appointment
            </h3>

            <form className="space-y-5">
              {/* Name */}

              <div className="relative">
                <FaUser
                  className="
                    absolute
                    left-5
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  type="text"
                  placeholder="Full Name"
                  className="
                    w-full
                    pl-12
                    pr-5
                    py-3.5
                    sm:py-4
                    rounded-2xl
                    border
                    border-slate-200
                    outline-none
                    focus:border-blue-500
                    transition
                  "
                />
              </div>

              {/* Email */}

              <div className="relative">
                <FaEnvelope
                  className="
                    absolute
                    left-5
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="
                    w-full
                    pl-12
                    pr-5
                    py-3.5
                    sm:py-4
                    rounded-2xl
                    border
                    border-slate-200
                    outline-none
                    focus:border-blue-500
                  "
                />
              </div>

              {/* Phone */}

              <div className="relative">
                <FaPhone
                  className="
                    absolute
                    left-5
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="
                    w-full
                    pl-12
                    pr-5
                    py-3.5
                    sm:py-4
                    rounded-2xl
                    border
                    border-slate-200
                    outline-none
                    focus:border-blue-500
                  "
                />
              </div>

              {/* Treatment */}

              <div className="relative">
                <FaTooth
                  className="
                    absolute
                    left-5
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <select
                  className="
                    w-full
                    pl-12
                    pr-5
                    py-3.5
                    sm:py-4
                    rounded-2xl
                    border
                    border-slate-200
                    outline-none
                    focus:border-blue-500
                    text-slate-600
                  "
                >
                  <option>Select Treatment</option>
                  <option>Dental Implants</option>
                  <option>Invisalign</option>
                  <option>Cosmetic Dentistry</option>
                  <option>Teeth Whitening</option>
                </select>
              </div>

              {/* Date */}

              <div className="relative">
                <FaCalendarAlt
                  className="
                    absolute
                    left-5
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                  "
                />

                <input
                  type="date"
                  className="
                    w-full
                    pl-12
                    pr-5
                    py-3.5
                    sm:py-4
                    rounded-2xl
                    border
                    border-slate-200
                    outline-none
                    focus:border-blue-500
                  "
                />
              </div>

              <Button
                className="
                  w-full
                  bg-blue-600
                  text-white
                  hover:bg-blue-700
                "
              >
                Confirm Appointment
              </Button>

              <p
                className="
                  text-center
                  text-xs
                  sm:text-sm
                  text-slate-400
                "
              >
                🔒 Your information is safe and confidential
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}