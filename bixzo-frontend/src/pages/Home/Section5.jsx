
import { Box, Typography, Button, Grid } from "@mui/material";
import { Fragment } from "react";

import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

const favourites = [
    {
        title: "The Wellness Edit",
        subtitle: "WELLNESS · OFFICES · EVERYDAY",
        image:
            "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=900",
        price: "₹449",
        items: "05",
        minimum: "10 Boxes",
    },
    {
        title: "The Celebration Box",
        subtitle:
            "Truffles, baklava, biscotti,\nmacarons and gilded almonds.",
        image: "/section5.svg",
    },
    {
        title: "The Little Joy",
        subtitle: "KIDS · PARTIES · RETURN GIFTS",
        image: "/section5.1.svg",
        price: "₹449",
        items: "05",
        minimum: "10 Boxes",
    },
];

/* -------------------------------------------------------
   NON FEATURED CARD
------------------------------------------------------- */

function NonFeaturedCard({ item }) {
    const details = [
        { Icon: AttachMoneyIcon, label: "PRICE", value: item.price },
        { Icon: LayersOutlinedIcon, label: "ITEMS", value: item.items },
        {
            Icon: ShoppingBagOutlinedIcon,
            label: "MINIMUM",
            value: item.minimum,
        },
    ];

    return (
        <Box
            sx={{
                width: "100% !important",
                maxWidth: "443px",
                height: {
                    xs: "440px",
                    sm: "480px",
                    lg: "511px",
                },
                position: "relative",
                boxSizing: "border-box",
                borderRadius: {
                    xs: "18px",
                    md: "24px",
                },
                border: "1px solid #F0D6D9",
                backgroundColor: "#F5F5F1",
                overflow: "visible",
            }}
        >
            {/* SIDE CARD IMAGE */}

            <Box
                sx={{
                    position: "absolute",
                    top: {
                        xs: "16px",
                        sm: "22px",
                        lg: "28px",
                    },
                    left: {
                        xs: "16px",
                        sm: "22px",
                        lg: "30px",
                    },
                    right: {
                        xs: "16px",
                        sm: "22px",
                        lg: "30px",
                    },
                    height: {
                        xs: "160px",
                        sm: "180px",
                        lg: "198px",
                    },
                    borderRadius: {
                        xs: "12px",
                        md: "20px",
                    },
                    backgroundImage: `url("${item.image}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            />

            {/* SIDE CARD CONTENT */}

            <Box
                sx={{
                    position: "absolute",
                    top: {
                        xs: "194px",
                        sm: "220px",
                        lg: "256px",
                    },
                    left: {
                        xs: "10px",
                        sm: "15px",
                        lg: "15px",
                    },
                    right: {
                        xs: "10px",
                        sm: "15px",
                        lg: "15px",
                    },
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                }}
            >
                {/* TITLE */}

                <Typography
                    sx={{
                        fontFamily: "Alga, serif",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontSize: {
                            xs: "25px",
                            sm: "29px",
                            lg: "32px",
                        },
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        textAlign: "center",
                        color: "#292323",
                        px: {
                            xs: "4px !important",
                            md: "0px !important",
                        },
                    }}
                >
                    {item.title}
                </Typography>

                {/* SUBTITLE */}

                <Typography
                    sx={{
                        fontFamily: "Montserrat, sans-serif",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontSize: {
                            xs: "10px",
                            sm: "13px",
                            lg: "16px",
                        },
                        lineHeight: {
                            xs: "130%",
                            md: "100%",
                        },
                        letterSpacing: {
                            xs: "0.15em",
                            md: "0.30em",
                        },
                        textAlign: "center",
                        textTransform: "uppercase",
                        color: "#00000080",
                        mt: {
                            xs: "10px !important",
                            md: "12px !important",
                        },
                        maxWidth: "360px",
                        px: {
                            xs: "4px !important",
                            md: "0px !important",
                        },
                        whiteSpace: "pre-line",
                    }}
                >
                    {item.subtitle}
                </Typography>

                {/* PRICE / ITEMS / MINIMUM */}

                <Box
                    sx={{
                        width: "100%",
                        boxSizing: "border-box",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        px: {
                            xs: "4px !important",
                            sm: "8px !important",
                        },
                        mt: {
                            xs: "24px !important",
                            sm: "30px !important",
                            lg: "39px !important",
                        },
                        gap: {
                            xs: "5px",
                            sm: "8px",
                        },
                    }}
                >
                    {details.map(({ Icon, label, value }, i) => (
                        <Fragment key={label}>
                            {/* VERTICAL DIVIDER */}

                            {i !== 0 && (
                                <Box
                                    sx={{
                                        width: "1px",
                                        height: {
                                            xs: "34px",
                                            md: "40px",
                                        },
                                        backgroundColor: "#D5D0D0",
                                        flexShrink: 0,
                                    }}
                                />
                            )}

                            {/* ICON + LABEL / VALUE */}

                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: {
                                        xs: "5px",
                                        sm: "8px",
                                        lg: "14px",
                                    },
                                    minWidth: 0,
                                }}
                            >
                                <Box
                                    sx={{
                                        width: {
                                            xs: "20px",
                                            sm: "22px",
                                            lg: "24px",
                                        },
                                        height: {
                                            xs: "20px",
                                            sm: "22px",
                                            lg: "24px",
                                        },
                                        minWidth: {
                                            xs: "20px",
                                            sm: "22px",
                                            lg: "24px",
                                        },
                                        borderRadius: "50%",
                                        backgroundColor: "#650018",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <Icon
                                        sx={{
                                            fontSize: {
                                                xs: "11px",
                                                md: "13px",
                                            },
                                            color: "#FFFFFF",
                                        }}
                                    />
                                </Box>

                                <Box
                                    sx={{
                                        textAlign: "left",
                                        minWidth: 0,
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            fontFamily:
                                                "Montserrat, sans-serif",
                                            fontWeight: 400,
                                            fontStyle: "normal",
                                            fontSize: {
                                                xs: "8px",
                                                sm: "10px",
                                                lg: "12px",
                                            },
                                            lineHeight: "100%",
                                            letterSpacing: {
                                                xs: "0.08em",
                                                md: "0.30em",
                                            },
                                            textTransform: "uppercase",
                                            color: "#333333",
                                        }}
                                    >
                                        {label}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontFamily: "Alga, serif",
                                            fontWeight: 400,
                                            fontStyle: "normal",
                                            fontSize: {
                                                xs: "15px",
                                                sm: "18px",
                                                lg: "20px",
                                            },
                                            lineHeight: "100%",
                                            letterSpacing: "0%",
                                            color: "#292323",
                                            mt: {
                                                xs: "6px !important",
                                                md: "10px !important",
                                            },
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {value}
                                    </Typography>
                                </Box>
                            </Box>
                        </Fragment>
                    ))}
                </Box>
            </Box>

            {/* SIDE CARD BUTTON */}

            <Button
                sx={{
                    position: "absolute",
                    bottom: {
                        xs: "-17px",
                        md: "-19px",
                    },
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: {
                        xs: "155px",
                        sm: "175px",
                        lg: "190px",
                    },
                    height: {
                        xs: "44px",
                        sm: "48px",
                        lg: "54px",
                    },
                    borderRadius: "30px",
                    backgroundColor: "#650018",
                    color: "#FFFFFF",
                    fontFamily: "Alga, serif",
                    fontSize: {
                        xs: "15px",
                        sm: "16px",
                        lg: "18px",
                    },
                    fontWeight: 400,
                    textTransform: "none",
                    whiteSpace: "nowrap",
                    "&:hover": {
                        backgroundColor: "#850022",
                    },
                }}
            >
                Add To Cart
            </Button>
        </Box>
    );
}

/* -------------------------------------------------------
   FEATURED CARD
------------------------------------------------------- */

function FeaturedCard({ item }) {
    return (
        <Box
            sx={{
                width: "100% !important",
                maxWidth: "443px",
                height: {
                    xs: "400px",
                    sm: "460px",
                    lg: "511px",
                },
                position: "relative",
                boxSizing: "border-box",
                borderRadius: {
                    xs: "18px",
                    md: "24px",
                },
                border: "none",
                backgroundColor: "#F5F5F1",
                overflow: "hidden",
            }}
        >
            {/* FEATURED BACKGROUND IMAGE */}

            <Box
                sx={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `url("${item.image}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            />

            {/* FEATURED CARD CONTENT */}

            <Box
                sx={{
                    position: "absolute",
                    left: {
                        xs: "12px",
                        md: "15px",
                    },
                    right: {
                        xs: "12px",
                        md: "15px",
                    },
                    top: {
                        xs: "50%",
                        md: "50%",
                    },
                    transform: "translateY(-50%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                }}
            >
                <Typography
                    sx={{
                        fontFamily: "Alga, serif",
                        fontWeight: 400,
                        fontSize: {
                            xs: "26px",
                            sm: "28px",
                            lg: "30px",
                        },
                        lineHeight: "100%",
                        color: "#FFFFFF",
                    }}
                >
                    {item.title}
                </Typography>

                <Typography
                    sx={{
                        fontFamily: "Montserrat, sans-serif",
                        fontWeight: 400,
                        fontSize: {
                            xs: "11px",
                            sm: "12px",
                            lg: "13px",
                        },
                        lineHeight: 1.5,
                        color: "#FFFFFF",
                        mt: {
                            xs: "12px !important",
                            md: "15px !important",
                        },
                        whiteSpace: "pre-line",
                        maxWidth: "100%",
                    }}
                >
                    {item.subtitle}
                </Typography>

                <Button
                    sx={{
                        position: {
                            xs: "relative",
                            md: "absolute",
                        },
                        top: {
                            xs: "auto",
                            md: "100px",
                        },
                        mt: {
                            xs: "24px !important",
                            md: "0px !important",
                        },
                        width: {
                            xs: "85%",
                            sm: "90%",
                        },
                        maxWidth: "320px",
                        height: {
                            xs: "46px",
                            md: "54px",
                        },
                        borderRadius: "30px",
                        backgroundColor: "#FFFFFF",
                        color: "#292323",
                        fontFamily: "Alga, serif",
                        fontSize: {
                            xs: "15px",
                            md: "16px",
                        },
                        fontWeight: 400,
                        textTransform: "none",
                        "&:hover": {
                            backgroundColor: "#F2EAEA",
                        },
                    }}
                >
                    Add To Cart
                </Button>
            </Box>
        </Box>
    );
}

/* -------------------------------------------------------
   SECTION 5
------------------------------------------------------- */

export default function Section5() {
    return (
        <Box
            component="section"
            sx={{
                width: "100%",
                backgroundColor: "#FFFFFF",
                backgroundImage:
                    "radial-gradient(#EAEAEA 0.8px, transparent 0.8px)",
                backgroundSize: "12px 12px",

                px: {
                    xs: "15px !important",
                    sm: "20px !important",
                    md: "25px !important",
                },

                pt: {
                    xs: "30px !important",
                    sm: "35px !important",
                    md: "30px !important",
                },

                pb: {
                    xs: "30px !important",
                    sm: "35px !important",
                    md: "25px !important",
                },

                overflow: "hidden",
                boxSizing: "border-box",
            }}
        >
            {/* SECTION HEADING */}

            <Box
                sx={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",

                    mb: {
                        xs: "30px !important",
                        sm: "45px !important",
                        md: "80px !important",
                    },
                }}
            >
                <Typography
                    sx={{
                        fontFamily: "Alga, serif",
                        fontWeight: 400,
                        fontStyle: "normal",
                        fontSize: {
                            xs: "34px",
                            sm: "50px",
                            md: "74px",
                        },
                        lineHeight: "100%",
                        letterSpacing: "0%",
                        color: "#650018",
                        textTransform: "uppercase",

                        mt: {
                            xs: "20px !important",
                            sm: "30px !important",
                            md: "40px !important",
                        },

                        mb: {
                            xs: "12px !important",
                            md: "20px !important",
                        },

                        textAlign: "center",
                    }}
                >
                    CURATED FAVOURITES
                </Typography>

                <Typography
                    sx={{
                        fontFamily: "Delight, sans-serif",
                        fontWeight: 300,
                        fontStyle: "normal",
                        fontSize: {
                            xs: "14px",
                            sm: "17px",
                            md: "20px",
                        },
                        lineHeight: {
                            xs: "140%",
                            md: "100%",
                        },
                        letterSpacing: "0%",
                        color: "#333333",
                        maxWidth: "800px",
                        width: "100%",
                        mx: "auto !important",
                        textAlign: "center",
                        display: "block",

                        mb: {
                            xs: "15px !important",
                            sm: "25px !important",
                            md: "90px !important",
                        },

                        px: {
                            xs: "5px !important",
                            md: "0px !important",
                        },
                    }}
                >
                    Six boxes we return to again and again. Each is assembled
                    by hand, packed for freshness and finished with a gold-edged lid.
                </Typography>
            </Box>

            {/* THREE CARD LAYOUT */}

            <Grid
                container
                spacing={{
                    xs: 3,
                    sm: 3,
                    lg: 3,
                }}
                sx={{
                    width: "100%",
                    maxWidth: "1500px",
                    mx: "auto !important",
                    alignItems: "start",
                    justifyContent: "center",
                }}
            >
                {/* GRID 1 - WELLNESS EDIT */}

                <Grid
                    size={{ xs: 12, sm: 6, lg: 4 }}
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        mt: {
                            xs: "0px !important",
                            lg: "0px !important",
                        },
                    }}
                >
                    <NonFeaturedCard item={favourites[0]} />
                </Grid>

                {/* GRID 2 - CELEBRATION BOX */}

                <Grid
                    size={{ xs: 12, sm: 6, lg: 4 }}
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        mt: {
                            xs: "0px !important",
                            lg: "-50px !important",
                        },
                    }}
                >
                    <FeaturedCard item={favourites[1]} />
                </Grid>

                {/* GRID 3 - THE LITTLE JOY */}

                <Grid
                    size={{ xs: 12, sm: 6, lg: 4 }}
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        mt: {
                            xs: "0px !important",
                            sm: "0px !important",
                            lg: "0px !important",
                        },
                    }}
                >
                    <NonFeaturedCard item={favourites[2]} />
                </Grid>
            </Grid>

            {/* VIEW ALL BUTTON */}

            <Button
                fullWidth
                sx={{
                    mt: {
                        xs: "35px !important",
                        sm: "40px !important",
                        md: "45px !important",
                    },
                    height: {
                        xs: "46px",
                        md: "54px",
                    },
                    border: "1px solid #E4DCDC",
                    borderRadius: "30px",
                    color: "#292323",
                    fontFamily: "Alga, serif",
                    fontWeight: 400,
                    fontSize: {
                        xs: "14px",
                        md: "16px",
                    },
                    textTransform: "none",
                    backgroundColor: "rgba(255,255,255,0.5)",
                    "&:hover": {
                        backgroundColor: "#650018",
                        color: "#FFFFFF",
                    },
                    mb: {
                        xs: "25px !important",
                        md: "40px !important",
                    },
                }}
            >
                View All Curated Favourites
            </Button>
        </Box>
    );
}
