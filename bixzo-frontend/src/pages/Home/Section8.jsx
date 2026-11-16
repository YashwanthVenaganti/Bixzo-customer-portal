
import { Box, Grid, Typography, Button } from "@mui/material";
import { ArrowLeft } from "lucide-react";

export default function Section8() {
    return (
        <Box
            sx={{
                width: "100% !important",
                minHeight: {
                    xs: "auto",
                    md: "510px !important",
                },
                backgroundColor: "#F9F9F7 !important",
                boxSizing: "border-box !important",
                overflow: "hidden",
            }}
        >
            <Grid
                container
                columns={12}
                spacing={{ xs: 5, md: 2 }}
                alignItems="center"
                sx={{
                    width: "100% !important",
                    px: {
                        xs: "20px !important",
                        sm: "35px !important",
                        md: "4% !important",
                    },
                    py: {
                        xs: "45px !important",
                        md: "32px !important",
                    },
                    boxSizing: "border-box !important",
                    flexWrap: {
                        xs: "wrap",
                        md: "nowrap",
                    },
                }}
            >
                {/* Left Image Section */}
                <Grid
                    size={{ xs: 12, md: 5 }}
                    sx={{
                        position: "relative !important",
                        width: "100% !important",
                        maxWidth: {
                            xs: "100% !important",
                            md: "50% !important",
                        },
                        height: {
                            xs: "320px !important",
                            sm: "400px !important",
                            md: "465px !important",
                        },
                        flexShrink: 0,
                        mx: {
                            xs: "auto !important",
                            md: "0 !important",
                        },
                    }}
                >
                    {/* Background Border */}
                    <Box
                        sx={{
                            position: "absolute !important",
                            top: {
                                xs: "-12px !important",
                                md: "-23px !important",
                            },
                            left: {
                                xs: "14px !important",
                                md: "26px !important",
                            },
                            width: "calc(100% - 11px) !important",
                            height: {
                                xs: "calc(100% - 10px) !important",
                                md: "455px !important",
                            },
                            border: "0.5px solid #550011 !important",
                            boxSizing: "border-box !important",
                            zIndex: "0 !important",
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
                            borderRadius: "5px !important",
                            display: "block !important",
                        }}
                    />
                </Grid>

                {/* Right Content Section */}
                <Grid
                    size={{ xs: 12, md: 7 }}
                    container
                    direction="column"
                    alignItems={{
                        xs: "flex-start",
                        md: "flex-end",
                    }}
                    justifyContent="center"
                    sx={{
                        minWidth: 0,
                        flex: "1 1 0 !important",
                        textAlign: {
                            xs: "left !important",
                            md: "right !important",
                        },
                        width: "100% !important",
                    }}
                >
                    {/* Heading */}
                    <Grid size={12}>
                        <Typography
                            component="h2"
                            sx={{
                                fontFamily: "Alga, serif !important",
                                fontSize: {
                                    xs: "46px !important",
                                    sm: "62px !important",
                                    md: "60px !important",
                                },
                                fontWeight: "400 !important",
                                fontStyle: "normal !important",
                                lineHeight: "100% !important",
                                letterSpacing: "0% !important",
                                color: "#550011 !important",
                                textTransform: "uppercase !important",
                                maxWidth: "450px !important",
                                width: "100% !important",
                                textAlign: {
                                    xs: "left !important",
                                    md: "left !important",
                                },
                                ml: {
                                    xs: "0 !important",
                                    md: "auto !important",
                                },
                                m: {
                                    xs: "0 !important",
                                    md: "0 0 0 auto !important",
                                },
                            }}
                        >
                            PLANNING FOR
                            <br />
                            A CROWD?
                        </Typography>
                    </Grid>

                    {/* Description */}
                    <Grid size={12}>
                        <Typography
                            sx={{
                                fontFamily:
                                    "Montserrat, sans-serif !important",
                                fontSize: {
                                    xs: "13px !important",
                                    sm: "15px !important",
                                    md: "16px !important",
                                },
                                fontWeight: "400 !important",
                                fontStyle: "normal !important",
                                lineHeight: {
                                    xs: "140% !important",
                                    md: "100% !important",
                                },
                                letterSpacing: "0% !important",
                                color: "#292323 !important",
                                maxWidth: "460px !important",
                                width: "100% !important",
                                textAlign: {
                                    xs: "left !important",
                                    md: "right !important",
                                },
                                mt: "5px !important",
                                mb: "18px !important",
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
                    </Grid>

                    {/* Buttons */}
                    <Grid
                        container
                        direction="column"
                        alignItems={{
                            xs: "flex-start",
                            md: "flex-end",
                        }}
                        spacing={1}
                        sx={{
                            width: "100% !important",
                        }}
                    >
                        {/* Enquire Button */}
                        <Grid>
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
                                    height: "54px !important",
                                    borderRadius: "44px !important",
                                    backgroundColor: "#550011 !important",
                                    color: "#FFFFFF !important",
                                    fontFamily: "Alga, serif !important",
                                    fontSize: {
                                        xs: "17px !important",
                                        md: "20px !important",
                                    },
                                    fontWeight: "400 !important",
                                    fontStyle: "normal !important",
                                    lineHeight: "100% !important",
                                    letterSpacing: "0% !important",
                                    textTransform: "none !important",
                                    boxShadow: "none !important",
                                    opacity: "1 !important",
                                    justifyContent:
                                        "space-between !important",
                                    px: {
                                        xs: "18px !important",
                                        md: "25px !important",
                                    },

                                    "&:hover": {
                                        backgroundColor:
                                            "#550011 !important",
                                        boxShadow: "none !important",
                                    },

                                    "& .MuiButton-startIcon": {
                                        margin: "0 !important",
                                    },
                                }}
                            >
                                Enquire for Bulk Orders
                            </Button>
                        </Grid>

                        {/* Talk to Us Button */}
                        <Grid>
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
                                    height: "54px !important",
                                    borderRadius: "88px !important",
                                    border: "0.5px solid #550011 !important",
                                    color: "#550011 !important",
                                    fontFamily: "Alga, serif !important",
                                    fontSize: {
                                        xs: "17px !important",
                                        md: "20px !important",
                                    },
                                    fontWeight: "400 !important",
                                    fontStyle: "normal !important",
                                    lineHeight: "100% !important",
                                    letterSpacing: "0% !important",
                                    textTransform: "none !important",
                                    justifyContent:
                                        "space-between !important",
                                    px: {
                                        xs: "18px !important",
                                        md: "25px !important",
                                    },
                                    backgroundColor: "transparent !important",

                                    "&:hover": {
                                        border: "0.5px solid #550011 !important",
                                        backgroundColor:
                                            "transparent !important",
                                    },

                                    "& .MuiButton-startIcon": {
                                        margin: "0 !important",
                                    },
                                }}
                            >
                                Talk to Us
                            </Button>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
        </Box>
    );
}
