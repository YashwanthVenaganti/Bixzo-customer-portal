"use client";

import { Box, Typography, Button } from "@mui/material";
import Link from "next/link";

const AboutFooter = () => {
    return (
        <Box
            component="section"
            sx={{
                position: "relative",
                width: "100%",
                height: {
                    xs: "auto",
                    sm: "420px",
                    md: "480px",
                    lg: "580px",
                },
                minHeight: {
                    xs: "380px",
                    sm: "420px",
                },
                overflow: "hidden",
                backgroundColor: "#FDF6F0 !important",
                backgroundImage: {
                    xs: "none",
                    sm: "url('/About.png')",
                },
                backgroundSize: {
                    sm: "contain",
                    md: "contain",
                },
                backgroundPosition: {
                    sm: "right bottom",
                    md: "right center",
                },
                backgroundRepeat: "no-repeat",
                mt: "0px !important",
                display: "flex",
                alignItems: "center",
                boxSizing: "border-box",
            }}
        >
            {/* HERO CONTENT */}
            <Box
                sx={{
                    position: "relative",
                    zIndex: 2,
                    width: {
                        xs: "100%",
                        sm: "60%",
                        md: "55%",
                    },
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    textAlign: "left",
                    pl: {
                        xs: "20px !important",
                        sm: "32px !important",
                        md: "48px !important",
                        lg: "64px !important",
                    },
                    pr: {
                        xs: "20px !important",
                        sm: "16px !important",
                        md: "0px !important",
                    },
                    py: {
                        xs: "44px !important",
                        sm: "0px !important",
                    },
                    boxSizing: "border-box",
                }}
            >
                {/* TOP BURGUNDY ACCENT LINE */}
                <Box
                    sx={{
                        width: { xs: "64px", md: "88px" },
                        height: "1.5px",
                        backgroundColor: "#5C1628",
                        mb: { xs: "16px !important", md: "22px !important" },
                    }}
                />

                {/* HEADING */}
                <Typography
                    component="h1"
                    sx={{
                        fontFamily: "'Cormorant Garamond', Alga, serif",
                        fontSize: {
                            xs: "26px",
                            sm: "34px",
                            md: "42px",
                            lg: "50px",
                        },
                        fontWeight: 400,
                        fontStyle: "normal",
                        color: "#160D0E",
                        lineHeight: "108%",
                        letterSpacing: "0.02em",
                        textTransform: "uppercase",
                        textAlign: "left",
                        maxWidth: {
                            xs: "100%",
                            lg: "760px",
                        },
                    }}
                >
                    BEAUTIFULLY{" "}
                    <Box
                        component="span"
                        sx={{
                            color: "#9E1B32",
                        }}
                    >
                        BOXED
                    </Box>
                    <Box
                        component="sup"
                        sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#9E1B32",
                            fontFamily: "Delight, sans-serif",
                            fontSize: { xs: "14px", md: "18px" },
                            lineHeight: 1,
                            position: "relative",
                            top: { xs: "-12px", sm: "-16px", md: "-22px" },
                            ml: "6px",
                        }}
                    >
                        ★
                    </Box>
                    <br />
                    BECAUSE THE FIRST
                    <br />
                    IMPRESSION MATTERS.
                </Typography>

                {/* SUBTITLE */}
                <Typography
                    sx={{
                        fontFamily: "'Source Serif 4', serif",
                        fontSize: {
                            xs: "13px",
                            sm: "14px",
                            md: "15px",
                        },
                        fontWeight: 300,
                        color: "#3A3032",
                        lineHeight: "140%",
                        letterSpacing: "0%",
                        textAlign: "left",
                        mt: { xs: "12px !important", md: "16px !important" },
                        maxWidth: {
                            xs: "100%",
                            md: "540px",
                        },
                    }}
                >
                    Every BIXZO is carefully packed to look as good as it feels to open.
                </Typography>

                {/* ACTION BUTTONS */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: {
                            xs: "10px",
                            sm: "12px",
                            md: "14px",
                        },
                        mt: { xs: "22px !important", md: "28px !important" },
                    }}
                >
                    {/* PRIMARY SOLID BUTTON */}
                    <Button
                        component={Link}
                        href="/boxes"
                        variant="contained"
                        disableElevation
                        sx={{
                            width: {
                                xs: "220px",
                                sm: "240px",
                                md: "268px",
                            },
                            height: {
                                xs: "44px",
                                sm: "48px",
                                md: "52px",
                            },
                            minWidth: 0,
                            borderRadius: "44px",
                            backgroundColor: "#5C1628 !important",
                            color: "#FFFFFF !important",
                            fontFamily: "'Cormorant Garamond', Alga, serif",
                            fontSize: {
                                xs: "14px",
                                sm: "15px",
                                md: "16px",
                            },
                            fontWeight: 400,
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            textTransform: "none",
                            justifyContent: "space-between",
                            pl: {
                                xs: "18px !important",
                                md: "22px !important",
                            },
                            pr: {
                                xs: "12px !important",
                                md: "14px !important",
                            },
                            transition: "all 0.3s ease",
                            "&:visited, &:active, &:focus": {
                                color: "#FFFFFF !important",
                            },
                            "&:hover": {
                                backgroundColor: "#3F0D1A !important",
                                color: "#FFFFFF !important",
                                transform: "translateY(-2px)",
                                boxShadow: "0px 8px 20px rgba(92, 22, 40, 0.25)",
                            },
                            "&:hover .explore-arrow": {
                                backgroundColor: "#FDF6F0",
                                transform: "translateX(3px)",
                            },
                        }}
                    >
                        <Box component="span" sx={{ color: "#FFFFFF !important" }}>
                            Explore BIXZO Boxes
                        </Box>
                        <Box
                            component="span"
                            className="explore-arrow"
                            sx={{
                                width: { xs: "26px", md: "28px" },
                                height: { xs: "26px", md: "28px" },
                                minWidth: { xs: "26px", md: "28px" },
                                borderRadius: "50%",
                                backgroundColor: "#FFFFFF",
                                color: "#5C1628 !important",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: { xs: "14px", md: "16px" },
                                fontWeight: 500,
                                lineHeight: 1,
                                transition: "background-color 0.3s ease, transform 0.3s ease",
                            }}
                        >
                            →
                        </Box>
                    </Button>

                    {/* SECONDARY OUTLINED BUTTON */}
                    <Button
                        component={Link}
                        href="/mixzo"
                        variant="outlined"
                        sx={{
                            width: {
                                xs: "220px",
                                sm: "240px",
                                md: "268px",
                            },
                            height: {
                                xs: "44px",
                                sm: "48px",
                                md: "52px",
                            },
                            minWidth: 0,
                            borderRadius: "44px",
                            border: "1px solid #9B8A84 !important",
                            backgroundColor: "transparent",
                            color: "#292020 !important",
                            fontFamily: "'Cormorant Garamond', Alga, serif",
                            fontSize: {
                                xs: "14px",
                                sm: "15px",
                                md: "16px",
                            },
                            fontWeight: 400,
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            textTransform: "none",
                            whiteSpace: "nowrap",
                            justifyContent: "center",
                            px: {
                                xs: "16px !important",
                                md: "20px !important",
                            },
                            transition: "all 0.3s ease",
                            "&:hover": {
                                borderColor: "#5C1628 !important",
                                backgroundColor: "#5C1628 !important",
                                color: "#FFFFFF !important",
                                transform: "translateY(-2px)",
                                boxShadow: "0px 8px 20px rgba(92, 22, 40, 0.20)",
                            },
                        }}
                    >
                        Build Your Own MIXZO
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};

export default AboutFooter;