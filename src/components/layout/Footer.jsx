import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaTooth,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-10
          "
        >
          {/* Brand */}

          <div>
            <div
              className="
                flex
                items-center
                gap-3
                mb-6
              "
            >
              {/* Tooth Logo */}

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
                  className="
                    text-xl
                    sm:text-2xl
                    font-black
                  "
                >
                  SmileCare
                </h2>

                <p
                  className="
                    text-xs
                    sm:text-sm
                    text-slate-400
                  "
                >
                  Premium Dental Clinic
                </p>
              </div>
            </div>

            <p
              className="
                text-slate-400
                leading-7
                text-sm
                sm:text-base
              "
            >
              Providing advanced dental treatments with experienced specialists
              and modern technology for a confident and healthy smile.
            </p>
          </div>

          {/* Treatments */}

          <div>
            <h3
              className="
                text-lg
                font-bold
                mb-5
                sm:mb-6
              "
            >
              Treatments
            </h3>

            <ul
              className="
                space-y-3
                sm:space-y-4
                text-slate-400
                text-sm
                sm:text-base
              "
            >
              <li className="hover:text-white transition cursor-pointer">
                Dental Implants
              </li>

              <li className="hover:text-white transition cursor-pointer">
                Invisalign
              </li>

              <li className="hover:text-white transition cursor-pointer">
                Cosmetic Dentistry
              </li>

              <li className="hover:text-white transition cursor-pointer">
                Teeth Whitening
              </li>
            </ul>
          </div>

          {/* Quick Links */}

          <div>
            <h3
              className="
                text-lg
                font-bold
                mb-5
                sm:mb-6
              "
            >
              Quick Links
            </h3>

            <ul
              className="
                space-y-3
                sm:space-y-4
                text-slate-400
                text-sm
                sm:text-base
              "
            >
              <li
                onClick={() =>
                  document
                    .getElementById("home")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="hover:text-white transition cursor-pointer"
              >
                Home
              </li>

              <li
                onClick={() =>
                  document
                    .getElementById("cta")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="hover:text-white transition cursor-pointer"
              >
                CTA
              </li>

              <li
                onClick={() =>
                  document
                    .getElementById("before-after")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="hover:text-white transition cursor-pointer"
              >
                Before & After
              </li>

              <li
                onClick={() =>
                  document
                    .getElementById("booking")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="hover:text-white transition cursor-pointer"
              >
                Booking
              </li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3
              className="
                text-lg
                font-bold
                mb-5
                sm:mb-6
              "
            >
              Contact Us
            </h3>

            <div
              className="
                space-y-4
                text-slate-400
                text-sm
                sm:text-base
              "
            >
              <p
                className="
                  flex
                  items-center
                  gap-3
                  break-all
                "
              >
                <FaPhoneAlt className="text-cyan-400 shrink-0" />
                +1 (555) 123-4567
              </p>

              <p
                className="
                  flex
                  items-center
                  gap-3
                  break-all
                "
              >
                <FaEnvelope className="text-cyan-400 shrink-0" />
                hello@smilecare.com
              </p>

              <p
                className="
                  flex
                  items-center
                  gap-3
                "
              >
                <FaMapMarkerAlt className="text-cyan-400 shrink-0" />
                New York, USA
              </p>
            </div>

            {/* Social Icons */}

            <div
              className="
                flex
                gap-3
                mt-6
              "
            >
              {[FaFacebookF, FaInstagram, FaTwitter].map((Icon, index) => (
                <button
                  key={index}
                  className="
                    w-10
                    h-10
                    rounded-full
                    bg-white/10
                    flex
                    items-center
                    justify-center
                    hover:bg-blue-600
                    transition
                  "
                >
                  <Icon />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}

      <div
        className="
          border-t
          border-white/10
          py-5
          sm:py-6
          px-4
          text-center
          text-slate-500
          text-xs
          sm:text-sm
        "
      >
        © {new Date().getFullYear()} SmileCare. All rights reserved.
      </div>
    </footer>
  );
}