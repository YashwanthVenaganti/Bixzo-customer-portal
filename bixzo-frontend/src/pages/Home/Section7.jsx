
import { Box, Typography } from "@mui/material";
import {
    CheckCircle2,
    Gift,
    ShoppingBag,
    Sparkles,
} from "lucide-react";

const promises = [
    {
        icon: <CheckCircle2 size={13} />,
        title: "Thoughtfully Curated",
        description: "Every box is assembled with intention.",
    },
    {
        icon: <Gift size={13} />,
        title: "Made for Every Moment",
        description: "From everyday snacking to celebrations and gifting.",
    },
    {
        icon: <ShoppingBag size={13} />,
        title: "Easy to Customise",
        description: "Create your own box with MIXZO.",
    },
    {
        icon: <Sparkles size={13} />,
        title: "Packed to Impress",
        description:
            "A beautiful unboxing experience from the first look to the last bite.",
    },
];

export default function Section7() {
    return (
        <Box
            sx={{
                width: "100% !important",
                backgroundColor: "#F9F9F7 !important",
                position: "relative !important",
                boxSizing: "border-box !important",
                overflow: "hidden",

                // Space below the snack images
                pb: {
                    xs: "100px !important",
                    sm: "120px !important",
                    md: "200px !important",
                },
            }}
        >
            {/* Main Section */}
            <Box
                sx={{
                    width: "100% !important",
                    minHeight: {
                        xs: "auto",
                        md: "400px !important",
                    },
                    position: "relative !important",
                    overflow: "visible !important",
                    backgroundColor: "#F9F9F7 !important",
                    backgroundImage: "url('/section7.svg') !important",
                    backgroundSize: "cover !important",
                    backgroundPosition: "center center !important",
                    backgroundRepeat: "no-repeat !important",

                    px: {
                        xs: "18px !important",
                        sm: "28px !important",
                        md: "3% !important",
                    },
                    pt: {
                        xs: "35px !important",
                        sm: "40px !important",
                        md: "45px !important",
                    },
                    pb: {
                        xs: "190px !important",
                        sm: "220px !important",
                        md: "35px !important",
                    },
                }}
            >
                {/* Left Content */}
                <Box
                    sx={{
                        position: "relative !important",
                        zIndex: "2 !important",
                        width: {
                            xs: "100% !important",
                            md: "62% !important",
                        },
                        maxWidth: "680px !important",
                    }}
                >
                    {/* Heading */}
                    <Typography
                        sx={{
                            fontFamily: "Alga, serif !important",
                            fontSize: {
                                xs: "48px !important",
                                sm: "68px !important",
                                md: "96px !important",
                            },
                            fontWeight: "400 !important",
                            fontStyle: "normal !important",
                            lineHeight: "100% !important",
                            letterSpacing: "0% !important",
                            color: "#FFFFFF !important",
                            mb: "8px !important",
                        }}
                    >
                        Why BIXZO?
                    </Typography>

                    {/* Subtitle */}
                    <Typography
                        sx={{
                            fontFamily: "Montserrat, sans-serif !important",
                            fontSize: {
                                xs: "13px !important",
                                sm: "16px !important",
                                md: "20px !important",
                            },
                            fontWeight: "400 !important",
                            fontStyle: "normal !important",
                            lineHeight: {
                                xs: "140% !important",
                                md: "100% !important",
                            },
                            letterSpacing: "0% !important",
                            textAlign: "left",
                            color: "#FFFFFF !important",
                            mb: {
                                xs: "22px !important",
                                md: "25px !important",
                            },
                        }}
                    >
                        Four small promises that add up to a box people remember.
                    </Typography>

                    {/* Promises Grid */}
                    <Box
                        sx={{
                            display: "grid !important",
                            gridTemplateColumns: {
                                xs: "1fr !important",
                                sm: "1fr 1fr !important",
                            },
                            gap: {
                                xs: "12px !important",
                                sm: "16px !important",
                                md: "20px !important",
                            },
                            maxWidth: "600px !important",
                            width: "100% !important",
                        }}
                    >
                        {promises.map((item, index) => (
                            <Box
                                key={item.title}
                                sx={{
                                    display: "flex !important",
                                    alignItems: "center !important",
                                    gap: {
                                        xs: "14px !important",
                                        sm: "16px !important",
                                        md: "24px !important",
                                    },
                                    width: "100% !important",
                                    maxWidth: "490px !important",
                                    minHeight: {
                                        xs: "95px !important",
                                        sm: "110px !important",
                                        md: "125px !important",
                                    },
                                    height: {
                                        xs: "auto",
                                        md: "125px !important",
                                    },
                                    boxSizing: "border-box !important",
                                    p: {
                                        xs: "13px !important",
                                        sm: "16px !important",
                                        md: "20px !important",
                                    },
                                    background:
                                        index === 0
                                            ? "linear-gradient(90deg, #8D0000 0%, rgba(74, 3, 3, 0) 100%) !important"
                                            : "rgba(55,0,12,0.25) !important",
                                }}
                            >
                                {/* Icon */}
                                <Box
                                    sx={{
                                        width: {
                                            xs: "28px !important",
                                            md: "30px !important",
                                        },
                                        height: {
                                            xs: "28px !important",
                                            md: "30px !important",
                                        },
                                        minWidth: {
                                            xs: "28px !important",
                                            md: "30px !important",
                                        },
                                        borderRadius: "50% !important",
                                        backgroundColor: "#A84D32 !important",
                                        color: "#FFFFFF !important",
                                        display: "flex !important",
                                        justifyContent: "center !important",
                                        alignItems: "center !important",
                                    }}
                                >
                                    {item.icon}
                                </Box>

                                {/* Text */}
                                <Box
                                    sx={{
                                        flex: "1 !important",
                                        minWidth: 0,
                                        display: "flex !important",
                                        flexDirection: "column !important",
                                        justifyContent: "center !important",
                                        textAlign: "left !important",
                                    }}
                                >
                                    {/* Title */}
                                    <Typography
                                        sx={{
                                            fontFamily: "Alga, serif !important",
                                            fontSize: {
                                                xs: "19px !important",
                                                sm: "21px !important",
                                                md: "24px !important",
                                            },
                                            fontWeight: "400 !important",
                                            fontStyle: "normal !important",
                                            lineHeight: "110% !important",
                                            letterSpacing: "0% !important",
                                            color: "#FFFFFF !important",
                                            mb: "8px !important",
                                        }}
                                    >
                                        {item.title}
                                    </Typography>

                                    {/* Description */}
                                    <Typography
                                        sx={{
                                            fontFamily:
                                                "Montserrat, sans-serif !important",
                                            fontSize: {
                                                xs: "11px !important",
                                                sm: "13px !important",
                                                md: "16px !important",
                                            },
                                            fontWeight: "400 !important",
                                            fontStyle: "normal !important",
                                            lineHeight: {
                                                xs: "130% !important",
                                                md: "100% !important",
                                            },
                                            letterSpacing: "0% !important",
                                            color: "rgba(255,255,255,0.85) !important",
                                        }}
                                    >
                                        {item.description}
                                    </Typography>
                                </Box>
                            </Box>
                        ))}
                    </Box>
                </Box>

                {/* Snack Images */}
                <Box
                    sx={{
                        position: "absolute !important",
                        top: {
                            xs: "auto !important",
                            md: "250px !important",
                        },
                        bottom: {
                            xs: "-75px !important",
                            sm: "-95px !important",
                            md: "auto !important",
                        },
                        right: "0px !important",
                        zIndex: "3 !important",
                        width: {
                            xs: "100% !important",
                            md: "40% !important",
                        },
                        display: "flex !important",
                        justifyContent: {
                            xs: "center !important",
                            md: "flex-start !important",
                        },
                        alignItems: "flex-start !important",
                        gap: {
                            xs: "6px !important",
                            md: "7px !important",
                        },
                        pointerEvents: "none !important",
                    }}
                >
                    {/* First Snack Image */}
                    <Box
                        component="img"
                        src="/snack1.svg"
                        alt="Assorted snacks and pastries"
                        sx={{
                            width: {
                                xs: "42% !important",
                                sm: "36% !important",
                                md: "239px !important",
                            },
                            maxWidth: {
                                xs: "165px !important",
                                md: "239px !important",
                            },
                            height: {
                                xs: "230px !important",
                                sm: "300px !important",
                                md: "431px !important",
                            },
                            objectFit: "cover !important",
                            borderRadius: "44px !important",
                            display: "block !important",
                        }}
                    />

                    {/* Second Snack Image */}
                    <Box
                        component="img"
                        src="/snack2.svg"
                        alt="Assorted snacks and pastries"
                        sx={{
                            width: {
                                xs: "42% !important",
                                sm: "36% !important",
                                md: "239px !important",
                            },
                            maxWidth: {
                                xs: "165px !important",
                                md: "239px !important",
                            },
                            height: {
                                xs: "230px !important",
                                sm: "300px !important",
                                md: "431px !important",
                            },
                            objectFit: "cover !important",
                            borderRadius: "44px !important",
                            display: "block !important",
                        }}
                    />
                </Box>
            </Box>
        </Box>
    );
}
