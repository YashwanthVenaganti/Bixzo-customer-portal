"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { Box, Grid, Typography, Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const leftContainerVariants = {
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

const stepsGridVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.25,
        },
    },
};

const stepCardVariant = {
    hidden: { opacity: 0, y: 22, scale: 0.96 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const pillsContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.35,
        },
    },
};

const pillVariant = {
    hidden: { opacity: 0, x: 30, scale: 0.95 },
    visible: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: {
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function Section4() {
    const steps = [
        "Select Your Snacks",
        "Complete Your Box",
        "Review Your Selection",
        "Choose Your Quantity",
    ];

    const viewportHeight = {
        minHeight: "90vh",
        "@supports (min-height: 90svh)": {
            minHeight: "90svh",
        },
    };

    return (
        <Box
            component="section"
            sx={{
                width: "100%",
                flex: 1,
                ...viewportHeight,
                backgroundColor: "#4F1524",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                position: "relative",
                color: "#FFFFFF",
                boxSizing: "border-box",
                overflow: "hidden",
            }}
        >
            <Grid
                container
                spacing={0}
                sx={{
                    width: "100%",
                    ...viewportHeight,
                    alignItems: "stretch",
                }}
            >
                {/* LEFT COLUMN */}
                <Grid
                    size={{ xs: 12, md: 6 }}
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        ...viewportHeight,
                    }}
                >
                    <Box
                        sx={{
                            width: "100%",
                            flex: 1,
                            px: {
                                xs: "20px",
                                sm: "30px",
                                md: "30px",
                            },
                            py: {
                                xs: "28px",
                                sm: "30px",
                                md: "24px",
                            },
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            position: "relative",
                            overflow: "hidden",

                            "&::before": {
                                content: '""',
                                position: "absolute",
                                width: "280px",
                                height: "280px",
                                border: "0.5px solid rgba(255,255,255,0.13)",
                                borderRadius: "50%",
                                top: "-100px",
                                right: "-100px",
                                pointerEvents: "none",
                                zIndex: 0,
                            },

                            "& > *": {
                                position: "relative",
                                zIndex: 1,
                            },
                        }}
                    >
                        {/* TOP CONTENT */}
                        <motion.div
                            variants={leftContainerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.25 }}
                        >
                            <Box
                                sx={{
                                    ml: {
                                        xs: "20px !important",
                                        sm: "10px",
                                        md: "20px !important",
                                    },
                                    mt: "40px !important",
                                }}
                            >
                                <motion.div variants={fadeUpItem}>
                                    <Typography
                                        sx={{
                                            fontFamily: "Montserrat, sans-serif",
                                            fontWeight: 400,
                                            fontStyle: "normal",
                                            fontSize: {
                                                xs: "10px",
                                                sm: "11px",
                                                md: "12px",
                                            },
                                            lineHeight: "100%",
                                            letterSpacing: {
                                                xs: "0.2em",
                                                sm: "0.3em",
                                            },
                                            textTransform: "uppercase",
                                            color: "#FBF391",
                                            mb: "14px",
                                            mt: {
                                                xs: "8px !important",
                                                sm: "16px !important",
                                                md: "30px !important",
                                            },
                                        }}
                                    >
                                        MIXZO - BUILD YOUR OWN BOX
                                    </Typography>
                                </motion.div>

                                <motion.div variants={fadeUpItem}>
                                    <Typography
                                        sx={{
                                            fontFamily:
                                                "'Cormorant Garamond', serif",
                                            fontWeight: 500,
                                            fontStyle: "normal",
                                            fontSize: {
                                                xs: "clamp(38px, 10vw, 48px)",
                                                sm: "clamp(52px, 7vw, 72px)",
                                                md: "64px",
                                            },
                                            lineHeight: "100%",
                                            letterSpacing: "0%",
                                            textTransform: "uppercase",
                                            color: "#FFFFFF",
                                            mt: {
                                                xs: "18px !important",
                                                sm: "28px !important",
                                                md: "40px !important",
                                            },
                                            width: "100%",
                                        }}
                                    >
                                        Your Box.
                                        <br />
                                        Your Rules.
                                    </Typography>
                                </motion.div>

                                <motion.div variants={fadeUpItem}>
                                    <Typography
                                        sx={{
                                            fontFamily:
                                                "'Source Serif 4', serif",
                                            fontWeight: 300,
                                            fontStyle: "normal",
                                            fontSize: {
                                                xs: "13px",
                                                sm: "14px",
                                                md: "16px",
                                            },
                                            lineHeight: "140%",
                                            letterSpacing: "0%",
                                            mt: {
                                                xs: "16px !important",
                                                sm: "14px !important",
                                                md: "28px !important",
                                            },
                                            maxWidth: {
                                                xs: "100%",
                                                sm: "600px",
                                            },
                                            color: "#FFFFFF",
                                        }}
                                    >
                                        Pick 6 favourites from our MIXZO menu,
                                        mix and match them your way, and create a
                                        box made for your people, your occasion,
                                        your way.
                                    </Typography>
                                </motion.div>

                                <motion.div
                                    variants={fadeUpItem}
                                    whileHover={{ y: -3, scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    transition={{
                                        duration: 0.25,
                                        ease: "easeOut",
                                    }}
                                    style={{ width: "fit-content" }}
                                >
                                    <Button
                                        component={Link}
                                        href="/mixzo"
                                        endIcon={
                                            <ArrowForwardIcon
                                                sx={{
                                                    fontSize: {
                                                        xs: "16px !important",
                                                        md: "18px !important",
                                                    },
                                                    color: "#4F1524 !important",
                                                    margin: "0 !important",
                                                    transition:
                                                        "transform 0.3s ease, color 0.3s ease",
                                                }}
                                            />
                                        }
                                        sx={{
                                            mt: {
                                                xs: "22px !important",
                                                md: "50px !important",
                                            },
                                            width: {
                                                xs: "200px !important",
                                                sm: "220px !important",
                                                md: "246px !important",
                                            },
                                            height: {
                                                xs: "46px !important",
                                                sm: "50px !important",
                                                md: "54px !important",
                                            },
                                            border: "0.5px solid #FFFFFF !important",
                                            borderRadius: "44px !important",
                                            backgroundColor:
                                                "#FDF6F0 !important",
                                            color: "#4F1524 !important",
                                            fontFamily:
                                                "'Cormorant Garamond', serif !important",
                                            fontWeight: "400 !important",
                                            fontStyle: "normal !important",
                                            fontSize: "20px !important",
                                            lineHeight: "100% !important",
                                            letterSpacing: "0% !important",
                                            textTransform: "none !important",
                                            textDecoration: "none !important",
                                            justifyContent:
                                                "space-between !important",
                                            textAlign: "center !important",
                                            px: "18px !important",
                                            whiteSpace: "nowrap !important",
                                            transition: "all 0.3s ease !important",

                                            "& .MuiButton-endIcon": {
                                                margin: "0 !important",
                                                marginLeft: "auto !important",
                                                display: "flex !important",
                                                alignItems: "center !important",
                                            },

                                            "&:hover": {
                                                backgroundColor:
                                                    "#4F1524 !important",
                                                border: "0.5px solid #FFFFFF !important",
                                                color: "#FFFFFF !important",
                                                boxShadow:
                                                    "0 8px 20px rgba(0, 0, 0, 0.2)",

                                                "& .MuiButton-endIcon svg": {
                                                    color: "#FFFFFF !important",
                                                    transform:
                                                        "translateX(4px)",
                                                },
                                            },
                                        }}
                                    >
                                        Build Your MIXZO
                                    </Button>
                                </motion.div>
                            </Box>
                        </motion.div>

                        {/* FOUR STEPS */}
                        <motion.div
                            variants={stepsGridVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                        >
                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: {
                                        xs: "repeat(2, minmax(0, 1fr))",
                                        sm: "repeat(4, minmax(0, 1fr))",
                                        md: "repeat(4, minmax(0, 1fr))",
                                    },
                                    gap: {
                                        xs: "22px 12px",
                                        sm: "10px",
                                        md: "20px",
                                    },
                                    mt: {
                                        xs: "36px !important",
                                        md: "40px !important",
                                    },
                                    mb: {
                                        xs: 0,
                                        md: "20px !important",
                                    },
                                    position: "relative",
                                    ml: {
                                        xs: 0,
                                        sm: "10px",
                                        md: "20px !important",
                                    },
                                    padding: "10px !important",

                                    "&::before": {
                                        content: '""',
                                        display: {
                                            xs: "none",
                                            sm: "block",
                                        },
                                        position: "absolute",
                                        top: {
                                            sm: "28px",
                                            md: "39px",
                                        },
                                        left: 0,
                                        width: "100%",
                                        height: "1px",
                                        backgroundColor: "#A58B83",
                                    },
                                }}
                            >
                                {steps.map((step, index) => (
                                    <motion.div
                                        key={step}
                                        variants={stepCardVariant}
                                        whileHover={{ y: -5 }}
                                        transition={{
                                            duration: 0.25,
                                            ease: "easeOut",
                                        }}
                                        style={{ minWidth: 0 }}
                                    >
                                        <Typography
                                            sx={{
                                                fontFamily:
                                                    "'Source Serif 4', serif",
                                                fontWeight: 300,
                                                fontStyle: "normal",
                                                fontSize: {
                                                    xs: "16px",
                                                    sm: "18px",
                                                    md: "20px",
                                                },
                                                lineHeight: "100%",
                                                letterSpacing: "0%",
                                                textTransform: "uppercase",
                                                color: "#FFFFFF",
                                                mb: {
                                                    xs: "12px !important",
                                                    sm: "24px !important",
                                                    md: "35px !important",
                                                },
                                            }}
                                        >
                                            Step 0{index + 1}
                                        </Typography>

                                        <Box
                                            sx={{
                                                width: {
                                                    xs: "100%",
                                                    sm: "125px",
                                                    md: "140px",
                                                },
                                                maxWidth: "140px",
                                                height: {
                                                    xs: "96px",
                                                    sm: "100px",
                                                    md: "110px",
                                                },
                                                border: "1px solid #A58B83",
                                                borderRadius: "8px",
                                                opacity: 1,
                                                p: "12px !important",
                                                boxSizing: "border-box",
                                                display: "flex",
                                                flexDirection: "column",
                                                alignItems: "flex-start",
                                                justifyContent: "space-between",
                                                backgroundColor:
                                                    index === 1 || index === 3
                                                        ? "#550011"
                                                        : "transparent",
                                                transition:
                                                    "border-color 0.3s ease, background-color 0.3s ease",
                                                "&:hover": {
                                                    borderColor: "#FBF391",
                                                    backgroundColor: "#5E081A",
                                                },
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontFamily:
                                                        "Montserrat, sans-serif",
                                                    fontSize: {
                                                        xs: "18px",
                                                        md: "22px",
                                                    },
                                                    fontWeight: 400,
                                                    lineHeight: 1,
                                                    color: "#FFFFFF",
                                                    textAlign: "left",
                                                    mt: "10px !important",
                                                }}
                                            >
                                                ✓
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontFamily:
                                                        "'Source Serif 4', serif",
                                                    fontWeight: 300,
                                                    fontStyle: "normal",
                                                    fontSize: {
                                                        xs: "14px",
                                                        sm: "15px",
                                                        md: "16px",
                                                    },
                                                    lineHeight: "100%",
                                                    letterSpacing: "0%",
                                                    color: "#FFFFFF",
                                                    textAlign: "left",
                                                    overflowWrap: "break-word",
                                                }}
                                            >
                                                {step}
                                            </Typography>
                                        </Box>
                                    </motion.div>
                                ))}
                            </Box>
                        </motion.div>
                    </Box>
                </Grid>

                {/* RIGHT COLUMN */}
                <Grid
                    size={{ xs: 12, md: 6 }}
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        ...viewportHeight,
                        overflow: "hidden",
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 1.05 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.85,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                            width: "100%",
                            flex: 1,
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        <Box
                            sx={{
                                width: "100%",
                                flex: 1,
                                ...viewportHeight,
                                backgroundImage: "url('/section4.1.svg')",
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                backgroundRepeat: "no-repeat",
                                position: "relative",
                            }}
                        >
                            {/* BOTTOM RIGHT CONTENT */}
                            <motion.div
                                variants={pillsContainerVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                style={{
                                    position: "absolute",
                                    right: "20px",
                                    bottom: "20px",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "flex-end",
                                    gap: "8px",
                                }}
                            >
                                {[
                                    "6 snacks",
                                    "1 Box",
                                    "Your Way",
                                    "Minimum order: 10 boxes",
                                ].map((item, index) => (
                                    <motion.div
                                        key={item}
                                        variants={pillVariant}
                                        whileHover={{ x: -6, scale: 1.02 }}
                                        transition={{
                                            duration: 0.25,
                                            ease: "easeOut",
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: {
                                                    xs: "6px",
                                                    md: "8px",
                                                },
                                                backgroundColor: "#FFFFFF",
                                                borderRadius: "6px",
                                                px: {
                                                    xs: "8px !important",
                                                    sm: "10px !important",
                                                    md: "12px !important",
                                                },
                                                py: {
                                                    xs: "4px !important",
                                                    md: "5px !important",
                                                },
                                                boxShadow:
                                                    "0 4px 14px rgba(0, 0, 0, 0.12)",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            {/* RED ICON */}
                                            <Box
                                                sx={{
                                                    width: {
                                                        xs: "14px",
                                                        md: "20px",
                                                    },
                                                    height: {
                                                        xs: "14px",
                                                        md: "20px",
                                                    },
                                                    minWidth: {
                                                        xs: "14px",
                                                        md: "20px",
                                                    },
                                                    borderRadius: "50%",
                                                    backgroundColor: "#8B001B",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    overflow: "hidden",
                                                }}
                                            >
                                                <Box
                                                    component="img"
                                                    src={
                                                        [
                                                            "/1.svg",
                                                            "/2.svg",
                                                            "/3.svg",
                                                            "/4.svg",
                                                        ][index]
                                                    }
                                                    alt="Feature"
                                                    sx={{
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "contain",
                                                    }}
                                                />
                                            </Box>

                                            {/* LABEL */}
                                            <Typography
                                                sx={{
                                                    fontFamily: "Alga, serif",
                                                    fontWeight: 400,
                                                    fontStyle: "normal",
                                                    fontSize: {
                                                        xs: "12px",
                                                        sm: "14px",
                                                        md: "20px",
                                                    },
                                                    lineHeight: "100%",
                                                    letterSpacing: "0%",
                                                    color: "#292323",
                                                }}
                                            >
                                                {item}
                                            </Typography>
                                        </Box>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </Box>
                    </motion.div>
                </Grid>
            </Grid>
        </Box>
    );
}