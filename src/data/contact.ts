import { ElementType } from "react";
import { ContactFormData } from "@/lib/schemas/contact";
import { LinkedinMono } from "@/components/icons/linkedin-mono";
import { FaEnvelope, FaMapPin } from "react-icons/fa6";
import { Github, GoogleScholar } from "@thesvg/react";

export interface FormFieldConfig {
  name: keyof ContactFormData;
  type: "text" | "email" | "textarea";
  autoComplete?: string;
  rows?: number;
  fullWidth?: boolean;
}

export interface ContactItem {
  label: string;
  value: string;
  href?: string;
  icon: ElementType;
  variant?: "mono";
  isExternal?: boolean;
}

export const FORM_FIELDS: FormFieldConfig[] = [
  {
    name: "name",
    type: "text",
    autoComplete: "name",
    fullWidth: false,
  },
  {
    name: "email",
    type: "email",
    autoComplete: "email",
    fullWidth: false,
  },
  {
    name: "subject",
    type: "text",
    autoComplete: "off",
    fullWidth: true,
  },
  {
    name: "message",
    type: "textarea",
    autoComplete: "off",
    rows: 5,
    fullWidth: true,
  },
];

export const CONTACTS: ContactItem[] = [
  {
    label: "Email",
    value: "fikrirzn@gmail.com",
    href: "mailto:fikrirzn@gmail.com",
    icon: FaEnvelope,
    isExternal: false,
  },
  {
    label: "LinkedIn",
    value: "fikrirouzan",
    href: "https://www.linkedin.com/in/fikrirouzan",
    icon: LinkedinMono,
    isExternal: true,
  },
  {
    label: "GitHub",
    value: "Fikri-Rouzan",
    href: "https://github.com/Fikri-Rouzan",
    icon: Github,
    variant: "mono",
    isExternal: true,
  },
  {
    label: "Google Scholar",
    value: "OmyVfqoAAAAJ",
    href: "https://scholar.google.com/citations?user=OmyVfqoAAAAJ",
    icon: GoogleScholar,
    variant: "mono",
    isExternal: true,
  },
  {
    label: "Location",
    value: "South Tangerang, Indonesia",
    icon: FaMapPin,
    isExternal: false,
  },
];
