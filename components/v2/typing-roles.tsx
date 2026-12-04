"use client";

import { useEffect, useState } from "react";

interface TypingRolesProps {
  roles: string[];
  className?: string;
}

/** Types out each role, pauses, deletes it, then moves to the next one. */
export function TypingRoles({ roles, className = "" }: TypingRolesProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = roles[roleIndex];
    let delay = deleting ? 35 : 70;

    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 300;

    const timer = setTimeout(() => {
      if (!deleting && text === full) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setRoleIndex(i => (i + 1) % roles.length);
      } else {
        setText(full.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex, roles]);

  return (
    <span className={className} aria-label={roles.join(", ")}>
      {text}
      <span className="ml-0.5 inline-block w-[2px] h-[1em] align-[-0.1em] bg-current animate-pulse" />
    </span>
  );
}
