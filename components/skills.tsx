"use client";

import { motion, type Variants } from "framer-motion";
import { FaAws } from "react-icons/fa";
import { CornerFrame } from "./ui/Learnaboutbutton";

type Skill = {
  name: string;
  slug?: string; // Simple Icons slug
  color?: string; // brand color for dark mode (hex, no "#")
  light?: string; // darker variant for light mode, only when the brand color has poor contrast on white
  emoji?: string;
  icon?: React.ReactNode; // custom icon (for brands missing from Simple Icons)
};


// AWS is no longer in Simple Icons, so it uses react-icons in AWS orange.
const AwsIcon = <FaAws className="h-5 w-5 shrink-0 text-[#FF9900]" aria-hidden />;

// One flat list: no categories. The flex-wrap layout below fills each row edge to edge.
const SKILLS: Skill[] = [
  { name: "React", slug: "react", color: "61DAFB", light: "149ECA" },
  { name: "Next", slug: "nextdotjs", color: "FFFFFF", light: "000000" },
  { name: "Express", slug: "express", color: "FACC15", light: "CA8A04" },
  { name: "Node", slug: "nodedotjs", color: "5FA04E" },
  { name: "PostgreSQL", slug: "postgresql", color: "4F8FCB" },
  { name: "MongoDB", slug: "mongodb", color: "47A248" },
  { name: "Redis", slug: "redis", color: "FF4438" },
  { name: "Drizzle", slug: "drizzle", color: "C5F74F", light: "6B8E00" },
  { name: "Zustand", emoji: "🐻" },
  { name: "Tanstack Query", slug: "reactquery", color: "FF4154" },
  { name: "Postman", slug: "postman", color: "FF6C37" },
  { name: "Tailwind", slug: "tailwindcss", color: "06B6D4" },
  { name: "shadcn", slug: "shadcnui", color: "E4E4E7", light: "18181B" },
  { name: "Motion", slug: "framer", color: "FF2D95" },
  { name: "JavaScript", slug: "javascript", color: "F7DF1E", light: "CBA600" },
  { name: "TypeScript", slug: "typescript", color: "3178C6" },
  { name: "Python", slug: "python", color: "3776AB" },
  { name: "SQL", slug: "mysql", color: "4479A1" },
  { name: "Git", slug: "git", color: "F05032" },
  { name: "GitHub", slug: "github", color: "C9D1D9", light: "181717" },
  { name: "Docker", slug: "docker", color: "2496ED" },
  { name: "Kubernetes", slug: "kubernetes", color: "326CE5" },
  { name: "Terraform", slug: "terraform", color: "844FBA" },
  { name: "AWS", icon: AwsIcon },
  { name: "Linux", slug: "linux", color: "FCC624", light: "CA8A04" },
];

// One orchestrated entrance for the whole grid.
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.02 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

const cdn = (slug: string, color?: string) =>
  `https://cdn.simpleicons.org/${slug}/${color}`;

function Logo({ skill }: { skill: Skill }) {
  if (skill.icon) return <>{skill.icon}</>;

  if (skill.slug) {
    const img = "h-5 w-5 shrink-0";
    // Same logo, theme-appropriate color. Only one image is visible at a time.
    if (skill.light) {
      return (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cdn(skill.slug, skill.light)}
            alt=""
            width={20}
            height={20}
            loading="lazy"
            className={`${img} dark:hidden`}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cdn(skill.slug, skill.color)}
            alt=""
            width={20}
            height={20}
            loading="lazy"
            className={`${img} hidden dark:block`}
          />
        </>
      );
    }
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={cdn(skill.slug, skill.color)}
        alt=""
        width={20}
        height={20}
        loading="lazy"
        className={img}
      />
    );
  }

  return (
    <span aria-hidden className="text-lg leading-none">
      {skill.emoji}
    </span>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills"
      className="mx-auto w-full max-w-5xl px-4 sm:px-6 "
    >
      <motion.div variants={item} className="h-fit w-fit">
        <CornerFrame
          
          size="sm"
          className="[--cf-size:6px] [--cf-thickness:2px] [--cf-offset:1px] text-lg text-black dark:text-white bg-[#FFFFFF] dark:bg-[#0A0A0A] sm:mb-10 mb-4"
          cornerClassName="border-black dark:border-white/50"
        >
          Skills
        </CornerFrame>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-6 sm:mt-0"
      >
        {/* Chips keep their natural width and grow to fill each row, so every
            row spans the full width at any screen size. */}
        <ul className="flex flex-wrap gap-2.5">
          {SKILLS.map((skill) => (
            <motion.li
              key={skill.name}
              variants={item}
              className="flex flex-auto items-center justify-center gap-2.5 whitespace-nowrap rounded-xs border px-4 py-2.5 text-sm font-medium transition-colors duration-200
                border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100
                dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-white/25 dark:hover:bg-white/[0.07]"
            >
              <Logo skill={skill} />
              <span>{skill.name}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}