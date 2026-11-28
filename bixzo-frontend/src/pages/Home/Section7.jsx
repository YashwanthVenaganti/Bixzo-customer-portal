"use client";

import { motion } from "motion/react";
import { Box, Typography } from "@mui/material";
import {
  CheckCircle2,
  Gift,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const promises = [
  {
    icon: <CheckCircle2 size={18} />,
    title: "Thoughtfully Curated",
    description: "Every box is assembled with intention.",
  },
  {
    icon: <Gift size={18} />,
    title: "Made for Every Moment",
    description: "From everyday snacking to celebrations and gifting.",
  },
  {
    icon: <ShoppingBag size={18} />,
    title: "Easy to Customise",
    description: "Create your own box with MIXZO.",
  },
  {
    icon: <Sparkles size={18} />,
    title: "Packed to Impress",
    description:
      "A beautiful unboxing experience from the first look to the last bite.",
  },
];

const headingVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const gridContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const imageRevealVariants = {
  hidden: { opacity: 0, y: 36, scale: 0.96 },
  visible: (customDelay) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      delay: customDelay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Section7() {
  return (
    <Box
      sx={{
        width: "100% !important",
        height: {
          xs: "auto !important",
          md: "100% !important",
        },
        minHeight: {
          xs: "auto !important",
          md: "100% !important",
        },
        background: "#FDF6F0 !important",
        backgroundColor: "#FDF6F0 !important",
        backgroundImage: "none !important",
        position: "relative !important",
        boxSizing: "border-box !important",
        overflow: "hidden !important",
        pb: {
          xs: "120px !important",
          sm: "150px !important",
          md: "160px !important",
          lg: "200px !important",
        },
      }}
    >
      <Box
        sx={{
          width: "100% !important",
          height: {
            xs: "auto !important",
            md: "100% !important",
          },
          minHeight: {
            xs: "auto !important",
            md: "540px !important",
            lg: "600px !important",
          },
          position: "relative !important",
          overflow: "visible !important",
          backgroundColor: "#FDF6F0 !important",
          backgroundImage: "url('/section7.svg') !important",
          backgroundSize: "cover !important",
          backgroundPosition: "center center !important",
          backgroundRepeat: "no-repeat !important",
          display: "flex !important",
          flexDirection: "column !important",
          justifyContent: "center !important",
          px: {
            xs: "18px !important",
            sm: "28px !important",
            md: "3.5% !important",
            lg: "4% !important",
          },
          pt: {
            xs: "64px !important",
            sm: "76px !important",
            md: "92px !important",
            lg: "110px !important",
          },
          pb: {
            xs: "175px !important",
            sm: "210px !important",
            md: "92px !important",
            lg: "110px !important",
          },
          boxSizing: "border-box !important",
        }}
      >
        {/* Left Content & Promise Cards */}
        <Box
          sx={{
            position: "relative !important",
            zIndex: "2 !important",
            width: {
              xs: "100% !important",
              md: "58% !important",
              lg: "60% !important",
            },
            maxWidth: "740px !important",
            my: "0px !important",
          }}
        >
          <motion.div
            variants={headingVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Typography
              sx={{
                fontFamily: "'Cormorant Garamond', serif !important",
                fontSize: {
                  xs: "26px !important",
                  sm: "32px !important",
                  md: "38px !important",
                  lg: "50px !important",
                },
                fontWeight: "500 !important",
                fontStyle: "normal !important",
                lineHeight: "100% !important",
                letterSpacing: "0% !important",
                textTransform: "uppercase",
                color: "#FFFFFF !important",
                mt: "0px !important",
                mb: {
                  xs: "8px !important",
                  md: "10px !important",
                },
              }}
            >
              Why BIXZO?
            </Typography>

            <Typography
              sx={{
                fontFamily: "'Source Serif 4', serif !important",
                fontSize: {
                  xs: "12.5px !important",
                  sm: "13.5px !important",
                  md: "14px !important",
                  lg: "14px !important",
                },
                fontWeight: "300 !important",
                fontStyle: "normal !important",
                lineHeight: "100% !important",
                letterSpacing: "0% !important",
                textAlign: "left",
                color: "#FFFFFF !important",
                mb: {
                  xs: "22px !important",
                  sm: "26px !important",
                  md: "24px !important",
                  lg: "30px !important",
                },
                mt: "4px !important",
              }}
            >
              Four small promises that add up to a box people remember.
            </Typography>
          </motion.div>

          <motion.div
            variants={gridContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <Box
              sx={{
                display: "grid !important",
                gridTemplateColumns: {
                  xs: "1fr !important",
                  sm: "1fr 1fr !important",
                },
                gap: {
                  xs: "12px !important",
                  sm: "14px !important",
                  md: "16px !important",
                  lg: "20px !important",
                },
                maxWidth: "740px !important",
                width: "100% !important",
                mb: "0px !important",
                mt: "4px !important",
              }}
            >
              {promises.map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={cardItemVariants}
                  whileHover={{ y: -5, scale: 1.015 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{ width: "100%" }}
                >
                  <Box
                    sx={{
                      display: "flex !important",
                      alignItems: "center !important",
                      gap: {
                        xs: "14px !important",
                        sm: "14px !important",
                        md: "16px !important",
                        lg: "22px !important",
                      },
                      width: "100% !important",
                      borderRadius: "24px",
                      minHeight: {
                        xs: "88px !important",
                        sm: "108px !important",
                        md: "112px !important",
                        lg: "125px !important",
                      },
                      height: {
                        xs: "auto !important",
                        md: "112px !important",
                        lg: "125px !important",
                      },
                      boxSizing: "border-box !important",
                      p: {
                        xs: "13px !important",
                        sm: "15px !important",
                        md: "16px !important",
                        lg: "20px !important",
                      },
                      background:
                        index === 0
                          ? "linear-gradient(90deg, #7B0725 0%, #621327 100%) !important"
                          : "#621327 !important",
                      transition:
                        "box-shadow 0.3s ease, background 0.3s ease",
                      "&:hover": {
                        boxShadow: "0 12px 28px rgba(0, 0, 0, 0.22)",
                        background:
                          "linear-gradient(90deg, #870A2B 0%, #6B162C 100%) !important",
                      },
                      mt: "4px !important",
                    }}
                  >
                    <Box
                      sx={{
                        width: {
                          xs: "28px !important",
                          lg: "32px !important",
                        },
                        height: {
                          xs: "28px !important",
                          lg: "40px !important",
                        },
                        minWidth: {
                          xs: "28px !important",
                          lg: "40px !important",
                        },
                        borderRadius: "50% !important",
                        backgroundColor: "#FDF6F0 !important",
                        color: "#4F1524 !important",
                        display: "flex !important",
                        justifyContent: "center !important",
                        alignItems: "center !important",
                      }}
                    >
                      {item.icon}
                    </Box>

                    <Box
                      sx={{
                        flex: "1 !important",
                        minWidth: 0,
                        display: "flex !important",
                        flexDirection: "column !important",
                        justifyContent: "center !important",
                        textAlign: "left !important",
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "'Cormorant Garamond', serif !important",
                          fontSize: {
                            xs: "15px !important",
                            sm: "16px !important",
                            md: "17px !important",
                            lg: "18px !important",
                          },
                          fontWeight: "500 !important",
                          fontStyle: "normal !important",
                          lineHeight: "100% !important",
                          letterSpacing: "0% !important",
                          color: "#FFFFFF !important",
                          mb: "6px !important",
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        sx={{
                          fontFamily: "'Source Serif 4', serif !important",
                          fontSize: {
                            xs: "12px !important",
                            sm: "12.5px !important",
                            md: "13px !important",
                            lg: "14px !important",
                          },
                          fontWeight: "300 !important",
                          fontStyle: "normal !important",
                          lineHeight: "130% !important",
                          letterSpacing: "0% !important",
                          color: "rgba(255,255,255,0.85) !important",
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>
                  </Box>
                </motion.div>
              ))}
            </Box>
          </motion.div>
        </Box>

        {/* Right Overlapping Snack Images — Moved further downside */}
        <Box
          sx={{
            position: "absolute !important",
            top: "auto !important",
            bottom: {
              xs: "-105px !important",
              sm: "-135px !important",
              md: "-145px !important",
              lg: "-195px !important",
            },
            right: {
              xs: "0px !important",
              md: "2% !important",
              lg: "3% !important",
            },
            zIndex: "3 !important",
            width: {
              xs: "100% !important",
              md: "38% !important",
              lg: "36% !important",
            },
            maxWidth: {
              xs: "100% !important",
              md: "410px !important",
              lg: "490px !important",
            },
            display: "flex !important",
            justifyContent: {
              xs: "center !important",
              md: "flex-end !important",
            },
            alignItems: "flex-end !important",
            gap: {
              xs: "8px !important",
              sm: "10px !important",
              md: "17px !important",
              lg: "17px !important",
            },
            pointerEvents: "none !important",
          }}
        >
          {/* Image 1 */}
          <motion.div
            custom={0.18}
            variants={imageRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            style={{ display: "contents" }}
          >
            <Box
              component="img"
              src="/snack1.svg"
              alt="Assorted snacks and pastries"
              sx={{
                width: {
                  xs: "43% !important",
                  sm: "35% !important",
                  md: "48% !important",
                  lg: "239px !important",
                },
                maxWidth: {
                  xs: "160px !important",
                  sm: "185px !important",
                  md: "195px !important",
                  lg: "239px !important",
                },
                height: {
                  xs: "220px !important",
                  sm: "275px !important",
                  md: "340px !important",
                  lg: "431px !important",
                },
                flex: "0 0 auto !important",
                objectFit: "cover !important",
                borderRadius: "24px !important",
                overflow: "hidden !important",
                clipPath: "inset(0 round 24px)",
                display: "block !important",
              }}
            />
          </motion.div>

          {/* Image 2 */}
          <motion.div
            custom={0.32}
            variants={imageRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            style={{ display: "contents" }}
          >
            <Box
              component="img"
              src="/snack2.svg"
              alt="Assorted snacks and pastries"
              sx={{
                width: {
                  xs: "43% !important",
                  sm: "35% !important",
                  md: "48% !important",
                  lg: "239px !important",
                },
                maxWidth: {
                  xs: "160px !important",
                  sm: "185px !important",
                  md: "195px !important",
                  lg: "239px !important",
                },
                height: {
                  xs: "220px !important",
                  sm: "275px !important",
                  md: "340px !important",
                  lg: "431px !important",
                },
                flex: "0 0 auto !important",
                objectFit: "cover !important",
                borderRadius: "24px !important",
                overflow: "hidden !important",
                clipPath: "inset(0 round 24px)",
                display: "block !important",
              }}
            />
          </motion.div>
        </Box>
      </Box>
    </Box>
  );
}