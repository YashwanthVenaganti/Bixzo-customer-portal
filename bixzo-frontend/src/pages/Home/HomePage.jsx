"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { Box } from "@mui/material";
import CitySelectorModal from "@/pages/CitySelector";
import Section1 from "./Section1";
import Section10 from "./Section10";
import Section11 from "./Section11";
import CollectionsPage from "./Section2";
import Section3 from "./Section3";
import Section4 from "./Section4";
import Section5 from "./Section5";
import MadeForEveryMoment from "./Section6";
import Section7 from "./Section7";
import Section8 from "./Section8";
import Section9 from "./Section9";

const pageVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      style={{ width: "100%" }}
    >
      {/* Smooth Top Scroll Progress Indicator */}
      <motion.div
        style={{
          scaleX: smoothProgress,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          backgroundColor: "#D7B791",
          transformOrigin: "0% 50%",
          zIndex: 1300,
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          width: "100%",
          minHeight: "100vh",
          display: "flow-root",
          background: {
            xs: "linear-gradient(to bottom, #5C1628 0px, #5C1628 70px, #FDF6F0 70px)",
            md: "linear-gradient(to bottom, #5C1628 0px, #5C1628 80px, #FDF6F0 80px)",
          },
        }}
      >
        <CitySelectorModal />
        <Section1 />
        <CollectionsPage />
        <Section3 />
        <Section4 />
        <Section5 />
        <MadeForEveryMoment />
        <Section7 />
        <Section8 />
        <Section9 />
        <Section10 />
        <Section11 />
      </Box>
    </motion.div>
  );
}