'use client';

import { CalendarDays, Mail } from "lucide-react";
import { getCalApi } from "@calcom/embed-react";
import BlurFadeLoop from "./ui/blur-fade";
import {
  IconBrandGithub,
  IconBrandLeetcode,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import { SocialsWithHoverCard } from "./socialhovercards";
import { Mascot } from "page-mascot";
import { CornerFrame } from "./ui/Learnaboutbutton";
import ProjectCard from "./Project";
import { MdArrowOutward } from "react-icons/md";
import Blogs from "./Blogs";
import Link from "next/link";
import Skills from "./skills";
import { FaNodeJs, FaPython } from "react-icons/fa";
// import { GoVideo } from "react-icons/go";
import { RiNextjsFill } from "react-icons/ri";
import { BiLogoPostgresql } from "react-icons/bi";
import { TbBrandSocketIo } from "react-icons/tb";
import { SiRedis, SiExpress, SiTerraform } from "react-icons/si";
import { TbLambda, TbBucket } from "react-icons/tb";

const SOCIALS = [
  {
    id: "twitter",
    label: "Twitter",
    href: "https://x.com/home",
    Icon: IconBrandX,
    image: "/twitter-card.png",
    iconClassName: "text-neutral-600 dark:text-white",
  },
  {
    id: "linkedin",
    label: "Linkedin",
    href: "https://www.linkedin.com/in/sagar-rawat-cloud-devops",
    Icon: IconBrandLinkedin,
    image: "/linkdn.png",
    iconClassName: "text-neutral-600 dark:text-white",
  },
  {
    id: "github",
    label: "Github",
    href: "https://github.com/SagarRawat24",
    Icon: IconBrandGithub,
    image: "/github-card.png",
    iconClassName: "text-black/80 dark:text-white",
  },
  {
    id: "leetcode",
    label: "Leetcode",
    href: "https://leetcode.com/u/SagarRawat24/",
    Icon: IconBrandLeetcode,
    image: "/leetcode-card.png",
    iconClassName: "text-black/80 dark:text-white",
  },
] as const;

const blogs = [
  {
    title: "Streamlining Kubernetes secrets with external secret operator",
    link: "https://sagarrawatt.hashnode.dev/streamlining-kubernetes-secrets-externalsecret-operator?utm_source=hashnode&utm_medium=feed",
  },
];

const buttonClassName =
  "flex items-center px-3 sm:px-4 py-1.5 sm:py-1 gap-x-1 text-[12px] sm:text-[13px] font-medium " +
  "bg-gray-100 dark:bg-[#2E2E2E] text-gray-700 dark:text-white " +
  "border border-gray-200 dark:border-[#2E2E2E] hover:bg-gray-200 dark:hover:bg-white/20 " +
  "duration-200 inset-shadow-sm rounded-[4px] whitespace-nowrap";

const actionButtonBase =
  "flex flex-1 sm:flex-none items-center justify-center gap-x-1.5 rounded-[3px] px-4 sm:px-5 py-2 sm:py-1.5 " +
  "text-[13px] font-medium whitespace-nowrap cursor-pointer " +
  "shadow-[0_3px_10px_rgb(0,0,0,0.2)] inset-shadow-sm duration-200";

// FIX 1: annotate with `Variants` so `ease` is checked as a cubic-bezier
// tuple instead of being widened to `number[]`.
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, filter: "blur(14px)", y: 14 },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

function ScrollReveal({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reducedMotion ? 0 : 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Same divider everywhere, so vertical rhythm is consistent on every screen size.
function Divider() {
  return (
    <motion.div
      variants={item}
      className="my-12 h-px w-full bg-gradient-to-r from-transparent via-neutral-500
       to-transparent sm:my-16"
    />
  );
}

// Section heading. No left margin: the page container already provides the gutter.
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <motion.div variants={item} className="h-fit w-fit">
      {/* FIX 2: removed `variant={item}` (CornerFrame's `variant` is a style
          selector: "light" | "default" | "accent", not a motion variants object) */}
      <CornerFrame
        size="sm"
        className="[--cf-size:6px] [--cf-thickness:2px] [--cf-offset:1px] text-lg text-black dark:text-white bg-[#FFFFFF] dark:bg-[#0A0A0A]"
        cornerClassName="border-black dark:border-white/50"
      >
        {children}
      </CornerFrame>
    </motion.div>
  );
}

