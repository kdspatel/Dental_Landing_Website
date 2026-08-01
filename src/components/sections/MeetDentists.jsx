import { motion } from "framer-motion";
import {
  FaAward,
  FaGraduationCap,
  FaLinkedinIn,
} from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";

const dentists = [
  {
    name: "Dr. Emily Carter",
    role: "Cosmetic Dentistry Specialist",
    experience: "15+ Years Experience",
    education: "DDS, Harvard Dental School",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800",
  },
  {
    name: "Dr. Michael Brown",
    role: "Implant Specialist",
    experience: "12+ Years Experience",
    education: "DMD, Columbia University",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800",
  },
  {
    name: "Dr. Sophia Wilson",
    role: "Orthodontist",
    experience: "10+ Years Experience",
    education: "DDS, UCLA Dental",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800",
  },
];

export default function MeetDentists() {
  return (
    <section
      className="py-16 sm:py-20 lg:py-28 bg-slate-50"
      id="doctors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle
          badge="Our Experts"
          title="Meet Our Experienced Dental Specialists"
          description="Our team combines advanced technology with years of experience to deliver exceptional dental care."
        />

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-6
            sm:gap-8
            lg:gap-10
            mt-12
            sm:mt-16
          "
        >
          {dentists.map((doctor, index) => (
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
                y: -12,
              }}
              className="
                bg-white
                rounded-[28px]
                sm:rounded-[35px]
                overflow-hidden
                shadow-lg
                hover:shadow-2xl
                transition
              "
            >
              {/* Image */}

              <div className="relative h-72 sm:h-80 lg:h-96 overflow-hidden">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="
                    w-full
                    h-full
                    object-cover
                    hover:scale-110
                    transition
                    duration-500
                  "
                />

                {/* Experience Badge */}

                <div
                  className="
                    absolute
                    bottom-4
                    left-4
                    sm:bottom-5
                    sm:left-5
                    bg-white
                    rounded-xl
                    sm:rounded-2xl
                    px-3
                    sm:px-4
                    py-2
                    sm:py-3
                    shadow-lg
                    flex
                    items-center
                    gap-2
                  "
                >
                  <FaAward className="text-blue-600" />

                  <span className="text-xs sm:text-sm font-bold">
                    {doctor.experience}
                  </span>
                </div>
              </div>

              {/* Content */}

              <div className="p-5 sm:p-7">
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                  {doctor.name}
                </h3>

                <p className="mt-2 text-blue-600 font-semibold text-sm sm:text-base">
                  {doctor.role}
                </p>

                <div
                  className="
                    flex
                    items-start
                    gap-3
                    mt-5
                    text-slate-600
                  "
                >
                  <FaGraduationCap className="text-blue-500 mt-1 shrink-0" />

                  <span className="text-sm">
                    {doctor.education}
                  </span>
                </div>

                <button
                  className="
                    mt-6
                    w-10
                    h-10
                    sm:w-12
                    sm:h-12
                    rounded-full
                    bg-blue-50
                    flex
                    items-center
                    justify-center
                    text-blue-600
                    hover:bg-blue-600
                    hover:text-white
                    transition
                  "
                >
                  <FaLinkedinIn />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}