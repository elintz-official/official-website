"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Eye, Target } from "lucide-react";
import { SectionTitle } from "../../components/SectionTitle";

const cards = [
  {
    title: "Mission",
    body: "Make EV ownership practical, intelligent, and scalable across Indian markets.",
    Icon: Target
  },
  {
    title: "Vision",
    body: "Become a trusted EV technology and mobility brand with strong product, support, and operational systems.",
    Icon: Eye
  },
  {
    title: "Team & R&D",
    body: "Cross-functional product, battery, software, and operations teams aligned around field performance.",
    Icon: Cpu
  }
];

export default function AboutPage() {
  const reducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.14
      }
    }
  };

  const cardVariants = {
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <main className="section-gap">
      <div className="container-shell space-y-10">
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionTitle
            eyebrow="About ELintz"
            title="A full-stack EV company with product, research, and growth in one loop."
            description="ELintz Pvt. Ltd. is based in Borapada, Dhenkanal, Odisha, and is focused on electric mobility products, research, and customer-centric service operations."
          />
        </motion.div>
        <motion.div
          className="grid gap-6 md:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
        >
          {cards.map(({ title, body, Icon }, index) => (
            <motion.article
              key={title}
              variants={cardVariants}
              whileHover={
                reducedMotion
                  ? {}
                  : {
                      y: -10,
                      scale: 1.02,
                      boxShadow: "0 28px 70px rgba(16, 19, 20, 0.16)"
                    }
              }
              className="card-surface group relative overflow-hidden p-8"
            >
              <div className="card-glow" />
              <motion.div
                className="icon-shell"
                animate={reducedMotion ? {} : { y: [0, -6, 0], rotate: [0, 1.5, 0] }}
                transition={{
                  duration: 3.2,
                  ease: "easeInOut",
                  repeat: Infinity,
                  delay: index * 0.25
                }}
              >
                <Icon className="h-6 w-6" />
              </motion.div>
              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-black/65">{body}</p>
              <div className="card-line" />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
