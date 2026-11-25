
import { Box, Grid, Typography, Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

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
                boxSizing: "border-box"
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

                            // Ellipse positioning
                            position: "relative",
                            overflow: "hidden",

                            "&::before": {
                                content: '""',
                                position: "absolute",
                                width: "152px",
                                height: "212px",
                                border: "1px solid rgba(255,255,255,0.13)",
                                borderRadius: "50%",
                                top: "-106px",
                                right: "-76px",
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
                        <Box
                            sx={{
                                ml: {
                                    xs: "20px !important",
                                    sm: "10px",
                                    md: "20px !important",
                                },
                                mt: "40px !important"
                            }}
                        >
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

                            <Typography
                                sx={{
                                    fontFamily: "'Cormorant Garamond', serif",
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

                            <Typography
                                sx={{
                                    fontFamily: "'Source Serif 4', serif",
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
                                Pick 6 favourites from our MIXZO menu, mix and
                                match them your way, and create a box made for
                                your people, your occasion, your way.
                            </Typography>

                            <Button
                                endIcon={
                                    <ArrowForwardIcon
                                        sx={{
                                            fontSize: {
                                                xs: "16px !important",
                                                md: "18px !important",
                                            },
                                            color: "#4F1524 !important",
                                            margin: "0 !important",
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
                                    backgroundColor: "#FDF6F0 !important",
                                    color: "#4F1524 !important",
                                    fontFamily: "'Cormorant Garamond', serif !important",
                                    fontWeight: "400 !important",
                                    fontStyle: "normal !important",
                                    fontSize: "20px !important",
                                    lineHeight: "100% !important",
                                    letterSpacing: "0% !important",
                                    textTransform: "none !important",
                                    justifyContent: "space-between !important",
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
                                        backgroundColor: "#4F1524 !important",
                                        border: "0.5px solid #FFFFFF !important",
                                        color: "#FFFFFF !important",

                                        "& .MuiButton-endIcon svg": {
                                            color: "#FFFFFF !important",
                                        },
                                    },
                                }}
                            >
                                Build Your MIXZO
                            </Button>
                        </Box>

                        {/* FOUR STEPS */}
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
                                    md: "50px !important",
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
                                <Box key={step} sx={{ minWidth: 0 }}>

                                    <Typography
                                        sx={{
                                            fontFamily: "'Source Serif 4', serif",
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
                                        }}
                                    >

                                        <Typography
                                            sx={{
                                                fontFamily: "Montserrat, sans-serif",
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
                                                fontFamily: "'Source Serif 4', serif",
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
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Grid>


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
                            ...viewportHeight,
                            backgroundImage: "url('/section4.1.svg')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                            position: "relative",
                        }}
                    >
                        {/* BOTTOM RIGHT CONTENT */}
                        <Box
                            sx={{
                                position: "absolute",
                                right: {
                                    xs: "10px",
                                    md: "40px",
                                },
                                bottom: {
                                    xs: "10px",
                                    md: "20px",
                                },
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-end",
                                gap: {
                                    xs: "6px",
                                    sm: "7px",
                                    md: "8px",
                                },
                            }}
                        >
                            {[
                                "6 snacks",
                                "1 Box",
                                "Your Way",
                                "Minimum order: 10 boxes",
                            ].map((item, index) => (
                                <Box
                                    key={item}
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
                                            src={["/1.svg", "/2.svg", "/3.svg", "/4.svg"][index]}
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
                            ))}
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
}
