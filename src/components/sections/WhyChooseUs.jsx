import { motion } from "framer-motion";
import {
  FaUserMd,
  FaAward,
  FaMicroscope,
  FaHeart,
} from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";

const features = [
  {
    icon: FaUserMd,
    title: "Expert Dentists",
    description:
      "Our experienced dental specialists provide personalized treatments with advanced techniques.",
  },
  {
    icon: FaAward,
    title: "15+ Years Experience",
    description:
      "Thousands of successful treatments delivered with trusted dental expertise.",
  },
  {
    icon: FaMicroscope,
    title: "Advanced Technology",
    description:
      "Modern equipment and digital dentistry solutions for accurate results.",
  },
  {
    icon: FaHeart,
    title: "Patient First Care",
    description:
      "Comfortable, safe and stress-free dental experiences for every patient.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="py-20 sm:py-24 lg:py-28 bg-slate-50"
      id="why-choose-us"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <SectionTitle
          badge="Why Choose Us"
          title="Dental Care Built Around Your Smile"
          description="We combine expertise, technology and compassionate care to deliver exceptional dental results."
        />

        <div
          className="
            grid
            sm:grid-cols-2
            lg:grid-cols-4
            gap-5
            sm:gap-6
            lg:gap-8
            mt-12
            sm:mt-16
          "
        >
          {features.map((item, index) => {
            const Icon = item.icon;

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
                  bg-white
                  rounded-3xl
                  lg:rounded-[35px]
                  p-6
                  sm:p-7
                  lg:p-8
                  border
                  border-slate-100
                  shadow-lg
                  hover:shadow-2xl
                  transition
                "
              >
                <div
                  className="
                    w-14
                    h-14
                    sm:w-16
                    sm:h-16
                    rounded-2xl
                    bg-blue-100
                    flex
                    items-center
                    justify-center
                    mb-5
                    sm:mb-6
                  "
                >
                  <Icon
                    className="
                      text-xl
                      sm:text-2xl
                      text-blue-600
                    "
                  />
                </div>

                <h3
                  className="
                    text-lg
                    sm:text-xl
                    font-black
                    text-slate-900
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-3
                    sm:mt-4
                    text-slate-600
                    leading-7
                    text-sm
                  "
                >
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}

        <div
          className="
            mt-12
            sm:mt-16
            bg-white
            rounded-3xl
            lg:rounded-[35px]
            shadow-xl
            p-6
            sm:p-8
            grid
            grid-cols-2
            md:grid-cols-4
            gap-6
            sm:gap-8
            text-center
          "
        >
          <div>
            <h4
              className="
                text-2xl
                sm:text-3xl
                font-black
                text-blue-600
              "
            >
              5000+
            </h4>

            <p className="text-slate-500 mt-2 text-sm sm:text-base">
              Happy Patients
            </p>
          </div>

          <div>
            <h4
              className="
                text-2xl
                sm:text-3xl
                font-black
                text-blue-600
              "
            >
              15+
            </h4>

            <p className="text-slate-500 mt-2 text-sm sm:text-base">
              Years Experience
            </p>
          </div>

          <div>
            <h4
              className="
                text-2xl
                sm:text-3xl
                font-black
                text-blue-600
              "
            >
              98%
            </h4>

            <p className="text-slate-500 mt-2 text-sm sm:text-base">
              Patient Satisfaction
            </p>
          </div>

          <div>
            <h4
              className="
                text-2xl
                sm:text-3xl
                font-black
                text-blue-600
              "
            >
              24/7
            </h4>

            <p className="text-slate-500 mt-2 text-sm sm:text-base">
              Support Available
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}