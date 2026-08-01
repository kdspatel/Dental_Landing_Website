import { useState } from "react";
import { motion } from "framer-motion";
import { FaSmile, FaArrowRight } from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";

export default function BeforeAfter() {
  const [position, setPosition] = useState(50);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;

    const percentage = (x / rect.width) * 100;

    setPosition(Math.min(95, Math.max(5, percentage)));
  };

  return (
    <section
      className="py-16 sm:py-20 lg:py-28 bg-white"
      id="before-after"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle
          badge="Smile Transformation"
          title="See The Power Of A Beautiful Smile"
          description="Real patient results achieved with advanced dental treatments."
        />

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
          className="mt-10 sm:mt-16 max-w-5xl mx-auto"
        >
          {/* Slider */}

          <div
            onMouseMove={handleMove}
            onTouchMove={(e) => {
              const touch = e.touches[0];

              const rect = e.currentTarget.getBoundingClientRect();

              const x = touch.clientX - rect.left;

              const percentage = (x / rect.width) * 100;

              setPosition(Math.min(95, Math.max(5, percentage)));
            }}
            className="
              relative
              h-[280px]
              sm:h-[380px]
              md:h-[450px]
              lg:h-[500px]
              overflow-hidden
              rounded-2xl
              sm:rounded-[40px]
              shadow-2xl
              cursor-ew-resize
            "
          >
            {/* After Image */}

            <img
              src="https://i.pinimg.com/1200x/2c/d8/42/2cd8424d3fd20e5783da4b55db7c536e.jpg"
              alt="After Smile"
              className="
                absolute
                inset-0
                w-full
                h-full
                object-cover
              "
            />

            <div
              className="
                absolute
                top-3
                right-3
                sm:top-6
                sm:right-6
                bg-blue-600
                text-white
                px-3
                py-1.5
                sm:px-5
                sm:py-2
                rounded-full
                text-xs
                sm:text-base
                font-bold
                z-20
              "
            >
              After
            </div>

            {/* Before Image */}

            <div
              className="
                absolute
                top-0
                left-0
                h-full
                overflow-hidden
              "
              style={{
                width: `${position}%`,
              }}
            >
              <img
                src="https://i.pinimg.com/1200x/8f/e4/c1/8fe4c16f38047c4651e02f413c7234bf.jpg"
                alt="Before Smile"
                className="
                  absolute
                  inset-0
                  w-full
                  h-full
                  object-cover
                "
                style={{
                  width: "100vw",
                  maxWidth: "1200px",
                }}
              />

              <div
                className="
                  absolute
                  top-3
                  left-3
                  sm:top-6
                  sm:left-6
                  bg-black/70
                  text-white
                  px-3
                  py-1.5
                  sm:px-5
                  sm:py-2
                  rounded-full
                  text-xs
                  sm:text-base
                  font-bold
                "
              >
                Before
              </div>
            </div>

            {/* Divider */}

            <div
              className="
                absolute
                top-0
                bottom-0
                w-1
                bg-white
                shadow-xl
              "
              style={{
                left: `${position}%`,
              }}
            >
              <div
                className="
                  absolute
                  top-1/2
                  -translate-y-1/2
                  -left-4
                  sm:-left-5
                  w-9
                  h-9
                  sm:w-12
                  sm:h-12
                  rounded-full
                  bg-white
                  shadow-xl
                  flex
                  items-center
                  justify-center
                  text-blue-600
                  text-sm
                  sm:text-base
                "
              >
                <FaArrowRight />
              </div>
            </div>
          </div>

          {/* Result Card */}

          <div
            className="
              mt-8
              sm:mt-10
              bg-slate-50
              rounded-2xl
              sm:rounded-[35px]
              p-5
              sm:p-8
              flex
              flex-col
              md:flex-row
              items-center
              justify-between
              gap-6
            "
          >
            <div
              className="
                flex
                flex-col
                sm:flex-row
                items-center
                text-center
                sm:text-left
                gap-4
                sm:gap-5
              "
            >
              <div
                className="
                  w-12
                  h-12
                  sm:w-14
                  sm:h-14
                  rounded-2xl
                  bg-blue-100
                  flex
                  items-center
                  justify-center
                "
              >
                <FaSmile className="text-blue-600 text-lg sm:text-xl" />
              </div>

              <div>
                <h3
                  className="
                    text-xl
                    sm:text-2xl
                    font-black
                    text-slate-900
                  "
                >
                  Smile Makeover
                </h3>

                <p className="text-sm sm:text-base text-slate-600">
                  Natural results with advanced cosmetic dentistry
                </p>
              </div>
            </div>

            <Button
              className="
                w-full
                md:w-auto
                bg-blue-600
                text-white
                hover:bg-blue-700
              "
            >
              Book Consultation
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}