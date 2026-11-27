"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Box, Typography, Button } from "@mui/material";
import { Phone, Mail } from "lucide-react";

const galleryImages = [
  {
    title: "Office Party",
    image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1000",
  },
  {
    title: "Birthday Celebrations",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1000",
  },
  {
    title: "Kids Parties",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1000",
  },
  {
    title: "Family Gathering",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000",
  },
  {
    title: "Festivals",
    image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1000",
  },
  {
    title: "Return Gifts",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1000",
  },
  {
    title: "Wedding Celebrations",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1000",
  },
  {
    title: "Corporate Events",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1000",
  },
  {
    title: "Dinner Parties",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000",
  },
  {
    title: "Special Occasions",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1000",
  },
];

// Triple the list so scrolling past the start or end wraps seamlessly
const loopedGalleryImages = [
  ...galleryImages,
  ...galleryImages,
  ...galleryImages,
];

const TOTAL_ITEMS = galleryImages.length;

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

const buttonsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const buttonItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function MadeForEveryMoment() {
  const galleryRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const isAdjustingRef = useRef(false);
  const activeIndexRef = useRef(TOTAL_ITEMS + 2);

  // Start on item index 2 inside the middle copy (TOTAL_ITEMS + 2)
  const initialIndex = TOTAL_ITEMS + 2;
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isPaused, setIsPaused] = useState(false);

  activeIndexRef.current = activeIndex;

  // Center the initial active card in the middle set
  useEffect(() => {
    const gallery = galleryRef.current;
    const activeCard = cardRefs.current[initialIndex];

    if (!gallery || !activeCard) return;

    gallery.scrollLeft =
      activeCard.offsetLeft +
      activeCard.offsetWidth / 2 -
      gallery.clientWidth / 2;
  }, [initialIndex]);

  // Automatically advance to the next card every 3 seconds (pauses on hover/touch)
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const gallery = galleryRef.current;
      const nextIndex = activeIndexRef.current + 1;
      const nextCard = cardRefs.current[nextIndex];

      if (!gallery || !nextCard) return;

      const targetScrollLeft =
        nextCard.offsetLeft +
        nextCard.offsetWidth / 2 -
        gallery.clientWidth / 2;

      gallery.scrollTo({
        left: targetScrollLeft,
        behavior: "smooth",
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handleCardClick = (index) => {
    const gallery = galleryRef.current;
    const targetCard = cardRefs.current[index];
    if (!gallery || !targetCard) return;

    const targetScrollLeft =
      targetCard.offsetLeft +
      targetCard.offsetWidth / 2 -
      gallery.clientWidth / 2;

    gallery.scrollTo({
      left: targetScrollLeft,
      behavior: "smooth",
    });
  };

  const handleGalleryScroll = () => {
    const gallery = galleryRef.current;
    const track = trackRef.current;
    if (!gallery || !track || isAdjustingRef.current) return;

    const singleSetWidth = track.scrollWidth / 3;

    // Seamless wrap when scrolling into the first or third clone set
    if (singleSetWidth > 0) {
      if (gallery.scrollLeft < singleSetWidth * 0.5) {
        isAdjustingRef.current = true;
        gallery.scrollLeft += singleSetWidth;
        setActiveIndex((prev) => prev + TOTAL_ITEMS);
        requestAnimationFrame(() => {
          isAdjustingRef.current = false;
        });
        return;
      }

      if (gallery.scrollLeft >= singleSetWidth * 1.5) {
        isAdjustingRef.current = true;
        gallery.scrollLeft -= singleSetWidth;
        setActiveIndex((prev) => prev - TOTAL_ITEMS);
        requestAnimationFrame(() => {
          isAdjustingRef.current = false;
        });
        return;
      }
    }

    // Highlight the card closest to the horizontal center of the viewport
    const galleryCenter =
      gallery.getBoundingClientRect().left + gallery.clientWidth / 2;

    let closestIndex = initialIndex;
    let closestDistance = Infinity;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;

      const cardRect = card.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const distance = Math.abs(galleryCenter - cardCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex((previous) =>
      previous === closestIndex ? previous : closestIndex
    );
  };

  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        minHeight: {
          xs: "auto",
          md: "650px",
        },
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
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
        mt: "0px !important",
        mb: "0px !important",
      }}
    >
      {/* HEADING */}
      <motion.div
        variants={headingVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <Box
          sx={{
            textAlign: "center",
            flexShrink: 0,
            mt: "0px !important",
            mb: {
              xs: "28px !important",
              md: "36px !important",
            },
            px: {
              xs: "12px !important",
              md: "16px !important",
            },
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 500,
              fontStyle: "normal",
              fontSize: {
                xs: "24px",
                sm: "32px",
                md: "50px",
              },
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              textTransform: "uppercase",
              color: "#650018",
            }}
          >
            MADE FOR EVERY MOMENT.
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif",
              fontWeight: 300,
              fontStyle: "normal",
              fontSize: "14px",
              lineHeight: "130%",
              letterSpacing: "0%",
              textAlign: "center",
              color: "#000000",
              mt: "10px !important",
            }}
          >
            From a Tuesday stand-up to a Diwali evening, a BIXZO box fits the
            <br />
            occasion and lifts it a little.
          </Typography>
        </Box>
      </motion.div>

      {/* INFINITE HORIZONTAL SCROLLING GALLERY */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <Box
          ref={galleryRef}
          onScroll={handleGalleryScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          sx={{
            width: "100%",
            height: {
              xs: "495px",
              sm: "505px",
              md: "515px",
            },
            display: "flex",
            alignItems: "center",
            overflowX: "auto",
            overflowY: "hidden",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            WebkitOverflowScrolling: "touch",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          <Box
            ref={trackRef}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: {
                xs: "12px",
                sm: "14px",
                md: "14px",
              },
              width: "max-content",
              flexShrink: 0,
              boxSizing: "content-box",
            }}
          >
            {loopedGalleryImages.map((item, index) => {
              const isActive =
                index % TOTAL_ITEMS === activeIndex % TOTAL_ITEMS &&
                Math.abs(index - activeIndex) <= 1;

              return (
                <motion.div
                  key={`${item.title}-${index}`}
                  ref={(element) => {
                    cardRefs.current[index] = element;
                  }}
                  onClick={() => handleCardClick(index)}
                  animate={{
                    width: isActive ? 330 : 291,
                    y: isActive ? -6 : 0,
                  }}
                  whileHover={{ y: isActive ? -10 : -5 }}
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    flexShrink: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    scrollSnapAlign: "center",
                    cursor: "pointer",
                  }}
                >
                  {/* IMAGE CONTAINER */}
                  <motion.div
                    animate={{
                      height: isActive ? 429 : 331,
                    }}
                    transition={{
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      width: "100%",
                      position: "relative",
                      overflow: "hidden",
                      borderRadius: "44px",
                      backgroundColor: "#E8E0D9",
                      boxShadow: isActive
                        ? "0px 18px 36px rgba(101, 0, 24, 0.16)"
                        : "none",
                    }}
                  >
                    <motion.img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      animate={{
                        scale: isActive ? 1.03 : 1,
                      }}
                      whileHover={{ scale: 1.07 }}
                      transition={{
                        duration: 0.55,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                        borderRadius: "44px",
                      }}
                    />
                  </motion.div>

                  <Typography
                    sx={{
                      mt: {
                        xs: "12px !important",
                        md: "14px !important",
                      },
                      width: "100%",
                      textAlign: "center",
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "16px",
                      fontWeight: isActive ? 500 : 400,
                      fontStyle: "normal",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      color: isActive ? "#650018" : "#292323",
                      transition: "color 0.35s ease, font-weight 0.35s ease",
                    }}
                  >
                    {item.title}
                  </Typography>
                </motion.div>
              );
            })}
          </Box>
        </Box>
      </motion.div>

      {/* CONTACT BUTTONS */}
      <motion.div
        variants={buttonsContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            gap: {
              xs: "10px",
              md: "10px",
            },
            mt: {
              xs: "28px !important",
              md: "36px !important",
            },
            mb: "0px !important",
            px: {
              xs: "15px !important",
              md: "16px !important",
            },
          }}
        >
          <motion.div
            variants={buttonItemVariants}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <ContactButton icon={<Phone size={15} />} label="Call Us Now" />
          </motion.div>

          <motion.div
            variants={buttonItemVariants}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <ContactButton
              icon={<Mail size={16} />}
              label="Send Enquiry Form"
              primary
            />
          </motion.div>

          <motion.div
            variants={buttonItemVariants}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <ContactButton
              icon={<WhatsAppIcon />}
              label="Whatsapp Us"
              whatsapp
            />
          </motion.div>
        </Box>
      </motion.div>
    </Box>
  );
}

