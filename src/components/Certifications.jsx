
import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  ExternalLink,
  CalendarDays,
  GraduationCap,
} from "lucide-react";

// CERTIFICATIONS DATA
const certifications = [
  {
    title: "Python Full Stack Development",
    organization: "QLith Innovation Pvt. Ltd.",
    duration: "2 Months",
    date: "Aug 2026",
    image: "/python.jpeg",
    link: "#",
    color: "from-violet-600 to-purple-950",
    accent: "border-violet-400/40",
  },
  {
    title: "AI & Machine Learning Training",
    organization: "Nirman Organization · GITAM",
    duration: "2.5 Months",
    date: "2026",
    image: "/certificates/ai-ml.png",
    link: "#",
    color: "from-emerald-500 to-green-950",
    accent: "border-emerald-400/40",
  },
  {
    title: "Certificate of Strategic Leadership",
    organization: "QLith Innovation Pvt. Ltd.",
    duration: "Recognition",
    date: "Innovation Week 2026",
    image: "/certificates/strategic-leadership.png",
    link: "#",
    color: "from-amber-500 to-orange-950",
    accent: "border-amber-400/40",
  },
  {
    title: "Certificate of Winning Project",
    organization: "QLith Innovation Pvt. Ltd.",
    duration: "Achievement",
    date: "Innovation Week 2026",
    image: "/certificates/winning-project.png",
    link: "#",
    color: "from-pink-600 to-rose-950",
    accent: "border-pink-400/40",
  },
];

// SAME ANIMATED BACKGROUND AS ACHIEVEMENTS
function CertificationBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">

      {/* Base Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#020807] via-[#090713] to-[#05030b]" />

      {/* Emerald Glow */}
      <motion.div
        animate={{
          x: [0, 55, -25, 0],
          y: [0, -35, 30, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 17,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-emerald-500/20 blur-[140px]"
      />

      {/* Violet Glow */}
      <motion.div
        animate={{
          x: [0, -45, 30, 0],
          y: [0, 35, -25, 0],
          scale: [1, 0.9, 1.15, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-40 top-1/4 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[150px]"
      />

      {/* Bottom Green Glow */}
      <motion.div
        animate={{
          x: [0, 35, -30, 0],
          y: [0, -25, 20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-52 left-1/3 h-[420px] w-[420px] rounded-full bg-green-500/10 blur-[140px]"
      />

      {/* Animated Grid */}
      <motion.div
        animate={{
          backgroundPosition: ["0px 0px", "48px 48px"],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(139,92,246,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.2) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Bottom Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#020504]/70" />

    </div>
  );
}

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="relative isolate overflow-hidden bg-[#020504] px-5 py-14 text-white sm:px-8 lg:px-16"
    >

      {/* ANIMATED BACKGROUND */}
      <CertificationBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mb-12 mt-4 px-4 text-center"
        >

          {/* Background Watermark */}
          <span className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-6xl font-black tracking-[12px] text-white/[0.025] sm:text-8xl lg:text-9xl">
            CERTIFICATE
          </span>

          <h2 className="text-3xl font-bold tracking-[3px] text-white sm:text-5xl lg:text-6xl">
            <span className="text-emerald-400">—</span>{" "}
            MY CERTIFICATIONS{" "}
            <span className="text-violet-400">—</span>
          </h2>

        </motion.div>

        {/* CERTIFICATE CARDS */}
        <div className="flex flex-wrap justify-center gap-6 px-2 pb-6 pt-5">

          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{
                opacity: 0,
                y: 45,
                scale: 0.94,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.65,
                delay: index * 0.16,
                ease: "easeOut",
              }}
              whileHover={{
                y: -10,
                scale: 1.025,
                transition: { duration: 0.3 },
              }}
              className="group relative h-[370px] w-[250px] flex-shrink-0 sm:w-[280px]"
            >

              {/* ENVELOPE BACK */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-[78%] rounded-xl border ${cert.accent} bg-gradient-to-br ${cert.color} shadow-[0_12px_30px_rgba(0,0,0,0.3)]`}
              />

              {/* CERTIFICATE PAPER */}
              <div className="absolute left-[7%] top-0 z-10 h-[200px] w-[86%] overflow-hidden rounded-t-xl border border-[#d5c9b9] bg-[#f3f0e9] shadow-lg transition-all duration-700 ease-out group-hover:-translate-y-12 group-hover:scale-[1.03]">

                <div className="px-3 pt-3 text-center">

                  {/* Decorative Line */}
                  <div className="flex items-center justify-center gap-2 text-[#947e72]">
                    <span className="h-px flex-1 bg-[#b8a79a]" />
                    <span className="text-lg">❧</span>
                    <span className="h-px flex-1 bg-[#b8a79a]" />
                  </div>

                  {/* Seal */}
                  <div className="mx-auto mt-4 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#682d39] bg-[#7b3541] shadow-md">
                    <Award size={20} className="text-[#e7c9a9]" />
                  </div>

                  <h3 className="mt-2 font-serif text-xl font-bold tracking-wide text-[#263452] sm:text-2xl">
                    CERTIFICATE
                  </h3>

                  <p className="mt-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-[#75685f]">
                    OF COMPLETION & ACHIEVEMENT
                  </p>

                  {/* Certificate Image */}
                  <div className="absolute inset-x-3 bottom-2 top-[140px] overflow-hidden rounded-md bg-white">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                </div>
              </div>

              {/* ENVELOPE FRONT */}
              <div className="absolute bottom-0 left-0 right-0 z-20 h-[68%] overflow-hidden rounded-b-xl border-x border-b border-white/20">

                {/* Envelope Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-95`}
                />

                {/* Envelope Flap */}
                <div className="absolute inset-x-0 top-0 h-10 bg-black/10 [clip-path:polygon(0_0,100%_0,50%_100%)]" />

                {/* Shine */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/5" />

                {/* Certificate Details */}
                <div className="relative z-10 flex h-full flex-col items-center px-4 pt-8 text-center">

                  <h3 className="min-h-[48px] text-base font-bold leading-6 text-white sm:text-lg">
                    {cert.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] text-white/90">
                    <span className="flex items-center gap-2">
                      <GraduationCap size={14} />
                      {cert.organization}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-2 text-[11px] text-white/80">
                    <CalendarDays size={14} />
                    {cert.date}
                    <span className="text-white/40">•</span>
                    {cert.duration}
                  </div>

                  {/* VIEW CERTIFICATE */}
                  <a
                    href={
                      cert.link && cert.link !== "#"
                        ? cert.link
                        : cert.image
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto mb-5 inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/15 px-5 py-2.5 text-xs font-bold text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/25 sm:text-sm"
                  >
                    View Certificate
                    <ExternalLink size={14} />
                  </a>

                </div>
              </div>

              {/* ENVELOPE SIDE DETAILS */}
              <div className="absolute bottom-0 left-0 z-30 h-[68%] w-1.5 rounded-bl-xl bg-white/10" />

              <div className="absolute bottom-0 right-0 z-30 h-[68%] w-1.5 rounded-br-xl bg-black/15" />

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Certifications;
