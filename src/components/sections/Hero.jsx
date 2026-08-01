import { motion } from "framer-motion";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import TrustLogos from "./TrustLogos";

export default function Hero() {
  return (
    <section
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-gradient-to-br
        from-slate-50
        via-white
        to-blue-50
        pt-24
        sm:pt-28
        lg:pt-32
      "
      id="home"
    >
      {/* Background Blur */}

      <div
        className="
          absolute
          top-10
          left-10
          w-52
          h-52
          sm:w-72
          sm:h-72
          bg-blue-300/30
          rounded-full
          blur-3xl
        "
      />

      <div
        className="
          absolute
          bottom-0
          right-0
          w-64
          h-64
          sm:w-96
          sm:h-96
          bg-cyan-300/20
          rounded-full
          blur-3xl
        "
      />

      {/* Grid Pattern */}

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#2563eb 1px, transparent 1px), linear-gradient(90deg,#2563eb 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Main Hero */}

        <div
          className="
            grid
            lg:grid-cols-2
            gap-10
            lg:gap-12
            items-center
            min-h-auto
            lg:min-h-[750px]
            py-10
            sm:py-16
          "
        >
          {/* Left */}

          <motion.div
            initial={{
              opacity: 0,
              x: -60,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <HeroContent />
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{
              opacity: 0,
              x: 60,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
          >
            <HeroImage />
          </motion.div>
        </div>

        {/* Trust Logos */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="pb-10 sm:pb-16"
        >
          <TrustLogos />
        </motion.div>
      </div>
    </section>
  );
}