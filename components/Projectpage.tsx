"use client";

import { motion, type Variants } from "motion/react";
import { CornerFrame } from "./ui/Learnaboutbutton";
import ProjectCard from "./Project";
import { RiNextjsFill } from "react-icons/ri";
import { SiExpress, SiRedis, SiTerraform } from "react-icons/si";
import { TbBrandSocketIo, TbBucket, TbLambda } from "react-icons/tb";
import { FaNodeJs, FaPython, FaAws } from "react-icons/fa";
import { BiLogoPostgresql } from "react-icons/bi";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)", y: 14 },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <motion.div variants={item} className="h-fit w-fit">
      <CornerFrame
        size="sm"
        className="[--cf-size:6px] [--cf-thickness:2px] [--cf-offset:1px] text-2xl bg-[#FFFFFF] text-black dark:text-white dark:bg-[#0A0A0A]"
        cornerClassName="border-black dark:border-white/50"
      >
        {children}
      </CornerFrame>
    </motion.div>
  );
}

export default function ProjectPage() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="mx-auto mt-5 min-h-screen w-full max-w-2xl px-4 sm:px-6"
    >
      <SectionTitle>Project</SectionTitle>

      <div className="grid gap-3 py-4">
        <motion.div variants={item}>
          <ProjectCard
            image="/chatapp.png"
            name="Twin"
            description="Scalable real-time chat app with Socket.IO, Redis pub/sub and PostgreSQL."
            githubLink="https://github.com/SagarRawat24/Twin-Scalable-Chat-WebApp"
            tech={[
              { name: "Next.js", icon: <RiNextjsFill /> },
              { name: "Node.js", icon: <FaNodeJs /> },
              { name: "Express", icon: <SiExpress /> },
              { name: "PostgreSQL", icon: <BiLogoPostgresql /> },
              { name: "Socket.IO", icon: <TbBrandSocketIo /> },
              { name: "Redis", icon: <SiRedis /> },
            ]}
          />
        </motion.div>

        <motion.div variants={item}>
          <ProjectCard
            image="/pii-readactt.png"
            name="Event-Driven PII Redaction on AWS"
            description="Event-driven PII redaction pipeline on AWS using S3 triggers and Lambda."
            githubLink="https://github.com/SagarRawat24/EventDriven-Pii-Redaction-AWS-project"
            tech={[
              { name: "Next.js", icon: <RiNextjsFill /> },
              { name: "Node.js", icon: <FaNodeJs /> },
              { name: "Express", icon: <SiExpress /> },
              { name: "Python", icon: <FaPython /> },
              { name: "AWS S3", icon: <TbBucket /> },
              { name: "AWS Lambda", icon: <TbLambda /> },
            ]}
          />
        </motion.div>

        <motion.div variants={item}>
          <ProjectCard
            image="/terraform-architecture-black.png"
            name="2-Tier Infrastructure with Terraform"
            description="Resilient Multi-teir infrastructure  on AWS, provisioned with Terraform."
            githubLink="https://github.com/SagarRawat24/provisioning-2teir-infrastucture"
            tech={[
              { name: "AWS", icon: <FaAws /> },
              { name: "Terraform", icon: <SiTerraform /> },
            ]}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
