'use client';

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
                px: {
                    xs: "16px !important",
                    sm: "28px !important",
                    md: "3.5% !important",
                    lg: "4% !important",
                },
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    px: {
                        xs: "16px !important",
                        sm: "25px !important",
                        md: "16px !important",
                    },
                    boxSizing: "border-box",
                    textAlign: "center",
                }}
            >
                <Typography
                    component="h2"
                    sx={{
                        fontFamily: "'Cormorant Garamond', serif !important",
                        fontWeight: "500 !important",
                        fontStyle: "normal !important",
                        fontSize: {
                            xs: "34px !important",
                            sm: "52px !important",
                            md: "64px !important",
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

                <Typography
                    sx={{
                        fontFamily: "'Source Serif 4', serif !important",
                        fontWeight: "300 !important",
                        fontStyle: "normal !important",
                        fontSize: "16px !important",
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
                            fontFamily: "'Source Serif 4', serif !important",
                            fontWeight: "800 !important",
                            fontStyle: "normal !important",
                            fontSize: "16px !important",
                            lineHeight: "100% !important",
                            letterSpacing: "0% !important",
                            textAlign: "center !important",
                        }}
                    >
                        Tag @BIXZO.
                    </Box>
                </Typography>

                {/* BUTTONS */}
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
                            md: "8px",
                        },
                    }}
                >
                    <Button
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
                            backgroundColor: "#550011",
                            color: "#FFFFFF",
                            fontFamily: "Alga, serif",
                            fontWeight: 400,
                            fontStyle: "normal",
                            fontSize: {
                                xs: "17px",
                                md: "20px",
                            },
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            textAlign: "center",
                            textTransform: "none",
                            boxShadow: "none",
                            "&:hover": {
                                backgroundColor: "#550011",
                                boxShadow: "none",
                            },
                        }}
                    >
                        Follow BIXZO
                    </Button>

                    <Button
                        variant="outlined"
                        startIcon={<InstagramIcon />}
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
                            border: "0.5px solid #999999",
                            color: "#292323",
                            fontFamily: "Alga, serif",
                            fontWeight: 400,
                            fontStyle: "normal",
                            fontSize: {
                                xs: "16px",
                                md: "20px",
                            },
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            textAlign: "center",
                            textTransform: "none",
                            backgroundColor: "transparent",
                            "&:hover": {
                                border: "0.5px solid #999999",
                                backgroundColor: "transparent",
                            },
                            "& .MuiButton-startIcon": {
                                marginRight: "7px !important",
                            },
                        }}
                    >
                        Follow Us on Instagram
                    </Button>
                </Box>
            </Box>

            <Box
                sx={{
                    width: "100%",
                    overflow: "hidden",
                    mt: {
                        xs: "25px !important",
                        sm: "40px !important",
                        md: "55px !important",
                    },
                }}
            >
                <Box
                    sx={{
                        display: "flex",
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
                                    md: "22px",
                                },
                                paddingLeft: {
                                    xs: "12px !important",
                                    sm: "16px !important",
                                    md: "22px !important",
                                },
                                paddingRight: {
                                    xs: "12px !important",
                                    sm: "16px !important",
                                    md: "22px !important",
                                },
                            }}
                        >
                            {images.map((image, index) => (
                                <Box
                                    key={`${group}-${index}`}
                                    className="marquee-image"
                                    sx={{
                                        width: {
                                            xs: "145px",
                                            sm: "190px",
                                            md: "400px",
                                        },
                                        height: {
                                            xs: "145px",
                                            sm: "190px",
                                            md: "400px",
                                        },
                                        flexShrink: 0,
                                        position: "relative",
                                        overflow: "hidden",
                                        borderRadius:
                                            image.shape === "circle"
                                                ? "50%"
                                                : "28px",
                                        opacity: 1,

                                        "&:hover .marquee-img": {
                                            transform: "scale(1.03)",
                                        },

                                        "&:hover .view-post-button": {
                                            opacity: 1,
                                            visibility: "visible",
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
                                            objectPosition: "center",
                                            display: "block",
                                            opacity: 1,
                                            filter: "none !important",
                                            backdropFilter: "none !important",
                                            imageRendering: "-webkit-optimize-contrast",
                                            backfaceVisibility: "hidden",
                                            transform: "translateZ(0)",
                                            transition: "transform 0.4s ease",
                                        }}
                                    />

                                    <Button
                                        className="view-post-button"
                                        sx={{
                                            position: "absolute",
                                            top: "50%",
                                            left: "50%",
                                            transform:
                                                "translate(-50%, -50%)",
                                            minWidth: "85px",
                                            height: "35px",
                                            px: "16px !important",
                                            borderRadius: "30px",
                                            backgroundColor: "#FFFFFF",
                                            color: "#292323",
                                            fontFamily: "Alga, serif",
                                            fontSize: "12px",
                                            fontWeight: 400,
                                            textTransform: "none",
                                            whiteSpace: "nowrap",
                                            opacity: {
                                                xs: 1,
                                                md: 0,
                                            },
                                            visibility: {
                                                xs: "visible",
                                                md: "hidden",
                                            },
                                            transition: "opacity 0.3s ease",
                                            "&:hover": {
                                                backgroundColor: "#FFFFFF",
                                            },
                                        }}
                                    >
                                        View Post
                                    </Button>
                                </Box>
                            ))}
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
}