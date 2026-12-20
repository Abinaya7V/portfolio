import type { ComponentType } from "react";
import {
  AudioLines,
  AudioWaveform,
  Cloud,
  Code2,
  Database,
  MonitorSmartphone,
  Network,
  Palette,
  ShieldCheck,
} from "lucide-react";
import { FaJava } from "react-icons/fa";
import {
  SiApache,
  SiBootstrap,
  SiC,
  SiCplusplus,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiRender,
  SiScikitlearn,
  SiTailwindcss,
} from "react-icons/si";

export type SkillIconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

export const SKILL_ICON_MAP: Record<string, SkillIconComponent> = {
  c: SiC,
  cpp: SiCplusplus,
  java: FaJava,
  javascript: SiJavascript,
  sql: Database,
  python: SiPython,
  html5: SiHtml5,
  css3: Palette, // SiCss3 not in installed react-icons/si
  bootstrap: SiBootstrap,
  tailwind: SiTailwindcss,
  responsive: MonitorSmartphone,
  nodejs: SiNodedotjs,
  express: SiExpress,
  php: SiPhp,
  postgresql: SiPostgresql,
  scikitlearn: SiScikitlearn,
  voice: AudioLines,
  mfcc: AudioWaveform,
  svm: Network,
  mongodb: SiMongodb,
  mysql: SiMysql,
  awsec2: Cloud, // SiAmazonaws / SiAmazonec2 not in installed react-icons/si
  awsrds: Database, // SiAmazonrds not in installed react-icons/si
  render: SiRender,
  cybersecurity: ShieldCheck,
  git: SiGit,
  github: SiGithub,
  figma: SiFigma,
  vscode: Code2, // SiVisualstudiocode not in installed react-icons/si
  apache: SiApache,
};
