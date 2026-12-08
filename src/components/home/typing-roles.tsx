"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";

const ROLES = ["Data Scientist", "Full-Stack Web Developer"];

export function TypingRoles() {
  const shouldReduceMotion = useReducedMotion();
  const [text, setText] = React.useState("");
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    if (shouldReduceMotion) return;

    const currentRole = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    // Set a timeout to handle typing and deleting
    const timeout = setTimeout(() => {
      if (!isDeleting && text === currentRole) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      } else {
        setText(
          currentRole.substring(
            0,
            isDeleting ? text.length - 1 : text.length + 1,
          ),
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex, shouldReduceMotion]);

  return (
    <div className="font-mono text-base sm:text-lg md:text-xl font-bold text-main flex items-center gap-1.5 min-h-8">
      <span className="sr-only">{ROLES.join(" & ")}</span>
      {shouldReduceMotion ? (
        <span aria-hidden="true">{ROLES.join(" & ")}</span>
      ) : (
        <>
          <span aria-hidden="true">{text}</span>
          <motion.span
            aria-hidden="true"
            animate={{
              opacity: [1, 0, 1],
              scaleY: [1, 1.25, 1],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-0.5 sm:w-1 h-4 sm:h-5 md:h-6 bg-main inline-block origin-center"
          />
        </>
      )}
    </div>
  );
}
