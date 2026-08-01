import { useState } from "react";
import { motion } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";

const questions = [
  {
    question: "How often should I visit a dentist?",
    answer:
      "We recommend visiting your dentist every 6 months for regular checkups and preventive care. Regular visits help detect problems early and maintain a healthy smile.",
  },
  {
    question: "Are dental implants painful?",
    answer:
      "Dental implants are performed using modern techniques and anesthesia to ensure maximum comfort. Most patients experience minimal discomfort during recovery.",
  },
  {
    question: "How long does Invisalign treatment take?",
    answer:
      "Treatment duration depends on your smile condition. Most Invisalign cases are completed within 6 to 18 months with regular checkups.",
  },
  {
    question: "Do you accept dental insurance?",
    answer:
      "Yes, our clinic works with many insurance providers. Our team can help you understand your coverage and available options.",
  },
  {
    question: "Can I book a same-day appointment?",
    answer:
      "Yes, we offer flexible scheduling options. Contact our team and we will try to arrange an appointment based on availability.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(null);

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 lg:py-28 bg-slate-50"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionTitle
          badge="FAQ"
          title="Frequently Asked Dental Questions"
          description="Everything you need to know before starting your dental treatment."
        />

        <div className="mt-10 sm:mt-14 space-y-4 sm:space-y-5">
          {questions.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.1,
              }}
              className="
                bg-white
                rounded-2xl
                sm:rounded-3xl
                shadow-sm
                border
                border-slate-100
                overflow-hidden
              "
            >
              <button
                onClick={() =>
                  setActive(active === index ? null : index)
                }
                className="
                  w-full
                  flex
                  items-center
                  justify-between
                  gap-4
                  p-5
                  sm:p-6
                  text-left
                "
              >
                <h3
                  className="
                    text-base
                    sm:text-lg
                    font-bold
                    text-slate-900
                    pr-2
                    leading-6
                  "
                >
                  {item.question}
                </h3>

                <div
                  className="
                    w-9
                    h-9
                    sm:w-10
                    sm:h-10
                    rounded-full
                    bg-blue-50
                    flex
                    items-center
                    justify-center
                    text-blue-600
                    shrink-0
                  "
                >
                  {active === index ? <FaMinus /> : <FaPlus />}
                </div>
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: active === index ? "auto" : 0,
                  opacity: active === index ? 1 : 0,
                }}
                className="overflow-hidden"
              >
                <p
                  className="
                    px-5
                    sm:px-6
                    pb-5
                    sm:pb-6
                    text-sm
                    sm:text-base
                    text-slate-600
                    leading-7
                    sm:leading-8
                  "
                >
                  {item.answer}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}