
"use client";

import { Box, Typography, Button } from "@mui/material";
import Link from "next/link";

const AboutFooter = () => {
    return (
        <Box
            sx={{
                position: "relative",
                width: "100%",
                height: {
                    xs: "290px",
                    sm: "340px",
                    md: "390px",
                    lg: "450px",
                },
                overflow: "hidden",
                backgroundColor: "#FFF9F3",
                backgroundImage: "url('/About.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                mt: "0px !important"
            }}
        >
            {/* HERO CONTENT */}
            <Box
                sx={{
                    position: "relative",
                    zIndex: 2,
                    width: {
                        xs: "100%",
                        sm: "58%",
                        md: "57%",
                    },
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    pl: {
                        xs: "16px !important",
                        sm: "22px !important",
                        md: "30px !important",
                    },
                    pr: {
                        xs: "16px !important",
                        sm: "10px !important",
                        md: "0px !important",
                    },
                }}
            >

                <Typography
                    component="h1"
                    sx={{
                        fontFamily: "Alga, serif",
                        fontSize: {
                            xs: "26px",
                            sm: "34px",
                            md: "42px",
                            lg: "48px",
                        },
                        fontWeight: 400, // Use 300 if your Alga Light font face is registered at 300
                        fontStyle: "normal",
                        color: "#160D0E",
                        lineHeight: {
                            xs: "110%",
                            md: "105%",
                        },
                        letterSpacing: "0%",
                        textTransform: "uppercase",
                        maxWidth: {
                            xs: "100%",
                            lg: "620px",
                        },
                    }}
                >
                    BEAUTIFULLY{" "}
                    <Box
                        component="span"
                        sx={{
                            display: "inline-block",
                            background: "linear-gradient(95.8deg, #A90022 45.39%, #96001E 81.68%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            color: "transparent",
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
                            width: { xs: "10px", md: "14px" },
                            height: { xs: "10px", md: "14px" },
                            color: "#A90022",
                            fontFamily: "Delight, sans-serif",
                            fontSize: { xs: "12px", md: "16px" },
                            lineHeight: 1,
                            position: "relative",
                            top: { xs: "-10px", sm: "-14px", md: "-18px" },
                            ml: "4px",
                            transform: "rotate(52.53deg)",
                        }}
                    >
                        *
                    </Box>
                    <br />
                    BECAUSE THE FIRST
                    <br />
                    IMPRESSION MATTERS.
                </Typography>


                <Typography
                    sx={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: {
                            xs: "12.5px",
                            sm: "13.5px",
                            md: "14.5px",
                        },
                        fontWeight: 300,
                        color: "#000000",
                        lineHeight: {
                            xs: "120%",
                            md: "100%",
                        },
                        letterSpacing: "0%",
                        mt: "10px !important",
                        maxWidth: {
                            xs: "100%",
                            md: "540px",
                        },
                    }}
                >
                    Every BIXZO is carefully packed to look as good as it feels to open.
                </Typography>


                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: {
                            xs: "8px",
                            sm: "10px",
                            md: "12px",
                        },
                        mt: "16px !important",
                    }}
                >

                    <Button
                        component={Link}
                        href="/boxes"
                        variant="contained"
                        disableElevation
                        sx={{
                            width: {
                                xs: "205px",
                                sm: "225px",
                                md: "242px",
                            },
                            height: {
                                xs: "40px",
                                sm: "42px",
                                md: "44px",
                            },
                            minWidth: 0,
                            borderRadius: "44px",
                            background: "linear-gradient(85.16deg, #D1960F 0.42%, #750015 79.28%)",
                            color: "#FFFFFF !important",
                            fontFamily: "Alga, serif",
                            fontSize: {
                                xs: "14px",
                                sm: "15px",
                                md: "15.5px",
                            },
                            fontWeight: 400,
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            textTransform: "none",
                            justifyContent: "space-between",
                            px: {
                                xs: "14px !important",
                                md: "16px !important",
                            },
                            "&:hover, &:visited, &:active, &:focus": {
                                background: "linear-gradient(85.16deg, #BC860D 0.42%, #5E0011 79.28%)",
                                color: "#FFFFFF !important",
                            },
                        }}
                    >
                        <Box component="span" sx={{ color: "#FFFFFF !important" }}>
                            Explore BIXZO Boxes
                        </Box>
                        <Box
                            component="span"
                            sx={{
                                width: { xs: "20px", md: "22px" },
                                height: { xs: "20px", md: "22px" },
                                minWidth: { xs: "20px", md: "22px" },
                                borderRadius: "50%",
                                backgroundColor: "#A50020",
                                color: "#FFFFFF !important",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: { xs: "12px", md: "14px" },
                                lineHeight: 1,
                            }}
                        >
                            →
                        </Box>
                    </Button>


                    <Button
                        component={Link}
                        href="/mixzo"
                        variant="outlined"
                        sx={{
                            width: {
                                xs: "205px",
                                sm: "225px",
                                md: "242px",
                            },
                            height: {
                                xs: "40px",
                                sm: "42px",
                                md: "44px",
                            },
                            minWidth: 0,
                            borderRadius: "44px",
                            border: "1px solid #C9BEB5",
                            backgroundColor: "transparent",
                            color: "#000000",
                            fontFamily: "Alga, serif",
                            fontSize: {
                                xs: "14px",
                                sm: "15px",
                                md: "15.5px",
                            },
                            fontWeight: 400,
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            textTransform: "none",
                            whiteSpace: "nowrap",
                            justifyContent: "center",
                            px: {
                                xs: "14px !important",
                                md: "18px !important",
                            },
                            "&:hover": {
                                borderColor: "#650015",
                                backgroundColor: "rgba(101,0,21,0.04)",
                                color: "#000000",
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
