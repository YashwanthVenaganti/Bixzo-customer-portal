"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Box, Container, IconButton, Typography } from "@mui/material";
import {
  ChevronLeftRounded,
  ChevronRightRounded,
} from "@mui/icons-material";
import { apiClient } from "@/api";

const CARD_VARIANTS = ["dark", "light", "outlined"];
const AUTO_SCROLL_INTERVAL_MS = 4000;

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
      staggerChildren: 0.16,
      delayChildren: 0.12,
    },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Section9() {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchTestimonials = async () => {
      try {
        const response = await apiClient.get("/testimonials/public");
        if (!active) return;

        const payload = response?.data?.data ?? response?.data;

        const rawList = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.testimonials)
            ? payload.testimonials
            : Array.isArray(payload?.items)
              ? payload.items
              : Array.isArray(payload?.rows)
                ? payload.rows
                : [];

        const activeTestimonials = rawList
          .filter((item) => item?.is_active !== false)
          .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
          .map((item, idx) => ({
            id: item.id || `testimonial-${idx}`,
            quote: String(item.testimonial || item.quote || "")
              .replace(/^[“"\s]+|[”"\s]+$/g, "")
              .trim(),
            name: item.customer_name || item.name || "",
            role: item.organization || item.role || "",
            variant: CARD_VARIANTS[idx % CARD_VARIANTS.length],
          }));

        setTestimonials(activeTestimonials);
        setCurrentIndex(0);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      }
    };

    fetchTestimonials();

    return () => {
      active = false;
    };
  }, []);

  const isCarousel = testimonials.length > 3;

  useEffect(() => {
    if (!isCarousel || isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, AUTO_SCROLL_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [isCarousel, isPaused, testimonials.length]);

  if (testimonials.length === 0) {
    return null;
  }

  const visibleTestimonials = isCarousel
    ? [0, 1, 2].map((offset) => {
        const targetIdx = (currentIndex + offset) % testimonials.length;
        return {
          ...testimonials[targetIdx],
          variant: CARD_VARIANTS[offset],
        };
      })
    : testimonials;

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <Box
      component="section"
      sx={{
        width: "100% !important",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        backgroundColor: "#FFFFFF !important",
        backgroundImage: "none !important",
        boxSizing: "border-box !important",
        overflow: "hidden",
        pt: {
          xs: "48px !important",
          sm: "56px !important",
          md: "64px !important",
        },
        pb: {
          xs: "48px !important",
          sm: "56px !important",
          md: "64px !important",
        },
      }}
    >
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          width: "100% !important",
          boxSizing: "border-box !important",
          px: {
            xs: "16px !important",
            sm: "24px !important",
            md: "32px !important",
          },
        }}
      >
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          style={{ width: "100%" }}
        >
          <Box
            sx={{
              width: "100% !important",
              textAlign: "center",
              mb: {
                xs: "28px !important",
                sm: "36px !important",
                md: "48px !important",
              },
            }}
          >
            <Typography
              component="h2"
              sx={{
                fontFamily: "'Cormorant Garamond', serif !important",
                fontSize: {
                  xs: "24px !important",
                  sm: "32px !important",
                  md: "38px !important",
                  lg: "54px !important",
                },
                fontWeight: "500 !important",
                fontStyle: "normal !important",
                lineHeight: "105% !important",
                letterSpacing: "0% !important",
                textAlign: "center !important",
                textTransform: "uppercase !important",
                color: "#550011 !important",
                width: "100% !important",
              }}
            >
              BOXES PEOPLE TALK ABOUT
            </Typography>

            <Typography
              sx={{
                fontFamily: "'Source Serif 4', serif !important",
                fontSize: {
                  xs: "13px !important",
                  sm: "14px !important",
                  md: "15px !important",
                },
                fontWeight: "300 !important",
                fontStyle: "normal !important",
                lineHeight: "120% !important",
                letterSpacing: "0% !important",
                color: "#333333 !important",
                textAlign: "center !important",
                mt: {
                  xs: "10px !important",
                  md: "12px !important",
                },
              }}
            >
              Real moments. Real smiles. Real BIXZO experiences.
            </Typography>
          </Box>
        </motion.div>

        <motion.div
          key={isCarousel ? "carousel-wrapper" : testimonials.map((t) => t.id).join("-")}
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          style={{ width: "100%" }}
        >
          <Box
            onMouseEnter={() => isCarousel && setIsPaused(true)}
            onMouseLeave={() => isCarousel && setIsPaused(false)}
            sx={{
              width: "100% !important",
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                md: "repeat(3, auto)",
              },
              justifyContent: "center",
              gap: {
                xs: "20px",
                sm: "22px",
                md: "20px",
                lg: "28px",
              },
              alignItems: "stretch",
              pt: {
                xs: "0px !important",
                md: "18px !important",
                lg: "22px !important",
              },
              pb: {
                xs: "0px !important",
                md: "18px !important",
                lg: "22px !important",
              },
              boxSizing: "border-box",
            }}
          >
            {visibleTestimonials.map((item, index) => (
              <motion.div
                key={`${item.id}-${index}`}
                layout={isCarousel}
                variants={cardItemVariants}
                initial={isCarousel ? { opacity: 0.45, x: 28 } : "hidden"}
                animate={isCarousel ? { opacity: 1, x: 0 } : undefined}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  width: "100%",
                  minWidth: 0,
                  display:
                    isCarousel && index > 0
                      ? undefined
                      : "flex",
                  justifyContent: "center",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    transform: {
                      xs: "none",
                      md:
                        index === 1
                          ? "translateY(-18px)"
                          : "translateY(16px)",
                      lg:
                        index === 1
                          ? "translateY(-22px)"
                          : "translateY(18px)",
                    },
                    width: {
                      xs: "100% !important",
                      sm: "450px !important",
                    },
                    maxWidth: "450px !important",
                    mx: "auto !important",
                    height: {
                      xs: "auto",
                      md: "340px",
                      lg: "360px",
                    },
                    minHeight: {
                      xs: "270px",
                      md: "340px",
                    },
                    opacity: 1,
                    borderRadius: "20px",
                    boxSizing: "border-box",
                    p: {
                      xs: "22px !important",
                      sm: "24px !important",
                      md: "26px !important",
                      lg: "32px !important",
                    },
                    display: {
                      xs: isCarousel && index > 0 ? "none" : "flex",
                      md: "flex",
                    },
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor:
                      item.variant === "dark"
                        ? "#4A121D"
                        : item.variant === "light"
                          ? "#FBF5EF"
                          : "#FFFFFF",
                    border:
                      item.variant === "outlined"
                        ? "1px solid #D9D5D2"
                        : "none",
                    color: item.variant === "dark" ? "#FFFFFF" : "#292323",
                    transition:
                      "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease",
                    "&:hover": {
                      transform: {
                        xs: "translateY(-6px)",
                        md:
                          index === 1
                            ? "translateY(-24px)"
                            : "translateY(10px)",
                        lg:
                          index === 1
                            ? "translateY(-28px)"
                            : "translateY(12px)",
                      },
                      boxShadow: "0px 18px 36px rgba(74, 18, 29, 0.14)",
                    },
                  }}
                >
                  <Box>
                    <Typography
                      component="div"
                      sx={{
                        fontFamily:
                          "Georgia, 'Times New Roman', serif !important",
                        fontSize: {
                          xs: "32px",
                          sm: "34px",
                          md: "38px",
                          lg: "42px",
                        },
                        fontWeight: 700,
                        lineHeight: 0.8,
                        height: {
                          xs: "26px",
                          md: "30px",
                          lg: "34px",
                        },
                        color: item.variant === "dark" ? "#FFFFFF" : "#000000",
                        mb: {
                          xs: "10px !important",
                          md: "14px !important",
                          lg: "16px !important",
                        },
                        userSelect: "none",
                      }}
                    >
                      “
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: "'Cormorant Garamond', serif !important",
                        fontSize: {
                          xs: "15px !important",
                          sm: "16px !important",
                          md: "17px !important",
                          lg: "21px !important",
                        },
                        fontWeight: "400 !important",
                        fontStyle: "normal !important",
                        lineHeight: "135% !important",
                        letterSpacing: "0% !important",
                        color:
                          item.variant === "dark"
                            ? "#F5EDE8 !important"
                            : "#292323 !important",
                      }}
                    >
                      {item.variant === "dark"
                        ? `“ ${item.quote} ”`
                        : `“${item.quote}”`}
                    </Typography>
                  </Box>

                  <Box sx={{ width: "100%" }}>
                    <Box
                      sx={{
                        width: "100%",
                        height: "1px",
                        flexShrink: 0,
                        backgroundColor:
                          item.variant === "dark"
                            ? "rgba(255, 255, 255, 0.22)"
                            : item.variant === "light"
                              ? "rgba(0, 0, 0, 0.14)"
                              : "#D8D5D2",
                        mt: {
                          xs: "16px !important",
                          md: "20px !important",
                        },
                        mb: {
                          xs: "10px !important",
                          md: "12px !important",
                        },
                      }}
                    />

                    <Typography
                      sx={{
                        fontFamily: "'Cormorant Garamond', serif !important",
                        fontSize: {
                          xs: "14.5px !important",
                          sm: "15px !important",
                          md: "16px !important",
                          lg: "17px !important",
                        },
                        fontWeight: "400 !important",
                        fontStyle: "normal !important",
                        lineHeight: "115% !important",
                        letterSpacing: "0% !important",
                        color:
                          item.variant === "dark"
                            ? "#FFFFFF !important"
                            : "#292323 !important",
                        mb: "6px !important",
                      }}
                    >
                      {item.name}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: "'Source Serif 4', serif !important",
                        fontSize: {
                          xs: "12px !important",
                          sm: "13px !important",
                          md: "13px !important",
                          lg: "14px !important",
                        },
                        fontWeight: "300 !important",
                        fontStyle: "normal !important",
                        lineHeight: "125% !important",
                        letterSpacing: "0% !important",
                        color:
                          item.variant === "dark"
                            ? "rgba(255, 255, 255, 0.78) !important"
                            : "#4A4545 !important",
                      }}
                    >
                      {item.role}
                    </Typography>
                  </Box>
                </Box>
              </motion.div>
            ))}
          </Box>

          {isCarousel && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "14px",
                mt: { xs: "20px !important", md: "28px !important" },
              }}
            >
              <IconButton
                onClick={handlePrev}
                aria-label="Previous testimonial"
                sx={{
                  width: "36px",
                  height: "36px",
                  border: "1px solid #D9D5D2",
                  color: "#550011",
                  backgroundColor: "#FFFFFF",
                  "&:hover": {
                    backgroundColor: "#4A121D",
                    borderColor: "#4A121D",
                    color: "#FFFFFF",
                  },
                }}
              >
                <ChevronLeftRounded fontSize="small" />
              </IconButton>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                {testimonials.map((t, dotIdx) => {
                  const active = dotIdx === currentIndex;
                  return (
                    <Box
                      key={t.id || dotIdx}
                      component="button"
                      type="button"
                      onClick={() => setCurrentIndex(dotIdx)}
                      aria-label={`Go to testimonial ${dotIdx + 1}`}
                      sx={{
                        width: active ? "22px" : "8px",
                        height: "8px",
                        p: "0 !important",
                        border: "none",
                        borderRadius: "999px",
                        cursor: "pointer",
                        backgroundColor: active ? "#4A121D" : "#D9D5D2",
                        transition: "all 0.3s ease",
                      }}
                    />
                  );
                })}
              </Box>

              <IconButton
                onClick={handleNext}
                aria-label="Next testimonial"
                sx={{
                  width: "36px",
                  height: "36px",
                  border: "1px solid #D9D5D2",
                  color: "#550011",
                  backgroundColor: "#FFFFFF",
                  "&:hover": {
                    backgroundColor: "#4A121D",
                    borderColor: "#4A121D",
                    color: "#FFFFFF",
                  },
                }}
              >
                <ChevronRightRounded fontSize="small" />
              </IconButton>
            </Box>
          )}
        </motion.div>
      </Container>
    </Box>
  );
}