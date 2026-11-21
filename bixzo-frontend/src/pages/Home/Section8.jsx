import { Box, Grid, Typography, Button } from "@mui/material";
import { ArrowLeft } from "lucide-react";

export default function Section8() {
    return (
        <Box
            sx={{
                width: "100% !important",
                height: {
                    xs: "auto !important",
                    md: "100vh !important",
                },
                minHeight: {
                    xs: "auto !important",
                    md: "100vh !important",
                },
                "@supports (height: 100svh)": {
                    height: {
                        xs: "auto !important",
                        md: "100svh !important",
                    },
                    minHeight: {
                        xs: "auto !important",
                        md: "100svh !important",
                    },
                },
                backgroundColor: "#F9F9F7 !important",
                boxSizing: "border-box !important",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
            }}
        >
            <Grid
                container
                columns={12}
                spacing={{ xs: 4, sm: 5, md: 3 }}
                alignItems="center"
                justifyContent="space-between"
                sx={{
                    width: "100% !important",
                    px: {
                        xs: "20px !important",
                        sm: "35px !important",
                        md: "4% !important",
                        lg: "5% !important",
                    },
                    py: {
                        xs: "45px !important",
                        sm: "55px !important",
                        md: "12px !important",
                    },
                    boxSizing: "border-box !important",
                    flexWrap: {
                        xs: "wrap",
                        md: "nowrap",
                    },
                    mt:"-10px !important"
                }}
            >
                {/* Left Image Section */}
                <Grid
                    size={{ xs: 12, md: 5 }}
                    sx={{
                        position: "relative !important",
                        width: "100% !important",
                        maxWidth: {
                            xs: "340px !important",
                            sm: "450px !important",
                            md: "520px !important",
                            lg: "600px !important",
                            xl: "650px !important",
                        },
                        height: {
                            xs: "400px !important",
                            sm: "520px !important",
                            md: "600px !important",
                            lg: "690px !important",
                            xl: "750px !important",
                        },
                        flexShrink: 0,
                        mx: {
                            xs: "auto !important",
                            md: "0 !important",
                        },
                        mt: {
                            xs: "16px !important",
                            sm: "22px !important",
                            md: "26px !important",
                            lg: "30px !important",
                        },
                        mr: {
                            xs: "14px !important",
                            sm: "20px !important",
                            md: "24px !important",
                            lg: "28px !important",
                        },
                    }}
                >
                    {/* Background Border */}
                    <Box
                        sx={{
                            position: "absolute !important",
                            top: {
                                xs: "-14px !important",
                                sm: "-20px !important",
                                md: "-24px !important",
                                lg: "-28px !important",
                            },
                            left: {
                                xs: "22px !important",
                                sm: "30px !important",
                                md: "36px !important",
                                lg: "42px !important",
                            },
                            width: {
                                xs: "calc(100% - 8px) !important",
                                sm: "calc(100% - 10px) !important",
                                md: "calc(100% - 12px) !important",
                                lg: "calc(100% - 14px) !important",
                            },
                            height: {
                                xs: "calc(100% - 18px) !important",
                                sm: "calc(100% - 24px) !important",
                                md: "calc(100% - 30px) !important",
                                lg: "calc(100% - 36px) !important",
                            },
                            border: "0.5px solid #550011 !important",
                            boxSizing: "border-box !important",
                            zIndex: "0 !important",
                            pointerEvents: "none !important",
                        }}
                    />

                    {/* Main Image */}
                    <Box
                        component="img"
                        src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900"
                        alt="Group enjoying a meal together"
                        sx={{
                            position: "relative !important",
                            zIndex: "1 !important",
                            width: "100% !important",
                            height: "100% !important",
                            objectFit: "cover !important",
                            objectPosition: "center !important",
                            borderRadius: "6px !important",
                            display: "block !important",
                        }}
                    />
                </Grid>

                {/* Right Content Section */}
                <Grid
                    size={{ xs: 12, md: 7 }}
                    sx={{
                        display: "flex !important",
                        flexDirection: "column !important",
                        alignItems: {
                            xs: "flex-start !important",
                            md: "flex-end !important",
                        },
                        justifyContent: "center !important",
                        minWidth: 0,
                        flex: "1 1 auto !important",
                        textAlign: {
                            xs: "left !important",
                            md: "right !important",
                        },
                        width: "100% !important",
                        mt: {
                            xs: "10px !important",
                            sm: "15px !important",
                            md: "0 !important",
                        },
                    }}
                >
                    {/* Heading */}
                    <Typography
                        component="h2"
                        sx={{
                            fontFamily: "Alga, serif !important",
                            fontSize: {
                                xs: "42px !important",
                                sm: "60px !important",
                                md: "96px !important",
                                lg: "96px !important",
                                xl: "90px !important",
                            },
                            fontWeight: "400 !important",
                            fontStyle: "normal !important",
                            lineHeight: "105% !important",
                            letterSpacing: "0% !important",
                            color: "#550011 !important",
                            textTransform: "uppercase !important",
                            width: "100% !important",
                            textAlign: {
                                xs: "left !important",
                                md: "right !important",
                            },
                        }}
                    >
                        PLANNING FOR
                        <br />
                        A CROWD?
                    </Typography>

                    {/* Description */}
                    <Typography
                        sx={{
                            fontFamily: "Montserrat, sans-serif !important",
                            fontSize: {
                                xs: "13px !important",
                                sm: "15px !important",
                                md: "15px !important",
                                lg: "16px !important",
                            },
                            fontWeight: "300 !important",
                            fontStyle: "normal !important",
                            lineHeight: "145% !important",
                            letterSpacing: "0% !important",
                            color: "#000000 !important",
                            maxWidth: {
                                xs: "100% !important",
                                sm: "480px !important",
                                md: "440px !important",
                                lg: "500px !important",
                            },
                            width: "100% !important",
                            textAlign: {
                                xs: "left !important",
                                md: "right !important",
                            },
                            mt: "14px !important",
                            mb: {
                                xs: "22px !important",
                                md: "28px !important",
                            },
                            ml: {
                                xs: "0 !important",
                                md: "auto !important",
                            },
                        }}
                    >
                        From office meetings to large celebrations, BIXZO
                        makes bulk snack ordering simple, thoughtful and
                        delicious.
                    </Typography>

                    {/* Buttons Container - Right-aligned on Laptop / MacBook / PC */}
                    <Box
                        sx={{
                            display: "flex !important",
                            flexDirection: "column !important",
                            alignItems: {
                                xs: "flex-start !important",
                                md: "flex-end !important",
                            },
                            justifyContent: {
                                xs: "flex-start !important",
                                md: "flex-end !important",
                            },
                            gap: "12px !important",
                            width: "100% !important",
                        }}
                    >
                        {/* Enquire Button */}
                        <Button
                            variant="contained"
                            startIcon={<ArrowLeft size={18} />}
                            sx={{
                                width: {
                                    xs: "100% !important",
                                    sm: "305px !important",
                                },
                                maxWidth: "305px !important",
                                minWidth: {
                                    xs: "0 !important",
                                    sm: "305px !important",
                                },
                                height: {
                                    xs: "50px !important",
                                    md: "54px !important",
                                },
                                borderRadius: "44px !important",
                                backgroundColor: "#550011 !important",
                                color: "#FFFFFF !important",
                                fontFamily: "Alga, serif !important",
                                fontSize: {
                                    xs: "16px !important",
                                    md: "19px !important",
                                    lg: "20px !important",
                                },
                                fontWeight: "400 !important",
                                fontStyle: "normal !important",
                                lineHeight: "100% !important",
                                letterSpacing: "0% !important",
                                textTransform: "none !important",
                                boxShadow: "none !important",
                                opacity: "1 !important",
                                justifyContent: "space-between !important",
                                px: {
                                    xs: "18px !important",
                                    md: "25px !important",
                                },
                                ml: {
                                    xs: "0 !important",
                                    md: "auto !important",
                                },
                                "&:hover": {
                                    backgroundColor: "#6D0016 !important",
                                    boxShadow: "none !important",
                                },
                                "& .MuiButton-startIcon": {
                                    margin: "0 !important",
                                },
                            }}
                        >
                            Enquire for Bulk Orders
                        </Button>

                        {/* Talk to Us Button */}
                        <Button
                            variant="outlined"
                            startIcon={<ArrowLeft size={18} />}
                            sx={{
                                width: {
                                    xs: "100% !important",
                                    sm: "305px !important",
                                },
                                maxWidth: "305px !important",
                                minWidth: {
                                    xs: "0 !important",
                                    sm: "305px !important",
                                },
                                height: {
                                    xs: "50px !important",
                                    md: "54px !important",
                                },
                                borderRadius: "88px !important",
                                border: "0.5px solid #550011 !important",
                                color: "#550011 !important",
                                fontFamily: "Alga, serif !important",
                                fontSize: {
                                    xs: "16px !important",
                                    md: "19px !important",
                                    lg: "20px !important",
                                },
                                fontWeight: "400 !important",
                                fontStyle: "normal !important",
                                lineHeight: "100% !important",
                                letterSpacing: "0% !important",
                                textTransform: "none !important",
                                justifyContent: "space-between !important",
                                px: {
                                    xs: "18px !important",
                                    md: "25px !important",
                                },
                                ml: {
                                    xs: "0 !important",
                                    md: "auto !important",
                                },
                                backgroundColor: "transparent !important",
                                "&:hover": {
                                    border: "0.5px solid #550011 !important",
                                    backgroundColor:
                                        "rgba(85, 0, 17, 0.05) !important",
                                },
                                "& .MuiButton-startIcon": {
                                    margin: "0 !important",
                                },
                            }}
                        >
                            Talk to Us
                        </Button>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
}