/* CONTACT BUTTON */

function ContactButton({ icon, label, primary, whatsapp }) {
  return (
    <Button
      startIcon={
        <Box
          className="contact-btn-icon"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: whatsapp
              ? "#25D366"
              : primary
                ? "#FFFFFF"
                : "#292323",
            transition: "color 0.3s ease",
            "& svg": {
              width: "17px",
              height: "17px",
              display: "block",
            },
          }}
        >
          {icon}
        </Box>
      }
      sx={{
        width: {
          xs: "100%",
          sm: "220px",
          md: "195px",
        },
        minWidth: {
          xs: "0",
          sm: "220px",
          md: "195px",
        },
        maxWidth: {
          xs: "320px",
          sm: "220px",
          md: "195px",
        },
        height: {
          xs: "48px",
          md: "50px",
        },
        px: "12px !important",
        borderRadius: "88px",
        border: primary
          ? "0.5px solid #650018 !important"
          : "0.5px solid #D7D7D7 !important",
        backgroundColor: primary ? "#650018 !important" : "transparent !important",
        backgroundImage: "none !important",
        color: primary ? "#FFFFFF !important" : "#292323 !important",
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: {
          xs: "14px",
          md: "15px",
        },
        fontWeight: 400,
        textTransform: "none",
        boxShadow: "none",
        whiteSpace: "nowrap",
        transition:
          "background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",

        "& .MuiButton-startIcon": {
          marginLeft: "0 !important",
          marginRight: "6px !important",
          display: "flex",
          alignItems: "center",
        },

        "&&:hover": {
          backgroundColor: primary ? "#850022 !important" : "#650018 !important",
          backgroundImage: "none !important",
          borderColor: primary ? "#850022 !important" : "#650018 !important",
          color: "#FFFFFF !important",
          boxShadow: "0px 6px 18px rgba(101, 0, 24, 0.22)",

          "& .contact-btn-icon": {
            color: whatsapp ? "#25D366" : "#FFFFFF",
          },
        },
      }}
    >
      {label}
    </Button>
  );
}

