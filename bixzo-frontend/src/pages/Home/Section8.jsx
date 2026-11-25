import { Box, Grid, Typography, Button } from "@mui/material";
import { ArrowLeft } from "lucide-react";

export default function Section8() {
    return (
        <Box
            sx={{
                width: "100% !important",
                position: "relative !important",
                boxSizing: "border-box !important",
                overflow: "visible !important",
                backgroundColor: "transparent !important",
                pb: {
                    xs: "60px !important",
                    sm: "80px !important",
                    md: "110px !important",
                    lg: "130px !important",
                },
            }}
        >
            {/* Cream Background Layer (Stops higher so the image + outline drop cleanly below the #FDF6F0 background) */}
            <Box
                sx={{
                    position: "absolute !important",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: {
                        xs: "110px",
                        sm: "140px",
                        md: "160px",
                        lg: "185px",
                    },
                    backgroundColor: "#FDF6F0 !important",
                    zIndex: 0,
                    pointerEvents: "none",
                }}
            />

            <Grid
                container
                columns={12}
                spacing={{ xs: 4, sm: 5, md: 3 }}
                alignItems="center"
                justifyContent="space-between"
                sx={{
                    position: "relative !important",
                    zIndex: 1,
                    width: "100% !important",
                    px: {
                        xs: "20px !important",
                        sm: "35px !important",
                        md: "4% !important",
                        lg: "5% !important",
                    },
                    pt: {
                        xs: "45px !important",
                        sm: "55px !important",
                        md: "40px !important",
                    },
                    pb: "0px !important",
                    boxSizing: "border-box !important",
                    flexWrap: {
                        xs: "wrap",
                        md: "nowrap",
                    },
                }}
            >
                {/* Left Image Section (Drops down past the bottom edge of the cream background) */}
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
                        transform: {
                            xs: "translateY(40px)",
                            sm: "translateY(55px)",
                            md: "translateY(75px)",
                            lg: "translateY(90px)",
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
                            borderRadius: "24px !important",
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
                            borderRadius: "24px",
                            display: "block !important",
                        }}
                    />
                </Grid>

                {/* Right Content Section (Stays centered inside the #FDF6F0 background area) */}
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
                            xs: "55px !important",
                            sm: "70px !important",
                            md: "-90px !important",
                            lg: "-110px !important",
                        },
                        pb: {
                            xs: "35px !important",
                            md: "0px !important",
                        },
                    }}
                >
                    <Typography
                        component="h2"
                        sx={{
                            fontFamily: "'Cormorant Garamond', serif !important",
                            fontSize: {
                                xs: "42px !important",
                                sm: "48px !important",
                                md: "64px !important",
                                lg: "64px !important",
                                xl: "64px !important",
                            },
                            fontWeight: "500 !important",
                            fontStyle: "normal !important",
                            lineHeight: "100% !important",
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

                    <Typography
                        sx={{
                            fontFamily: "'Source Serif 4', serif !important",
                            fontSize: {
                                xs: "13px !important",
                                sm: "15px !important",
                                md: "16px !important",
                                lg: "16px !important",
                            },
                            fontWeight: "300 !important",
                            fontStyle: "normal !important",
                            lineHeight: "130% !important",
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
                            startIcon={<ArrowLeft size={18} color="#550011" />}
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
                                transition: "all 0.3s ease-in-out !important",

                                "&:hover": {
                                    backgroundColor: "#6D0016 !important",
                                    boxShadow: "0 6px 18px rgba(85, 0, 17, 0.25) !important",
                                    transform: "translateY(-3px) !important",
                                },

                                "& .MuiButton-startIcon": {
                                    width: "32px !important",
                                    height: "32px !important",
                                    minWidth: "32px !important",
                                    borderRadius: "50% !important",
                                    backgroundColor: "#FBEFDF !important",
                                    display: "flex !important",
                                    alignItems: "center !important",
                                    justifyContent: "center !important",
                                    margin: "0 !important",
                                    flexShrink: "0 !important",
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
                                transition: "all 0.3s ease-in-out !important",
                                "&:hover": {
                                    border: "0.5px solid #550011 !important",
                                    backgroundColor: "rgba(85, 0, 17, 0.08) !important",
                                    boxShadow: "0 6px 18px rgba(85, 0, 17, 0.12) !important",
                                    transform: "translateY(-3px) !important",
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