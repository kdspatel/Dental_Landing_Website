import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaBars, FaTimes, FaTooth } from "react-icons/fa";
import Button from "../ui/Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const links = [
    {
      name: "Home",
      href: "#home",
    },
    {
      name: "Treatments",
      href: "#treatments",
    },
    {
      name: "Why Choose Us",
      href: "#why-choose-us",
    },
    {
      name: "Our Experts",
      href: "#doctors",
    },
    {
      name: "Reviews",
      href: "#reviews",
    },
    {
      name: "FAQ",
      href: "#faq",
    },
  ];

  return (
    <motion.header
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        duration: 0.6,
      }}
      className={`
        fixed
        top-0
        left-0
        w-full
        z-50
        transition-all
        duration-300
        ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-lg border-b border-slate-100"
            : "bg-transparent"
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="h-20 sm:h-24 flex items-center justify-between">
          {/* Logo */}

          <a href="#" className="flex items-center gap-2 sm:gap-3">
            <div
              className="
                w-10
                h-10
                sm:w-12
                sm:h-12
                rounded-2xl
                bg-gradient-to-br
                from-blue-500
                to-cyan-400
                flex
                items-center
                justify-center
                text-white
                shadow-lg
              "
            >
              <FaTooth className="text-xl sm:text-2xl" />
            </div>

            <div>
              <h2
                className={`
                  text-xl
                  sm:text-2xl
                  font-black
                  ${scrolled ? "text-slate-900" : "text-slate-900"}
                `}
              >
                SmileCare
              </h2>

              <p className="text-[10px] sm:text-xs text-slate-500">
                Premium Dental Clinic
              </p>
            </div>
          </a>

          {/* Desktop Menu */}

          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="
                  text-slate-700
                  font-medium
                  hover:text-blue-600
                  transition
                  relative
                  group
                "
              >
                {link.name}

                <span
                  className="
                    absolute
                    left-0
                    -bottom-2
                    w-0
                    h-0.5
                    bg-blue-600
                    group-hover:w-full
                    transition-all
                  "
                />
              </a>
            ))}

            <Button
              onClick={() => {
                document.getElementById("booking")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Book Appointment
            </Button>
          </nav>

          {/* Mobile Button */}

          <button
            onClick={() => setOpen(!open)}
            className="
              lg:hidden
              text-xl
              sm:text-2xl
              text-slate-800
            "
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}

        {open && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            className="
              lg:hidden
              bg-white
              rounded-2xl
              sm:rounded-3xl
              shadow-xl
              p-5
              sm:p-6
              mb-4
              sm:mb-5
            "
          >
            <div className="flex flex-col gap-4 sm:gap-5">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="
                    text-slate-700
                    font-medium
                    text-base
                  "
                >
                  {link.name}
                </a>
              ))}

              <Button
                onClick={() => {
                  document.getElementById("booking")?.scrollIntoView({
                    behavior: "smooth",
                  });
                  setOpen(false);
                }}
                className="bg-blue-600 text-white w-full"
              >
                Book Appointment
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}