"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { MOTION } from "@/lib/motion-tokens";

const SILK_EASE: [number, number, number, number] = [
  MOTION.ease[0],
  MOTION.ease[1],
  MOTION.ease[2],
  MOTION.ease[3],
];

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className="flex flex-col flex-grow w-full">{children}</div>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.26, ease: SILK_EASE }}
      className="flex flex-col flex-grow w-full"
    >
      {children}
    </motion.div>
  );
}
// END OF FILE