const EMAIL = "sagarrawat2491@gmail.com";
const SUBJECT = "Hello from your portfolio";
const BODY = "Hi Sagar,\n\n";

const handleMail = () => {
  const subject = encodeURIComponent(SUBJECT);
  const body = encodeURIComponent(BODY);
  const isMobile = /Android|iPhone|iPad/i.test(navigator.userAgent);

  if (isMobile) {
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  } else {
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${subject}&body=${body}`,
      "_blank",
      "noopener,noreferrer"
    );
  }
};

export default function Hero() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
        styles: { branding: { brandColor: "#000000" } },
      });
    })();
  }, []);

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);

  function handleMove(e: React.MouseEvent<HTMLAnchorElement>) {
    setPosition({ x: e.clientX, y: e.clientY });
  }

  const activeSocial = SOCIALS.find((s) => s.id === hoveredId) ?? null;

  return (
    <>
      {/* One horizontal gutter for the whole page (px-4 → px-6). Children add no side padding. */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto min-h-screen w-full max-w-2xl px-4 pt-8 sm:px-6 "
      >
        {/* Profile */}
        <motion.div variants={item} className="flex items-start gap-1 sm:gap-3">
          <div className="shrink-0">
            <Mascot
              directions="/mascots/sagar-directions.webp"
              reactions="/mascots/sagar-reactions.webp"
              size={100}
              label="Sagar's interactive mascot"
            />
          </div>

          <div className="mt-7 h-fit min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="truncate text-xl font-bold sm:text-2xl">Sagar Rawat</h1>
              <img
                src="/bluetick.png"
                alt="Verified"
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
            </div>

            <BlurFadeLoop />
          </div>
        </motion.div>

        {/* Intro */}
        <motion.div variants={item} className="w-full pb-5">
          <ul className="list-disc space-y-3 pl-5 pt-5 text-[15px] leading-relaxed sm:space-y-4 sm:pt-6 sm:text-[16px] dark:text-white/95">
            <li>
              Hey Sagar a full-stack developer who ships scalable web apps & cloud infrastructure.
              Built a real-time group chat app and Terraform-provisioned infrastructure on the cloud.
            </li>
            <li>
              Currently exploring generative AI, from LLMs and prompt engineering to building RAG pipelines.
            </li>
          </ul>
        </motion.div>

        {/* Actions: equal-width side by side on phones, natural width from sm up */}
        <motion.div variants={item} className="flex w-full gap-3 sm:gap-4">
          <button
            type="button"
            data-cal-namespace="30min"
            data-cal-link="https://cal.com/sagar-rawat-5s8ai7/30min"
            data-cal-config='{"layout":"month_view"}'
            className={
              actionButtonBase +
              " border border-gray-200 bg-black/90 text-white hover:bg-black/75 dark:bg-gray-100 dark:text-black"
            }
          >
            <CalendarDays size={12} className="my-auto dark:text-black/90" />
            Book a call
          </button>

          <button
            type="button"
            onClick={handleMail}
            className={
              actionButtonBase +
              " border border-gray-200 bg-gray-100 text-gray-700 hover:bg-gray-200 " +
              "dark:border-[#2E2E2E] dark:bg-[#2E2E2E] dark:text-white dark:hover:bg-white/20"
            }
          >
            <Mail
              size={14}
              className="my-auto text-neutral-600 hover:animate-pulse dark:text-white"
            />
            Send a Mail
          </button>
        </motion.div>

        {/* Socials */}
        <motion.div
          variants={item}
          className="mb-2 mt-6 flex w-fit text-base font-semibold sm:mt-8"
        >
          <span className="text-black dark:text-white/35">Here are my</span>
          <span className="ml-1 text-black dark:text-white">Social</span>
        </motion.div>

        {/* flex-wrap: 4 buttons no longer overflow narrow screens */}
        <motion.div variants={item} className="flex flex-wrap gap-2 py-2 text-base font-semibold">
          {SOCIALS.map(({ id, label, href, Icon, iconClassName }) => (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              onMouseEnter={() => setHoveredId(id)}
              onMouseMove={handleMove}
              onMouseLeave={() => setHoveredId((current) => (current === id ? null : current))}
              className={buttonClassName}
            >
              <Icon size={16} className={`my-auto hover:animate-pulse ${iconClassName}`} />
              {label}
            </a>
          ))}
        </motion.div>

        <Divider />

        {/* Projects */}
        <SectionTitle>Projects</SectionTitle>

        <motion.div variants={item} className="grid gap-4 py-4 sm:gap-5">
          <ScrollReveal><ProjectCard
            image="/chatapp.png"
            name="Twin"
            description="Scalable real-time chat app with Socket.IO, Redis pub/sub and PostgreSQL."
            githubLink="https://github.com/SagarRawat24/Twin-Scalable-Chat-WebApp"
            liveLink="https://your-demo-link.com"
            tech={[
              { name: "Next.js", icon: <RiNextjsFill /> },
              { name: "Node.js", icon: <FaNodeJs /> },
              { name: "Express", icon: <SiExpress /> },
              { name: "PostgreSQL", icon: <BiLogoPostgresql /> },
              { name: "Socket.IO", icon: <TbBrandSocketIo /> },
              { name: "Redis", icon: <SiRedis /> },
            ]}
          /></ScrollReveal>

          {/* project 2 */}
          <ScrollReveal><ProjectCard
            image="/pii-readactt.png"
            name="EventDriven-Pii-Redaction-AWS-project"
            description="Event-driven PII redaction pipeline on AWS using S3 triggers and Lambda."
            githubLink="https://github.com/SagarRawat24/EventDriven-Pii-Redaction-AWS-project"
            liveLink="https://your-demo-link.com"
            tech={[
              { name: "Next.js", icon: <RiNextjsFill /> },
              { name: "Node.js", icon: <FaNodeJs /> },
              { name: "Express", icon: <SiExpress /> },
              { name: "Python", icon: <FaPython /> },
              { name: "AWS S3", icon: <TbBucket /> },
              { name: "AWS Lambda", icon: <TbLambda /> },
            ]}
          /></ScrollReveal>

          {/* project 3 */}
          <ScrollReveal><ProjectCard
            image="/terraform-architecture-black.png"
            name="Provisioning infrastructure using terraform"
            description="Implement resilent & scalable 2 teir infrastructure for application in AWS using Terraform."
            githubLink="https://github.com/SagarRawat24/provisioning-2teir-infrastucture"
            liveLink="https://your-demo-link.com"
            tech={[
              { name: "Aws", icon: <RiNextjsFill /> },
              { name: "Terraform", icon: <SiTerraform /> },
            ]}
          /></ScrollReveal>
        </motion.div>

        {/* A link styled as a button (no <button> nested inside <a>) */}
        <motion.div variants={item} className="mt-4 flex justify-center">
          <Link
            href="/project"
            className="flex cursor-pointer items-center gap-x-1 whitespace-nowrap rounded-[3px] border border-gray-200 bg-gray-100 px-4 py-2 text-[13px] font-medium text-gray-700 shadow-[0_3px_10px_rgb(0,0,0,0.2)] transition-colors duration-200 inset-shadow-sm hover:bg-gray-200 dark:border-[#2E2E2E] dark:bg-[#2E2E2E] dark:text-white dark:hover:bg-white/20 sm:px-5 sm:py-1.5"
          >
            View All
            <MdArrowOutward
              size={14}
              className="my-auto text-neutral-600 hover:animate-pulse dark:text-white"
            />
          </Link>
        </motion.div>

        <Divider />

        {/* Skills */}
        <ScrollReveal><Skills /></ScrollReveal>

        <Divider />

        {/* Blogs */}
        {/* FIX 3: removed `variants={item}`; Blogs only accepts `blogs` and `heading` */}
        <ScrollReveal><Blogs blogs={blogs} /></ScrollReveal>

        <Divider />

        {/* Social hover card (mouse only, follows the cursor) */}
        <SocialsWithHoverCard
          image={activeSocial?.image ?? ""}
          visible={activeSocial !== null}
          position={position}
        />
      </motion.div>
    </>
  );
}
