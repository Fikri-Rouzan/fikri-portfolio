import { ElementType } from "react";
import { LinkedinMono } from "@/components/icons/linkedin-mono";
import { FaEnvelope } from "react-icons/fa6";
import { Github, GoogleScholar } from "@thesvg/react";

export interface SocialContact {
  name: string;
  href: string;
  icon: ElementType;
  variant?: "mono";
  isExternal?: boolean;
}

export const SOCIAL_CONTACTS: SocialContact[] = [
  {
    name: "Email",
    href: "mailto:fikrirzn@gmail.com",
    icon: FaEnvelope,
    isExternal: false,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/fikrirouzan",
    icon: LinkedinMono,
    isExternal: true,
  },
  {
    name: "GitHub",
    href: "https://github.com/Fikri-Rouzan",
    icon: Github,
    variant: "mono",
    isExternal: true,
  },
  {
    name: "Google Scholar",
    href: "https://scholar.google.com/citations?user=OmyVfqoAAAAJ",
    icon: GoogleScholar,
    variant: "mono",
    isExternal: true,
  },
];