/* WHATSAPP ICON */

function WhatsAppIcon() {
  return (
    <svg
      width="18px"
      height="18px"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16.004 3.2C8.938 3.2 3.2 8.936 3.2 16.002c0 2.256.59 4.458 1.71 6.4L3.09 28.8l6.582-1.726a12.75 12.75 0 0 0 6.332 1.678h.006c7.064 0 12.79-5.736 12.79-12.802 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2Z"
        fill="#25D366"
      />
      <path
        d="M22.248 19.376c-.342-.172-2.024-.998-2.338-1.112-.314-.114-.542-.172-.77.172-.228.342-.884 1.112-1.084 1.34-.2.228-.4.256-.742.086-.342-.172-1.444-.532-2.75-1.698-1.016-.906-1.702-2.026-1.902-2.368-.2-.342-.022-.528.15-.698.154-.154.342-.4.514-.6.172-.2.228-.342.342-.57.114-.228.058-.428-.028-.6-.086-.172-.77-1.854-1.056-2.538-.278-.666-.56-.576-.77-.586-.2-.01-.428-.012-.656-.012-.228 0-.6.086-.914.428-.314.342-1.198 1.17-1.198 2.854 0 1.684 1.226 3.31 1.398 3.538.172.228 2.414 3.686 5.848 5.168.816.352 1.454.562 1.95.72.82.26 1.566.224 2.156.136.658-.098 2.024-.828 2.31-1.626.286-.8.286-1.484.2-1.626-.086-.142-.314-.228-.656-.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}