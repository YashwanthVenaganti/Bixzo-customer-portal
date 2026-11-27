
"use client";

import { Box, Typography } from "@mui/material";

const AboutVideoHero = () => {
    const videoId = "kRCH8kD1GD0";

    return (
        <Box
            sx={{
                position: "relative",
                width: "100%",
                height: {
                    xs: "220px",
                    sm: "260px",
                    md: "600px",
                },
                overflow: "hidden",
                backgroundColor: "#350006",
                borderRadius: "0px",
            }}
        >
            {/* YOUTUBE VIDEO BACKGROUND */}
            <Box
                component="iframe"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=1&rel=0&playsinline=1`}
                title="BIXZO Beautifully Boxed"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: {
                        xs: "180%",
                        sm: "150%",
                        md: "120%",
                    },
                    height: {
                        xs: "180%",
                        sm: "150%",
                        md: "180%",
                    },
                    transform: "translate(-50%, -50%)",
                    border: 0,
                }}
            />

            {/* DARK BURGUNDY OVERLAY */}
            <Box
                sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                        "linear-gradient(90deg, rgba(53,0,6,0.25), rgba(53,0,6,0.35))",
                    zIndex: 1,
                    pointerEvents: "none",
                }}
            />

            {/* ORIGINAL TEXT */}
            <Box
                sx={{
                    position: "absolute",
                    left: {
                        xs: "15px",
                        sm: "19px",
                        md: "19px",
                    },
                    bottom: {
                        xs: "14px",
                        sm: "17px",
                        md: "17px",
                    },
                    zIndex: 2,
                    display: "flex",
                    flexDirection: "column",
                    pointerEvents: "none",
                }}
            >
                {/* RED LINE */}
                <Box
                    sx={{
                        width: "91px",
                        height: "0px",
                        opacity: 1,
                        borderTop: "1px solid #FF0033",
                        mb: "6px !important",
                    }}
                />


                <Typography
                    sx={{
                        fontFamily: "Alga, serif",
                        fontSize: {
                            xs: "20px",
                            sm: "26px",
                            md: "30px",
                            lg: "34px",
                        },
                        fontWeight: 400, // Use 300 if your Alga Light font face is registered at 300
                        fontStyle: "normal",
                        color: "#FFFFFF",
                        lineHeight: {
                            xs: "110%",
                            md: "100%",
                        },
                        letterSpacing: "0%",
                        textTransform: "uppercase",
                    }}
                >
                    BEAUTIFULLY BOXED.
                    <br />
                    READY TO DELIGHT
                </Typography>
            </Box>
        </Box>
    );
};

export default AboutVideoHero;
