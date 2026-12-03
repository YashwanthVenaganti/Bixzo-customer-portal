'use client';

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Box, Typography, Button } from "@mui/material";
import { apiClient } from "@/api";

function InstagramIcon() {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C13584"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="18" cy="6" r="1" fill="#C13584" />
        </svg>
    );
}

const fallbackImages = [
    {
        id: "fallback-1",
        src: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1200&q=90&auto=format&fit=crop",
        href: "https://www.instagram.com/",
        shape: "circle",
    },
    {
        id: "fallback-2",
        src: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=1200&q=90&auto=format&fit=crop",
        href: "https://www.instagram.com/",
        shape: "square",
    },
    {
        id: "fallback-3",
        src: "https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=1200&q=90&auto=format&fit=crop",
        href: "https://www.instagram.com/",
        shape: "circle",
    },
    {
        id: "fallback-4",
        src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=1200&q=90&auto=format&fit=crop",
        href: "https://www.instagram.com/",
        shape: "square",
    },
];

const headerContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.14,
            delayChildren: 0.1,
        },
    },
};

const fadeUpItem = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const marqueeRevealVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            delay: 0.25,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function Section10() {
    const [images, setImages] = useState(fallbackImages);

    useEffect(() => {
        let active = true;

        const fetchSocialMedia = async () => {
            try {
                const response = await apiClient.get("/social-media/public");
                if (!active) return;

                const rawList = Array.isArray(response?.data?.data)
                    ? response.data.data
                    : Array.isArray(response?.data)
                        ? response.data
                        : [];

                const activeSorted = rawList
                    .filter((item) => item?.is_active !== false && item?.image_url)
                    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));

                if (activeSorted.length > 0) {
                    const balancedList =
                        activeSorted.length % 2 === 1
                            ? [...activeSorted, ...activeSorted]
                            : activeSorted;

                    const mappedImages = balancedList.map((item, idx) => ({
                        id: `${item.id}-${idx}`,
                        src: item.image_url,
                        href: item.href || "https://www.instagram.com/",
                        shape: idx % 2 === 0 ? "circle" : "square",
                    }));

                    setImages(mappedImages);
                }
            } catch (error) {
                console.error("Error fetching social media:", error);
            }
        };

        fetchSocialMedia();

        return () => {
            active = false;
        };
    }, []);

    return (
        <Box
            component="section"
            sx={{
                width: "100% !important",
                minHeight: {
                    xs: "auto !important",
                    lg: "100vh !important",
                },
                "@supports (min-height: 100svh)": {
                    minHeight: {
                        xs: "auto !important",
                        lg: "100svh !important",
                    },
                },
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#FDF6F0",
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
                WebkitBackgroundSize: "cover",
                WebkitBackgroundPosition: "center center",
                boxSizing: "border-box !important",
                overflow: "hidden",
                py: {
                    xs: "48px !important",
                    sm: "60px !important",
                    md: "75px !important",
                    lg: "80px !important",
                },
                px: "0px !important",
            }}
        >
            <motion.div
                variants={headerContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                style={{ width: "100%" }}
            >
                <Box
                    sx={{
                        width: "100%",
                        px: {
                            xs: "16px !important",
                            sm: "28px !important",
                            md: "3.5% !important",
                            lg: "4% !important",
                        },
                        boxSizing: "border-box",
                        textAlign: "center",
                    }}
                >
                    <motion.div variants={fadeUpItem}>
                        <Typography
                            component="h2"
                            sx={{
                                fontFamily:
                                    "'Cormorant Garamond', serif !important",
                                fontWeight: "500 !important",
                                fontStyle: "normal !important",
                                fontSize: {
                                    xs: "24px !important",
                                    sm: "32px !important",
                                    md: "54px !important",
                                },
                                lineHeight: "100% !important",
                                letterSpacing: "0% !important",
                                textAlign: "center !important",
                                color: "#550011 !important",
                                textTransform: "uppercase !important",
                                width: "100% !important",
                            }}
                        >
                            FOLLOW THE UNBOXING.
                        </Typography>
                    </motion.div>

                    <motion.div variants={fadeUpItem}>
                        <Typography
                            sx={{
                                fontFamily:
                                    "'Source Serif 4', serif !important",
                                fontWeight: "300 !important",
                                fontStyle: "normal !important",
                                fontSize: "14px !important",
                                lineHeight: "100% !important",
                                letterSpacing: "0% !important",
                                textAlign: "center !important",
                                color: "#292323 !important",
                                mt: {
                                    xs: "12px !important",
                                    md: "20px !important",
                                },
                                width: "100% !important",
                            }}
                        >
                            See what’s inside. Share the moment.{" "}
                            <Box
                                component="span"
                                sx={{
                                    fontFamily:
                                        "'Source Serif 4', serif !important",
                                    fontWeight: "800 !important",
                                    fontStyle: "normal !important",
                                    fontSize: "14px !important",
                                    lineHeight: "100% !important",
                                    letterSpacing: "0% !important",
                                    textAlign: "center !important",
                                }}
                            >
                                Tag @BIXZO.
                            </Box>
                        </Typography>
                    </motion.div>

                    <motion.div variants={fadeUpItem}>
                        <Box
                            sx={{
                                width: "100%",
                                mt: {
                                    xs: "18px !important",
                                    md: "21px !important",
                                },
                                mb: {
                                    xs: "10px !important",
                                    md: "20px !important",
                                },
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                flexWrap: "wrap",
                                gap: {
                                    xs: "10px",
                                    md: "10px",
                                },
                            }}
                        >
                            <motion.div
                                whileHover={{ y: -3, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                transition={{
                                    duration: 0.25,
                                    ease: "easeOut",
                                }}
                            >
                                <Button
                                    component="a"
                                    href="https://www.instagram.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="contained"
                                    sx={{
                                        width: {
                                            xs: "100%",
                                            sm: "221px",
                                        },
                                        maxWidth: "221px",
                                        height: {
                                            xs: "48px",
                                            md: "54px",
                                        },
                                        borderRadius: "44px",
                                        backgroundColor: "#550011 !important",
                                        color: "#FFFFFF !important",
                                        WebkitTextFillColor: "#FFFFFF !important",
                                        fontFamily: "Alga, serif !important",
                                        fontStyle: "normal",
                                        fontSize: {
                                            xs: "13.5px !important",
                                            md: "14.5px !important",
                                            lg: "15px !important",
                                        },
                                        fontWeight: "400 !important",
                                        lineHeight: "100%",
                                        letterSpacing: "0%",
                                        textAlign: "center",
                                        textTransform: "none",
                                        textDecoration: "none !important",
                                        boxShadow: "none",
                                        padding: "12px !important",
                                        transition: "background-color 0.3s ease, box-shadow 0.3s ease",

                                        "&, &:link, &:visited, &:active": {
                                            color: "#FFFFFF !important",
                                            WebkitTextFillColor: "#FFFFFF !important",
                                            textDecoration: "none !important",
                                        },

                                        "&&:hover": {
                                            backgroundColor: "#6B0015 !important",
                                            color: "#FFFFFF !important",
                                            WebkitTextFillColor: "#FFFFFF !important",
                                            boxShadow: "0 8px 20px rgba(85, 0, 17, 0.22)",
                                        },

                                        "& .MuiButton-label": {
                                            color: "#FFFFFF !important",
                                        },
                                    }}
                                >
                                    Follow BIXZO
                                </Button>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -3, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                transition={{
                                    duration: 0.25,
                                    ease: "easeOut",
                                }}
                            >
                                <Button
                                    component="a"
                                    href="https://www.instagram.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="outlined"
                                    startIcon={<InstagramIcon />}
                                    sx={{
                                        width: {
                                            xs: "100%",
                                            sm: "235px",
                                        },
                                        maxWidth: "235px",
                                        height: {
                                            xs: "48px",
                                            md: "54px",
                                        },
                                        borderRadius: "44px",
                                        border: "0.5px solid #999999 !important",
                                        color: "#292323 !important",
                                        fontFamily: "Alga, serif",
                                        fontStyle: "normal",
                                        fontSize: {
                                            xs: "13.5px !important",
                                            md: "14.5px !important",
                                            lg: "15px !important",
                                        },
                                        fontWeight: "400 !important",
                                        lineHeight: "100%",
                                        letterSpacing: "0%",
                                        textAlign: "center",
                                        textTransform: "none",
                                        backgroundColor: "transparent !important",
                                        padding: "12px !important",
                                        backgroundImage: "none !important",
                                        whiteSpace: "nowrap",
                                        
                                        transition:
                                            "border-color 0.3s ease, background-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease",

                                        "&&:hover": {
                                            border: "0.5px solid #550011 !important",
                                            backgroundColor: "#550011 !important",
                                            backgroundImage: "none !important",
                                            color: "#FFFFFF !important",
                                            boxShadow: "0 6px 16px rgba(85, 0, 17, 0.22)",

                                            "& .MuiButton-startIcon svg": {
                                                stroke: "#FFFFFF",
                                            },

                                            "& .MuiButton-startIcon svg circle:last-of-type": {
                                                fill: "#FFFFFF",
                                            },
                                        },

                                        "& .MuiButton-startIcon": {
                                            marginRight: "11px !important",

                                            "& svg": {
                                                fontSize: "28px !important",
                                                transition: "stroke 0.3s ease, fill 0.3s ease",
                                            },

                                            "& svg circle": {
                                                transition: "stroke 0.3s ease, fill 0.3s ease",
                                            },
                                        },
                                    }}
                                >
                                    Follow Us on Instagram
                                </Button>
                            </motion.div>
                        </Box>
                    </motion.div>
                </Box>
            </motion.div>

            <motion.div
                variants={marqueeRevealVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                style={{ width: "100%" }}
            >
                <Box
                    sx={{
                        width: "100vw",
                        maxWidth: "100%",
                        mx: "0px !important",
                        px: "0px !important",
                        overflow: "hidden",
                        position: "relative",
                        mt: {
                            xs: "25px !important",
                            sm: "40px !important",
                            md: "50px !important",
                        },
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            width: "max-content",
                            animation: `bixzoMarquee ${Math.max(24, images.length * 4)}s linear infinite`,
                            animationPlayState: "running",

                            "&:has(.marquee-image:hover)": {
                                animationPlayState: "paused !important",
                            },

                            "@keyframes bixzoMarquee": {
                                "0%": {
                                    transform: "translate3d(0, 0, 0)",
                                },
                                "100%": {
                                    transform: "translate3d(-50%, 0, 0)",
                                },
                            },
                        }}
                    >
                        {[0, 1].map((group) => (
                            <Box
                                key={group}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    flexShrink: 0,
                                    width: "max-content",
                                    boxSizing: "border-box",
                                    gap: {
                                        xs: "14px",
                                        sm: "18px",
                                        md: "24px",
                                    },
                                    paddingRight: {
                                        xs: "14px !important",
                                        sm: "18px !important",
                                        md: "24px !important",
                                    },
                                }}
                            >
                                {images.map((image, index) => {
                                    const isCircle = image.shape === "circle";

                                    return (
                                        <motion.div
                                            key={`${group}-${image.id}-${index}`}
                                            whileHover={{ y: -6 }}
                                            transition={{
                                                duration: 0.35,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                            style={{ flexShrink: 0 }}
                                        >
                                            <Box
                                                component="a"
                                                href={image.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="marquee-image"
                                                sx={{
                                                    display: "block",
                                                    textDecoration: "none",
                                                    width: isCircle
                                                        ? {
                                                            xs: "165px",
                                                            sm: "220px",
                                                            md: "347px",
                                                        }
                                                        : {
                                                            xs: "155px",
                                                            sm: "210px",
                                                            md: "330px",
                                                        },
                                                    height: isCircle
                                                        ? {
                                                            xs: "165px",
                                                            sm: "220px",
                                                            md: "348px",
                                                        }
                                                        : {
                                                            xs: "190px",
                                                            sm: "255px",
                                                            md: "400px",
                                                        },
                                                    flexShrink: 0,
                                                    position: "relative",
                                                    overflow: "hidden",
                                                    borderRadius: isCircle
                                                        ? "50%"
                                                        : "24px",
                                                    opacity: 1,
                                                    transform: "rotate(0deg)",
                                                    transition:
                                                        "box-shadow 0.35s ease",

                                                    "&:hover": {
                                                        boxShadow:
                                                            "0 14px 32px rgba(85, 0, 17, 0.16)",
                                                    },

                                                    "&:hover .marquee-img": {
                                                        transform:
                                                            "scale(1.06)",
                                                    },

                                                    "&:hover .view-post-button":
                                                    {
                                                        opacity: 1,
                                                        visibility:
                                                            "visible",
                                                        transform:
                                                            "translate(-50%, -50%) scale(1)",
                                                    },
                                                }}
                                            >
                                                <Box
                                                    component="img"
                                                    className="marquee-img"
                                                    src={image.src}
                                                    alt="BIXZO gifting and unboxing"
                                                    loading="eager"
                                                    decoding="sync"
                                                    sx={{
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "cover",
                                                        objectPosition:
                                                            "center",
                                                        display: "block",
                                                        opacity: 1,
                                                        filter: "none !important",
                                                        backdropFilter:
                                                            "none !important",
                                                        imageRendering:
                                                            "-webkit-optimize-contrast",
                                                        backfaceVisibility:
                                                            "hidden",
                                                        transform:
                                                            "translateZ(0)",
                                                        transition:
                                                            "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                                                    }}
                                                />

                                                <Button
                                                    component="span"
                                                    className="view-post-button"
                                                    sx={{
                                                        position: "absolute",
                                                        top: "50%",
                                                        left: "50%",
                                                        transform: {
                                                            xs: "translate(-50%, -50%) scale(1)",
                                                            md: "translate(-50%, -44%) scale(0.94)",
                                                        },
                                                        minWidth: "96px",
                                                        height: "38px",
                                                        px: "18px !important",
                                                        borderRadius: "30px",
                                                        backgroundColor:
                                                            "#FDF6F0",
                                                        color: "#292323",
                                                        fontFamily:
                                                            "Alga, serif",
                                                        fontSize: "13px",
                                                        fontWeight: 400,
                                                        textTransform: "none",
                                                        whiteSpace: "nowrap",
                                                        boxShadow:
                                                            "0 6px 16px rgba(0,0,0,0.12)",
                                                        opacity: {
                                                            xs: 1,
                                                            md: 0,
                                                        },
                                                        visibility: {
                                                            xs: "visible",
                                                            md: "hidden",
                                                        },
                                                        transition:
                                                            "opacity 0.3s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s ease",
                                                        "&:hover": {
                                                            backgroundColor:
                                                                "#FFFFFF",
                                                        },
                                                    }}
                                                >
                                                    View Post
                                                </Button>
                                            </Box>
                                        </motion.div>
                                    );
                                })}
                            </Box>
                        ))}
                    </Box>
                </Box>
            </motion.div>
        </Box>
    );
}