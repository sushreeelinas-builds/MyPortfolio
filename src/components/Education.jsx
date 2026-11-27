
import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  CalendarDays,
  MapPin,
  Award,
  School,
} from "lucide-react";

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    place: "GITAM, Bhubaneswar",
    period: "2025 – Present",
    detail:
      "Currently pursuing MCA with a focus on software development, programming, web technologies.",
    icon: GraduationCap,
    type: "Post Graduation",
    color: "from-violet-500 to-purple-600",
    status: "Currently Studying",
  },
  {
  degree: "Bachelor of Science (Chemistry)",
  place: "Adikavi Sarala Das (Degree) College, Tirtol",
  period: "2022 – 2025",
  detail:
    "Studied Chemistry, developing analytical thinking, scientific knowledge, and problem-solving skills.",
  icon: BookOpen,
  type: "Graduation",
  color: "from-emerald-400 to-green-600",
  status: "74%",
},
{
  degree: "Higher Secondary",
  place: "Adikavi Sarala Das (Degree) College, Tirtol",
  period: "2021 – 2022",
  detail:
    "Built a strong foundation in science, mathematics, and analytical reasoning.",
  icon: School,
  type: "Intermediate",
  color: "from-purple-400 to-violet-600",
  status: "79.83%",
},
{
  degree: "Matriculation",
  place: "Purna Chandra Government High School, Raghunathpur",
  period: "2019 – 2020",
  detail:
    "Developed foundational knowledge in mathematics, science, and core academic subjects.",
  icon: Award,
  type: "Secondary Education",
  color: "from-green-400 to-emerald-600",
  status: "78%",
},
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative isolate overflow-hidden bg-[#050505] px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-20"
    >
      {/* Animated Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <motion.div
          animate={{
            x: [0, 100, -50, 0],
            y: [0, 80, -40, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-green-600/20 blur-[120px]"
        />

        <motion.div
          animate={{
            x: [0, -100, 60, 0],
            y: [0, -60, 100, 0],
            scale: [1, 0.8, 1.3, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 top-40 h-[450px] w-[450px] rounded-full bg-violet-600/20 blur-[130px]"
        />

        <motion.div
          animate={{
            x: [0, 80, -80, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-emerald-500/10 blur-[110px]"
        />

        {/* Grid Background */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mb-10 text-center"
        >
          <span className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-6xl font-black tracking-[12px] text-white/[0.025] sm:text-8xl lg:text-9xl">
            EDUCATION
          </span>

          <h2 className="mb-20 text-3xl font-bold tracking-[3px] text-white sm:text-5xl">
            <span className="text-emerald-400">—</span>{" "}
            MY EDUCATIONAL JOURNEY.{" "}
            <span className="text-violet-400">—</span>
          </h2>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative mx-auto w-full max-w-5xl">

          {/* Center Timeline Line */}
          <div className="absolute bottom-10 left-[21px] top-10 w-[2px] bg-gradient-to-b from-green-400 via-violet-500 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10">

            {education.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={item.degree}
                  initial={{
                    opacity: 0,
                    x: isLeft ? -40 : 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.15,
                  }}
                  className={`relative flex items-start gap-4 md:grid md:grid-cols-[1fr_48px_1fr] md:gap-0`}
                >

                  {/* Left Card */}
                  {isLeft ? (
                    <div className="hidden md:block md:col-start-1 md:col-end-2 md:pr-3">
                      <EducationCard item={item} />
                    </div>
                  ) : (
                    <div className="hidden md:block md:col-start-1 md:col-end-2" />
                  )}

                  {/* Fixed Timeline Icon */}
                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-[#101515] to-[#17121f] shadow-[0_0_20px_rgba(34,197,94,0.18)] md:col-start-2 md:row-start-1 md:mx-auto md:h-11 md:w-11">
                    <div
                      className={`absolute inset-0 rounded-full bg-gradient-to-br ${item.color} opacity-20`}
                    />
                    <Icon
                      size={21}
                      className="relative text-white"
                      strokeWidth={2}
                    />
                  </div>

                  {/* Right Card */}
                  {!isLeft ? (
                    <div className="hidden md:block md:col-start-3 md:col-end-4 md:pl-3">
                      <EducationCard item={item} />
                    </div>
                  ) : (
                    <div className="hidden md:block md:col-start-3 md:col-end-4" />
                  )}

                  {/* Mobile Card */}
                  <div className="min-w-0 flex-1 md:hidden">
                    <EducationCard item={item} />
                  </div>
                </motion.div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}

function EducationCard({ item }) {
  return (
    <div className="group relative w-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-green-400/40 hover:bg-white/[0.07] hover:shadow-[0_0_35px_rgba(34,197,94,0.12)]">

      {/* Card Top */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
        <span
          className={`rounded-full bg-gradient-to-r ${item.color} bg-clip-text text-sm font-bold text-transparent`}
        >
          {item.type}
        </span>

        <span className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-gray-300">
          <CalendarDays size={11} />
          {item.period}
        </span>
      </div>

      {/* Degree */}
      <h3 className="mb-2 text-lg font-bold leading-snug text-white transition-colors group-hover:text-green-300 sm:text-xl">
        {item.degree}
      </h3>

      {/* Institution */}
      <p className="mb-3 flex items-start gap-2 text-sm leading-6 text-gray-400">
        <MapPin
          size={16}
          className="mt-1 shrink-0 text-green-400"
        />
        {item.place}
      </p>

      {/* Description */}
      {item.detail && (
        <p className="text-sm leading-6 text-gray-400">
          {item.detail}
        </p>
      )}

      {/* Achievement */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
        <span className="text-xs text-gray-500">
          Academic Achievement
        </span>

        <span className="rounded-lg border border-green-400/20 bg-green-400/10 px-3 py-1.5 text-sm font-semibold text-green-300">
          {item.status}
        </span>
      </div>

      {/* Hover Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-green-500/5 to-violet-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  );
}
