import { motion } from "framer-motion";
import {
  FaStar,
  FaCheckCircle,
} from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";

const reviews = [
  {
    name: "Sarah Johnson",
    treatment: "Dental Implants",
    review:
      "The entire experience was amazing. The doctors were professional and my smile looks better than ever.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  },
  {
    name: "David Williams",
    treatment: "Invisalign Treatment",
    review:
      "I loved how comfortable and transparent the process was. Highly recommended dental clinic.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
  },
  {
    name: "Emma Anderson",
    treatment: "Cosmetic Dentistry",
    review:
      "Amazing results! The team helped me achieve the confident smile I always wanted.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
  },
];

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="py-16 sm:py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle
          badge="Patient Reviews"
          title="Loved By Thousands Of Happy Patients"
          description="Real experiences from patients who trusted our dental specialists."
        />

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-6
            sm:gap-8
            mt-12
            sm:mt-16
          "
        >
          {reviews.map((item, index) => (
            <motion.div
              key={index}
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
              transition={{
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
              }}
              className="
                bg-slate-50
                rounded-[28px]
                sm:rounded-[35px]
                p-5
                sm:p-8
                border
                border-slate-100
                hover:shadow-xl
                transition
              "
            >
              {/* Stars */}

              <div className="flex gap-1 text-yellow-400 text-sm sm:text-base">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} />
                ))}
              </div>

              {/* Review */}

              <p
                className="
                  mt-5
                  sm:mt-6
                  text-slate-600
                  text-sm
                  sm:text-base
                  leading-7
                  sm:leading-8
                "
              >
                "{item.review}"
              </p>

              {/* Patient */}

              <div
                className="
                  flex
                  items-center
                  gap-4
                  mt-6
                  sm:mt-8
                "
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="
                    w-12
                    h-12
                    sm:w-14
                    sm:h-14
                    rounded-full
                    object-cover
                  "
                />

                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-black text-slate-900 text-sm sm:text-base">
                      {item.name}
                    </h4>

                    <FaCheckCircle
                      className="
                        text-blue-500
                        text-xs
                        sm:text-sm
                      "
                    />
                  </div>

                  <p className="text-xs sm:text-sm text-slate-500">
                    Verified Patient
                  </p>
                </div>
              </div>

              {/* Treatment Tag */}

              <div
                className="
                  mt-5
                  sm:mt-6
                  inline-block
                  px-3
                  sm:px-4
                  py-2
                  rounded-full
                  bg-blue-100
                  text-blue-700
                  text-xs
                  sm:text-sm
                  font-semibold
                "
              >
                {item.treatment}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}