
import { motion } from "framer-motion";
import {
  Code2,
  Atom,
  Database,
  FileCode2,
  Cpu,
  BrainCircuit,
  GitBranch,
  Braces,
} from "lucide-react";

const outerTechnologies = [
  { Icon: Code2, color: "#61DAFB", label: "React" },
  { Icon: FileCode2, color: "#F7DF1E", label: "JavaScript" },
  { Icon: Cpu, color: "#60A5FA", label: "Python" },
  { Icon: GitBranch, color: "#FB923C", label: "Git" },
];

const innerTechnologies = [
  { Icon: Database, color: "#4ADE80", label: "MongoDB" },
  { Icon: Atom, color: "#61DAFB", label: "Web Development" },
  { Icon: BrainCircuit, color: "#A78BFA", label: "AI / ML" },
  { Icon: Braces, color: "#38BDF8", label: "Programming" },
];

function OrbitIcons({ technologies, radius, reverse = false }) {
  return (
    <motion.div
      className="absolute inset-0"
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{
        duration: reverse ? 45 : 65,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {technologies.map(({ Icon, color, label }, index) => {
        const angle =
          (index / technologies.length) * Math.PI * 2;

        const x = 50 + radius * Math.sin(angle);
        const y = 50 - radius * Math.cos(angle);

        return (
          <div
            key={label}
            title={label}
            className="absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0b1518] shadow-[0_0_15px_rgba(34,211,238,0.12)] transition-all duration-300 hover:scale-110 hover:border-cyan-400 sm:h-12 sm:w-12"
            style={{
              left: `${x}%`,
              top: `${y}%`,
            }}
          >
            {/* Keep icons upright */}
            <motion.div
              animate={{ rotate: reverse ? 360 : -360 }}
              transition={{
                duration: reverse ? 45 : 65,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <Icon size={21} color={color} strokeWidth={2} />
            </motion.div>
          </div>
        );
      })}
    </motion.div>
  );
}

export default function ProfileOrbit() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[600px] items-center justify-center">

      {/* Outer Orbit - Clockwise */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 65,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute h-[88%] w-[88%] rounded-full border border-white/[0.09]"
      />

      {/* Inner Orbit - Anticlockwise */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute h-[62%] w-[62%] rounded-full border border-cyan-400/[0.13]"
      />

      {/* Center Glow */}
      <div className="absolute h-[48%] w-[48%] rounded-full bg-cyan-400/10 blur-3xl" />

      {/* Outer Orbit Icons */}
      <OrbitIcons
        technologies={outerTechnologies}
        radius={44}
      />

      {/* Inner Orbit Icons */}
      <OrbitIcons
        technologies={innerTechnologies}
        radius={31}
        reverse
      />

      {/* Center Profile Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.65 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 h-[42%] w-[42%] rounded-full bg-gradient-to-br from-cyan-400 via-sky-400 to-violet-500 p-[3px] shadow-[0_0_30px_rgba(34,211,238,0.25)]"
      >
        <motion.img
          src="/sushree.png"
          alt="Sushree Elina Sahoo"
          animate={{ y: [0, -4, 0] }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-full w-full rounded-full border-2 border-[#111] bg-[#151515] object-cover object-top"
        />
      </motion.div>

    </div>
  );
}
