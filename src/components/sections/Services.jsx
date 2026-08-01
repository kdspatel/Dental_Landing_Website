import { motion } from "framer-motion";
import {
  FaTooth,
  FaSmile,
  FaMagic,
  FaShieldAlt,
  FaArrowRight,
} from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";

const services = [
  {
    title: "Dental Implants",
    description:
      "Restore missing teeth with natural-looking implants designed for long-term comfort and confidence.",
    icon: FaTooth,
    duration: "3-6 Months",
    benefit: "Permanent Solution",
    image:
      "https://i.pinimg.com/736x/23/0b/d1/230bd1a286f2fd1e52d2b4899c822ebb.jpg",
  },
  {
    title: "Invisalign",
    description:
      "Straighten your smile with clear aligners that are comfortable, removable and nearly invisible.",
    icon: FaSmile,
    duration: "6-18 Months",
    benefit: "Invisible Treatment",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800",
  },
  {
    title: "Cosmetic Dentistry",
    description:
      "Enhance your smile with veneers, bonding and advanced cosmetic treatments.",
    icon: FaMagic,
    duration: "1-4 Weeks",
    benefit: "Smile Makeover",
    image:
      "https://i.pinimg.com/736x/1f/85/96/1f859651cff2ff7296220a293adbb703.jpg",
  },
  {
    title: "Teeth Whitening",
    description:
      "Get a brighter smile with safe professional whitening procedures.",
    icon: FaShieldAlt,
    duration: "1 Session",
    benefit: "Instant Results",
    image:
      "https://i.pinimg.com/736x/45/f4/f8/45f4f83095dee65a6365c3ac10aa7dc5.jpg",
  },
];

export default function Services() {
  return (
    <section
      id="treatments"
      className="py-16 sm:py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle
          badge="Our Treatments"
          title="Advanced Dental Solutions For Every Smile"
          description="From preventive care to complete smile transformations, our specialists provide personalized treatments."
        />

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-6
            sm:gap-8
            mt-12
            sm:mt-16
          "
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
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
                  group
                  bg-white
                  rounded-[28px]
                  sm:rounded-[35px]
                  overflow-hidden
                  border
                  border-slate-100
                  shadow-lg
                  hover:shadow-2xl
                  transition
                "
              >
                {/* Image */}

                <div className="relative h-56 sm:h-60 lg:h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="
                      w-full
                      h-full
                      object-cover
                      group-hover:scale-110
                      transition
                      duration-500
                    "
                  />

                  <div
                    className="
                      absolute
                      bottom-4
                      left-4
                      w-12
                      h-12
                      sm:w-14
                      sm:h-14
                      rounded-xl
                      sm:rounded-2xl
                      bg-white
                      shadow-lg
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <Icon className="text-blue-600 text-lg sm:text-xl" />
                  </div>
                </div>

                {/* Content */}

                <div className="p-5 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">
                    {service.title}
                  </h3>

                  <p
                    className="
                      mt-3
                      sm:mt-4
                      text-sm
                      leading-6
                      sm:leading-7
                      text-slate-600
                    "
                  >
                    {service.description}
                  </p>

                  <div
                    className="
                      mt-6
                      flex
                      justify-between
                      gap-4
                      text-sm
                    "
                  >
                    <div>
                      <p className="text-slate-400 text-xs sm:text-sm">
                        Duration
                      </p>

                      <p className="font-bold text-sm sm:text-base">
                        {service.duration}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-slate-400 text-xs sm:text-sm">
                        Benefit
                      </p>

                      <p className="font-bold text-blue-600 text-sm sm:text-base">
                        {service.benefit}
                      </p>
                    </div>
                  </div>

                  <button
                    className="
                      mt-6
                      flex
                      items-center
                      gap-2
                      text-blue-600
                      font-bold
                      text-sm
                      sm:text-base
                      group-hover:gap-4
                      transition-all
                    "
                  >
                    Learn More

                    <FaArrowRight />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}