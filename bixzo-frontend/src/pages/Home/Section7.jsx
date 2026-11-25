import { Box, Typography } from "@mui/material";
import {
  CheckCircle2,
  Gift,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const promises = [
  {
    icon: <CheckCircle2 size={18} />,
    title: "Thoughtfully Curated",
    description: "Every box is assembled with intention.",
  },
  {
    icon: <Gift size={18} />,
    title: "Made for Every Moment",
    description: "From everyday snacking to celebrations and gifting.",
  },
  {
    icon: <ShoppingBag size={18} />,
    title: "Easy to Customise",
    description: "Create your own box with MIXZO.",
  },
  {
    icon: <Sparkles size={18} />,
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
        background: "#FDF6F0 !important",
        backgroundColor: "#FDF6F0 !important",
        backgroundImage: "none !important",
        position: "relative !important",
        boxSizing: "border-box !important",
        overflow: "hidden !important",
        pb: {
          xs: "95px !important",
          sm: "115px !important",
          md: "120px !important",
          lg: "145px !important",
        },
      }}
    >
      <Box
        sx={{
          width: "100% !important",
          height: {
            xs: "auto !important",
            md: "100% !important",
          },
          minHeight: 0,
          position: "relative !important",
          overflow: "visible !important",
          backgroundColor: "#FDF6F0 !important",
          backgroundImage: "url('/section7.svg') !important",
          backgroundSize: "cover !important",
          backgroundPosition: "center center !important",
          backgroundRepeat: "no-repeat !important",
          px: {
            xs: "18px !important",
            sm: "28px !important",
            md: "3.5% !important",
            lg: "4% !important",
          },
          pt: {
            xs: "38px !important",
            sm: "45px !important",
            md: "40px !important",
            lg: "52px !important",
          },
          pb: {
            xs: "160px !important",
            sm: "195px !important",
            md: "35px !important",
          },
          boxSizing: "border-box !important",
        }}
      >
        {/* Left Content & Promise Cards */}
        <Box
          sx={{
            position: "relative !important",
            zIndex: "2 !important",
            width: {
              xs: "100% !important",
              md: "58% !important",
              lg: "60% !important",
            },
            maxWidth: "740px !important",
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Cormorant Garamond', serif !important",
              fontSize: {
                xs: "44px !important",
                sm: "56px !important",
                md: "64px !important",
                lg: "64px !important",
              },
              fontWeight: "500 !important",
              fontStyle: "normal !important",
              lineHeight: "100% !important",
              letterSpacing: "0% !important",
              textTransform: "uppercase",
              color: "#FFFFFF !important",
              mb: {
                xs: "8px !important",
                md: "10px !important",
              },
            }}
          >
            Why BIXZO?
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: {
                xs: "13px !important",
                sm: "14px !important",
                md: "16px !important",
                lg: "16px !important",
              },
              fontWeight: "300 !important",
              fontStyle: "normal !important",
              lineHeight: "100% !important",
              letterSpacing: "0% !important",
              textAlign: "left",
              color: "#FFFFFF !important",
              mb: {
                xs: "22px !important",
                sm: "26px !important",
                md: "24px !important",
                lg: "30px !important",
              },
            }}
          >
            Four small promises that add up to a box people remember.
          </Typography>


          <Box
            sx={{
              display: "grid !important",
              gridTemplateColumns: {
                xs: "1fr !important",
                sm: "1fr 1fr !important",
              },
              gap: {
                xs: "12px !important",
                sm: "14px !important",
                md: "16px !important",
                lg: "20px !important",
              },
              maxWidth: "740px !important",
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
                    sm: "14px !important",
                    md: "16px !important",
                    lg: "22px !important",
                  },
                  width: "100% !important",
                  borderRadius:"24px",
                  minHeight: {
                    xs: "88px !important",
                    sm: "108px !important",
                    md: "112px !important",
                    lg: "125px !important",
                  },
                  height: {
                    xs: "auto !important",
                    md: "112px !important",
                    lg: "125px !important",
                  },
                  boxSizing: "border-box !important",
                  p: {
                    xs: "13px !important",
                    sm: "15px !important",
                    md: "16px !important",
                    lg: "20px !important",
                  },
                  background:
                    index === 0
                      ? "linear-gradient(90deg, #7B0725 0%, #621327 100%) !important"
                      : "#621327 !important",
                }}
              >
                <Box
                  sx={{
                    width: {
                      xs: "28px !important",
                      lg: "32px !important",
                    },
                    height: {
                      xs: "28px !important",
                      lg: "40px !important",
                    },
                    minWidth: {
                      xs: "28px !important",
                      lg: "40px !important",
                    },
                    borderRadius: "50% !important",
                    backgroundColor: "#FDF6F0 !important",
                    color: "#4F1524 !important",
                    display: "flex !important",
                    justifyContent: "center !important",
                    alignItems: "center !important",
                  }}
                >
                  {item.icon}
                </Box>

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
                  <Typography
                    sx={{
                      fontFamily: "'Cormorant Garamond', serif !important",
                      fontSize: {
                        xs: "18px !important",
                        sm: "20px !important",
                        md: "20px !important",
                        lg: "24px !important",
                      },
                      fontWeight: "500 !important",
                      fontStyle: "normal !important",
                      lineHeight: "100% !important",
                      letterSpacing: "0% !important",
                      color: "#FFFFFF !important",
                      mb: "6px !important",
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "'Source Serif 4', serif !important",
                      fontSize: {
                        xs: "12px !important",
                        sm: "13px !important",
                        md: "14px !important",
                        lg: "16px !important",
                      },
                      fontWeight: "300 !important",
                      fontStyle: "normal !important",
                      lineHeight: "130% !important",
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


        <Box
          sx={{
            position: "absolute !important",
            top: {
              xs: "auto !important",
              md: "auto !important",
            },
            bottom: {
              xs: "-75px !important",
              sm: "-95px !important",
              md: "-95px !important",
              lg: "-115px !important",
            },
            right: {
              xs: "0px !important",
              md: "2% !important",
              lg: "3% !important",
            },
            zIndex: "3 !important",
            width: {
              xs: "100% !important",
              md: "38% !important",
              lg: "36% !important",
            },
            maxWidth: {
              xs: "100% !important",
              md: "410px !important",
              lg: "490px !important",
            },
            display: "flex !important",
            justifyContent: {
              xs: "center !important",
              md: "flex-end !important",
            },
            alignItems: "flex-end !important",
            gap: {
              xs: "8px !important",
              sm: "10px !important",
              md: "17px !important",
              lg: "17px !important",
            },
            pointerEvents: "none !important",
          }}
        >
          <Box
            component="img"
            src="/snack1.svg"
            alt="Assorted snacks and pastries"
            sx={{
              width: {
                xs: "43% !important",
                sm: "35% !important",
                md: "48% !important",
                lg: "239px !important",
              },
              maxWidth: {
                xs: "160px !important",
                sm: "185px !important",
                md: "195px !important",
                lg: "239px !important",
              },
              height: {
                xs: "220px !important",
                sm: "275px !important",
                md: "340px !important",
                lg: "431px !important",
              },
              objectFit: "cover !important",
              borderRadius: {
                xs: "24px !important",
                md: "23px !important",
                lg: "24px !important",
              },
              display: "block !important",
            }}
          />

          <Box
            component="img"
            src="/snack2.svg"
            alt="Assorted snacks and pastries"
            sx={{
              width: {
                xs: "43% !important",
                sm: "35% !important",
                md: "48% !important",
                lg: "239px !important",
              },
              maxWidth: {
                xs: "160px !important",
                sm: "185px !important",
                md: "195px !important",
                lg: "239px !important",
              },
              height: {
                xs: "220px !important",
                sm: "275px !important",
                md: "340px !important",
                lg: "431px !important",
              },
              objectFit: "cover !important",
              borderRadius: {
                xs: "24px !important",
                md: "24px !important",
                lg: "24px !important",
              },
              display: "block !important",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}