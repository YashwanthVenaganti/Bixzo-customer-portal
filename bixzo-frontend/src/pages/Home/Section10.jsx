'use client';

import { motion } from "motion/react";
import { Box, Typography, Button } from "@mui/material";

function InstagramIcon() {
    return (
        <svg
            width="15"
            height="15"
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
    const images = [
        {
            src: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1200&q=90&auto=format&fit=crop",
            shape: "circle",
        },
        {
            src: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=1200&q=90&auto=format&fit=crop",
            shape: "square",
        },
        {
            src: "https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=1200&q=90&auto=format&fit=crop",
            shape: "circle",
        },
        {
            src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=1200&q=90&auto=format&fit=crop",
            shape: "square",
        },
    ];

    return (
        <Box
            component="section"
            sx={{
                width: "100% !important",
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
                    xs: "36px !important",
                    sm: "44px !important",
                    md: "52px !important",
                    lg: "56px !important",
                },
                px: "0px !important",
            }}
        >
            {/* HEADER CONTENT */}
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
                                    xs: "26px !important",
                                    sm: "36px !important",
                                    md: "44px !important",
                                },
                                lineHeight: "105% !important",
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
                                fontSize: "14.5px !important",
                                lineHeight: "130% !important",
                                letterSpacing: "0% !important",
                                textAlign: "center !important",
                                color: "#292323 !important",
                                mt: {
                                    xs: "8px !important",
                                    md: "10px !important",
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
                                    fontSize: "14.5px !important",
                                    lineHeight: "100% !important",
                                    letterSpacing: "0% !important",
                                    textAlign: "center !important",
                                }}
                            >
                                Tag @BIXZO.
                            </Box>
                        </Typography>
                    </motion.div>

                    {/* BUTTONS */}
                    <motion.div variants={fadeUpItem}>
                        <Box
                            sx={{
                                width: "100%",
                                mt: {
                                    xs: "16px !important",
                                    md: "18px !important",
                                },
                                mb: {
                                    xs: "8px !important",
                                    md: "12px !important",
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
                                    variant="contained"
                                    sx={{
                                        width: {
                                            xs: "100%",
                                            sm: "178px",
                                        },
                                        maxWidth: "178px",
                                        height: {
                                            xs: "40px",
                                            md: "42px",
                                        },
                                        borderRadius: "44px",
                                        backgroundColor: "#550011",
                                        color: "#FFFFFF",
                                        fontFamily: "Alga, serif",
                                        fontWeight: 400,
                                        fontStyle: "normal",
                                        fontSize: {
                                            xs: "14px",
                                            md: "15px",
                                        },
                                        lineHeight: "100%",
                                        letterSpacing: "0%",
                                        textAlign: "center",
                                        textTransform: "none",
                                        boxShadow: "none",
                                        transition:
                                            "background-color 0.3s ease, box-shadow 0.3s ease",
                                        "&:hover": {
                                            backgroundColor: "#6B0015",
                                            boxShadow:
                                                "0 8px 20px rgba(85, 0, 17, 0.22)",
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
                                    variant="outlined"
                                    startIcon={<InstagramIcon />}
                                    sx={{
                                        width: {
                                            xs: "100%",
                                            sm: "194px",
                                        },
                                        maxWidth: "194px",
                                        height: {
                                            xs: "40px",
                                            md: "42px",
                                        },
                                        borderRadius: "44px",
                                        border: "0.5px solid #999999",
                                        color: "#292323",
                                        fontFamily: "Alga, serif",
                                        fontWeight: 400,
                                        fontStyle: "normal",
                                        fontSize: {
                                            xs: "14px",
                                            md: "15px",
                                        },
                                        lineHeight: "100%",
                                        letterSpacing: "0%",
                                        textAlign: "center",
                                        textTransform: "none",
                                        backgroundColor: "transparent",
                                        whiteSpace: "nowrap",
                                        transition:
                                            "border-color 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease",
                                        "&:hover": {
                                            border: "0.5px solid #550011",
                                            backgroundColor:
                                                "rgba(85, 0, 17, 0.04)",
                                            boxShadow:
                                                "0 6px 16px rgba(85, 0, 17, 0.08)",
                                        },
                                        "& .MuiButton-startIcon": {
                                            marginRight: "7px !important",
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

            {/* EDGE-TO-EDGE FULL-SCREEN MARQUEE */}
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
                            xs: "22px !important",
                            sm: "28px !important",
                            md: "34px !important",
                        },
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            width: "max-content",
                            animation: "bixzoMarquee 28s linear infinite",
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
                                        xs: "12px",
                                        sm: "16px",
                                        md: "18px",
                                    },
                                    paddingRight: {
                                        xs: "12px !important",
                                        sm: "16px !important",
                                        md: "18px !important",
                                    },
                                }}
                            >
                                {images.map((image, index) => {
                                    const isCircle = image.shape === "circle";

                                    return (
                                        <motion.div
                                            key={`${group}-${index}`}
                                            whileHover={{ y: -6 }}
                                            transition={{
                                                duration: 0.35,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                            style={{ flexShrink: 0 }}
                                        >
                                            <Box
                                                className="marquee-image"
                                                sx={{
                                                    width: isCircle
                                                        ? {
                                                              xs: "135px",
                                                              sm: "175px",
                                                              md: "238px",
                                                          }
                                                        : {
                                                              xs: "128px",
                                                              sm: "168px",
                                                              md: "228px",
                                                          },
                                                    height: isCircle
                                                        ? {
                                                              xs: "135px",
                                                              sm: "175px",
                                                              md: "238px",
                                                          }
                                                        : {
                                                              xs: "155px",
                                                              sm: "200px",
                                                              md: "275px",
                                                          },
                                                    flexShrink: 0,
                                                    position: "relative",
                                                    overflow: "hidden",
                                                    borderRadius: isCircle
                                                        ? "50%"
                                                        : "18px",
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