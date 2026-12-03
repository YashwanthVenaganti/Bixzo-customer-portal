"use client";

import Link from "next/link";
import {
  Box,
  Button,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const FONT_HEADING = {
  xs: "20px",
  sm: "22px",
  md: "24px",
};

const FONT_BODY = {
  xs: "14px",
  sm: "16px",
  md: "18px",
};

const FONT_MEDIUM = {
  xs: "14px",
  sm: "16px",
  md: "18px",
};

const FONT_BAR = {
  xs: "12px",
  sm: "14px",
  md: "18px",
};

const linkSx = {
  fontFamily: "'Source Serif 4', serif !important",
  fontWeight: "300 !important",
  fontSize: "16px !important",
  fontStyle: "normal !important",
  lineHeight: "100% !important",
  letterSpacing: "0% !important",
  color: "#F5EDEF !important",
  textDecoration: "none",
  "&:hover": {
    color: "#E8C96E !important",
  },
  mt: "30px !important",
};

const headingSx = {
  fontFamily: "'Cormorant Garamond', serif !important",
  fontWeight: "500 !important",
  fontStyle: "normal !important",
  lineHeight: "100% !important",
  letterSpacing: "0% !important",
  color: "#ffff",
  mb: "0px",
  fontSize: "24px",
};

const navigationSections = [
  {
    title: "Explore",
    size: { xs: 6, md: 2.5 },
    links: [
      { label: "Home", href: "/" },
      { label: "BIXZO Boxes", href: "/boxes/kids" },
      { label: "MIXZO", href: "/mixzo" },
      { label: "Occasions", href: "/occasions" },
    ],
  },
  {
    title: "BIXZO Boxes",
    size: { xs: 6, md: 2.5 },
    links: [
      { label: "Kids", href: "/boxes/kids" },
      { label: "Healthy", href: "/boxes/healthy" },
      { label: "Premium", href: "/boxes/premium" },
      { label: "Classic", href: "/boxes/classic" },
    ],
  },
  {
    title: "Company",
    size: { xs: 6, md: 2 },
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: <InstagramIcon />,
    color: "#E4405F",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: <FacebookIcon />,
    color: "#1877F2",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: <LinkedInIcon />,
    color: "#0A66C2",
  },
];

const policyLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  {
    label: "Shipping & Delivery Policy",
    href: "/shipping-policy",
  },
  {
    label: "Cancellation & Refund Policy",
    href: "/refund-policy",
  },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        height: "auto",
        minHeight: "unset",
        display: "flex",
        flexDirection: "column",
        color: "#FFFFFF",
        backgroundColor: "#4F1524",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        overflow: "hidden",
        boxSizing: "border-box",
        paddingLeft: {
          xs: "25px !important",

          md: "0px !important",
        },
        paddingRight: {
          xs: "25px !important",

          md: "0px !important",
        },
      }}
    >
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          width: "100%",
          flex: "1 0 auto",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
          px: {
            xs: "16px",
            sm: "24px",
            md: "32px !important",
          },

          pt: "30px !important",
          mt: "20px !important",
        }}
      >
        <Grid
          container
          columnSpacing={{ xs: 3, sm: 3, md: 4 }}
          rowSpacing={{ xs: 4, sm: 3, md: 0 }}
          sx={{
            alignItems: "flex-start",
            mt: "0px !important",
            pt: 0,
          }}
        >
          {navigationSections.map((section) => (
            <Grid key={section.title} size={section.size}>
              <Typography sx={headingSx}>{section.title}</Typography>

              <Stack spacing="8px">
                {section.links.map((item) => (
                  <Typography
                    key={item.label}
                    component={Link}
                    href={item.href}
                    sx={linkSx}
                  >
                    {item.label}
                  </Typography>
                ))}
              </Stack>
            </Grid>
          ))}

          <Grid size={{ xs: 6, md: 2 }}>
            <Typography sx={headingSx}>Connect</Typography>

            <Stack
              spacing="16px"
              sx={{
                width: "100%",
                maxWidth: "155px",
              }}
            >
              {socialLinks.map((item) => (
                <Box
                  key={item.label}
                  component="a"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    width: "100%",
                    height: { xs: "44px", md: "52px" },
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    px: "20px",
                    boxSizing: "border-box",
                    color: "#F5EDEF",
                    textDecoration: "none",
                    transition: "background-color 0.2s ease",
                    mt: "5px !important",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: item.color,
                      "& svg": {
                        fontSize: { xs: "18px", md: "20px" },
                      },
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Typography
                    sx={{
                      fontFamily: "'Source Serif 4', serif !important",
                      fontWeight: 300,
                      fontStyle: "normal",
                      fontSize: "18px",
                      lineHeight: "100%",
                      letterSpacing: "0%",
                      color: "#F5EDEF",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <Box
              sx={{
                width: "100%",
                minHeight: { xs: "auto", md: "250px" },
                backgroundColor: "#F8E8D8",
                borderRadius: { xs: "20px", md: "28px" },
                overflow: "hidden",
                color: "#FFFFFF",
                boxSizing: "border-box",
                padding: "0 !important",
              }}
            >
              <Box
                sx={{
                  padding: {
                    xs: "24px !important",
                    md: "24px 31px 32px !important",
                  },
                  boxSizing: "border-box",
                }}
              >
                <Typography
                  sx={{
                    ...headingSx,
                    color: "#000000",
                    mb: "8px !important",
                    fontSize: "24px",
                  }}
                >
                  Need Help?
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "'Source Serif 4', serif !important",
                    fontWeight: "300 !important",
                    fontSize: FONT_BODY,
                    fontStyle: "normal !important",
                    lineHeight: "120% !important",
                    letterSpacing: "0% !important",
                    color: "#000000 !important",
                  }}
                >
                  Have a question or planning something special?
                </Typography>

                <Button
                  component={Link}
                  href="/contact"
                  variant="outlined"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    width: { xs: "170px !important", md: "193px !important" },
                    height: { xs: "40px !important", md: "46px !important" },
                    mt: "20px !important",
                    borderRadius: "44px !important",
                    border: "0.5px solid rgba(255,255,255,0.55) !important",
                    backgroundColor: "#4F1524 !important",
                    color: "#FFFFFF !important",
                    fontFamily: "'Cormorant Garamond', serif !important",
                    fontWeight: "400 !important",
                    fontSize: "18px !important",
                    fontStyle: "normal !important",
                    lineHeight: "100% !important",
                    letterSpacing: "0% !important",
                    textTransform: "none !important",
                    justifyContent: "space-between !important",
                    px: "20px !important",
                    transition: "all 0.3s ease-in-out !important",
                    "& .MuiButton-endIcon": {
                      ml: "0 !important",
                    },
                    "& .MuiSvgIcon-root": {
                      fontSize: { xs: "18px", md: "23px" },
                    },
                    "&:hover": {
                      borderColor: "#E8C96E !important",
                      backgroundColor: "#621D32 !important",
                      transform: "translateY(-2px) !important",
                    },
                  }}
                >
                  Get in Touch
                </Button>
              </Box>

              <Divider
                sx={{
                  borderColor: "0.5px solid #00000078",
                }}
              />

              <Box
                sx={{
                  padding: {
                    xs: "16px 24px !important",
                    md: "19px 31px !important",
                  },
                  boxSizing: "border-box",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Source Serif 4', serif !important",
                    fontWeight: "300 !important",
                    fontSize: "14px !important",
                    fontStyle: "normal !important",
                    lineHeight: "130% !important",
                    letterSpacing: "0% !important",
                    color: "#000000 !important",
                    position: "relative",
                  }}
                >
                  Delivery Cities: Bengaluru, Chennai, Hyderabad
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Grid
          container
          columnSpacing={4}
          rowSpacing={2}
          sx={{
            alignItems: "center",
            width: "100%",
            mt: { xs: "36px", md: "40px !important" },
          }}
        >
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{
              display: "flex",
              alignItems: "center",
              width: {
                xs: "100% !important",
                md: "459px !important",
              },
              maxWidth: {
                xs: "100% !important",
                md: "459px !important",
              },
              height: "115px !important",
              flex: {
                xs: "0 0 100% !important",
                md: "0 0 459px !important",
              },
              boxSizing: "border-box",
              mb: "20px !important",
            }}
          >
            <Box
              component={Link}
              href="/"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                textDecoration: "none",
                width: "100% !important",
                height: "100% !important",
                mt: { xs: "20px !important", md: "0px !important" },
              }}
            >
              <Box
                component="img"
                src="/logo.png"
                alt="BIXZO"
                sx={{
                  width: "100% !important",
                  height: "90px !important",
                  display: "block",
                  objectFit: "contain",
                  objectPosition: "left center",
                }}
              />
            </Box>
          </Grid>

          <Grid
            size={{ xs: 12, md: 7 }}
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
              minWidth: 0,
              mt: { xs: "0px", md: "40px !important" },
              mb: { xs: "20px !important", md: "0px !important" }
            }}
          >
            <Stack
              direction="row"
              divider={
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{
                    borderColor: "rgba(255,255,255,0.65)",
                    borderRightWidth: "1px",
                    height: "20px",
                    alignSelf: "center",
                    display: { xs: "none", sm: "block" },
                  }}
                />
              }
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "flex-start",
                flexWrap: { xs: "nowrap", sm: "wrap", md: "nowrap" },
                columnGap: { xs: 0, sm: "24px", md: "10px" },
                rowGap: "20px",
                width: "100%",
              }}
            >
              {policyLinks.map((item) => (
                <Typography
                  key={item.label}
                  component={Link}
                  href={item.href}
                  sx={{
                    fontFamily: "'Cormorant Garamond', serif !important",
                    fontWeight: "400 !important",
                    fontStyle: "normal !important",
                    fontSize: "18px !important",
                    lineHeight: "100% !important",
                    letterSpacing: "0% !important",
                    color: "#FFFFFF !important",
                    whiteSpace: "nowrap",
                    textDecoration: "none",
                    flexShrink: 0,
                    "&:hover": {
                      color: "#E8C96E !important",
                    },
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>

      <Box
        component="div"
        sx={{
          width: "100% !important",
          backgroundColor: "#4F1524",
          minHeight: "40px",
          display: "flex",
          alignItems: "center",
          boxSizing: "border-box",
          px: {
            xs: "12px !important",
            md: "20px !important",
          },
          borderTop: "0.5px solid #FFFFFF !important",
          py: {
            xs: "12px",
            md: 0,
          },
          mt: "auto !important",
        }}
      >
        <Grid
          container
          columnSpacing={0}
          wrap="nowrap"
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            minHeight: "40px",
          }}
        >
          <Grid
            size={{ xs: "auto", sm: 6 }}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              minWidth: 0,
            }}
          >
            <Typography
              sx={{
                fontFamily: "'Source Serif 4', serif !important",
                fontWeight: 300,
                fontStyle: "normal",
                fontSize: {
                  xs: "11px",
                  sm: "13px",
                  md: "14px",
                },
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "#FFFFFF",
                whiteSpace: "nowrap",
              }}
            >
              © 2026 BIXZO. All Rights Reserved.
            </Typography>
          </Grid>

          <Grid
            size={{ xs: "auto", sm: 6 }}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              minWidth: 0,
              ml: "auto !important",
            }}
          >
            <Link
              href="https://www.waytowebs.com/"
              target="_blank"
              rel="noopener noreferrer"
              underline="none"
              sx={{ display: "inline-flex" }}
            >
              <Typography
                sx={{
                  fontFamily: "'Source Serif 4', serif !important",
                  fontWeight: 300,
                  fontStyle: "normal",
                  fontSize: {
                    xs: "11px",
                    sm: "13px",
                    md: "14px",
                  },
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  color: "#FFFFFF",
                  whiteSpace: "nowrap",
                  textAlign: "right",
                  cursor: "pointer",
                  "&:hover": {
                    textDecoration: "underline",
                  },
                }}
              >
                Developed By Waytowebs
              </Typography>
            </Link>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}