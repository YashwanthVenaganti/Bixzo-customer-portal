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
  xs: "18px",
  sm: "20px",
  md: "22px",
};

const FONT_BODY = {
  xs: "13px",
  sm: "14px",
  md: "14.5px",
};

const FONT_MEDIUM = {
  xs: "13px",
  sm: "14px",
  md: "15px",
};

const FONT_BAR = {
  xs: "11px",
  sm: "12.5px",
  md: "13px",
};

const linkSx = {
  fontFamily: "'Source Serif 4', serif !important",
  fontWeight: "300 !important",
  fontSize: { xs: "13.5px !important", md: "14.5px !important" },
  fontStyle: "normal !important",
  lineHeight: "120% !important",
  letterSpacing: "0% !important",
  color: "#F5EDEF !important",
  textDecoration: "none",
  transition: "color 0.2s ease",
  "&:hover": {
    color: "#E8C96E !important",
  },
  mt: "14px !important",
};

const headingSx = {
  fontFamily: "'Cormorant Garamond', serif !important",
  fontWeight: "500 !important",
  fontStyle: "normal !important",
  lineHeight: "110% !important",
  letterSpacing: "0% !important",
  color: "#ffff",
  mb: "4px",
  fontSize: { xs: "19px", md: "22px" },
};

const navigationSections = [
  {
    title: "Explore",
    size: { xs: 6, md: 2.5 },
    links: [
      { label: "Home", href: "/" },
      { label: "BIXZO Boxes", href: "/boxes" },
      { label: "MIXZO", href: "/mixzo" },
      { label: "Occasions", href: "/occasions" },
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "BIXZO Boxes",
    size: { xs: 6, md: 2.5 },
    links: [
      { label: "Kids", href: "/boxes/kids" },
      { label: "Healthy", href: "/boxes/healthy" },
      { label: "Premium", href: "/boxes/premium" },
      { label: "Normal", href: "/boxes/normal" },
    ],
  },
  {
    title: "Businesses",
    size: { xs: 6, md: 2 },
    links: [
      {
        label: "Corporate & Bulk Orders",
        href: "/businesses/corporate-orders",
      },
      {
        label: "Corporate Gifting",
        href: "/businesses/corporate-gifting",
      },
      { label: "Events", href: "/businesses/events" },
      {
        label: "Customization",
        href: "/businesses/customization",
      },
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
      }}
    >
      {/* Main Footer Content */}
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          width: "100%",
          maxWidth: "1280px",
          mx: "auto",
          flex: "1 0 auto",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
          px: {
            xs: "16px",
            sm: "24px",
            md: "32px",
          },
          paddingLeft: {
            xs: "16px !important",
            sm: "24px !important",
            md: "32px !important",
          },
          paddingRight: {
            xs: "16px !important",
            sm: "24px !important",
            md: "32px !important",
          },
          pt: "28px !important",
          pb: "16px !important",
          mt: "0px !important",
        }}
      >
        {/* Navigation and Help Section */}
        <Grid
          container
          columnSpacing={{ xs: 3, sm: 3, md: 4 }}
          rowSpacing={{ xs: 4, sm: 3, md: 0 }}
          alignItems="flex-start"
          sx={{
            mt: "0px !important",
            pt: 0,
          }}
        >
          {navigationSections.map((section) => (
            <Grid key={section.title} size={section.size}>
              <Typography sx={headingSx}>
                {section.title}
              </Typography>

              <Stack
                spacing="8px"

              >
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

          {/* Connect */}
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography sx={headingSx}>Connect</Typography>

            <Stack
              spacing="6px"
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
                    height: { xs: "34px", md: "38px" },
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    px: "4px",
                    boxSizing: "border-box",

                    color: "#F5EDEF",
                    textDecoration: "none",
                    transition: "color 0.2s ease",

                    mt: "6px !important",
                    "&:hover": {
                      color: "#E8C96E",
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: item.color,
                      "& svg": {
                        fontSize: { xs: "16px", md: "17px" },
                      },
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Typography
                    sx={{
                      fontFamily: "Delight, sans-serif",
                      fontWeight: 300,
                      fontSize: FONT_BODY,
                      fontStyle: "normal",
                      lineHeight: 1,
                      letterSpacing: 0,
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

          {/* Help Card */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Box
              sx={{
                width: "100%",
                minHeight: { xs: "auto", md: "205px" },
                backgroundColor: "#F8E8D8",
                borderRadius: { xs: "16px", md: "20px" },
                overflow: "hidden",
                color: "#FFFFFF",
                boxSizing: "border-box",
                padding: "0 !important",
              }}
            >
              {/* Help Content */}
              <Box
                sx={{
                  padding: {
                    xs: "18px !important",
                    md: "20px 24px 22px !important",
                  },
                  boxSizing: "border-box",
                }}
              >
                <Typography
                  sx={{
                    ...headingSx,
                    color: "#000000",
                    mb: "8px",
                    fontSize: { xs: "20px", md: "22px" }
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
                    lineHeight: "130% !important",
                    letterSpacing: "0% !important",
                    color: "#000000 !important",
                    maxWidth: "260px !important",
                    mb: "12px !important",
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
                    width: { xs: "150px !important", md: "162px !important" },
                    height: { xs: "36px !important", md: "38px !important" },
                    mt: "8px !important",
                    borderRadius: "44px !important",
                    border: "0.5px solid rgba(255,255,255,0.55) !important",
                    backgroundColor: "#4F1524 !important",

                    color: "#FFFFFF !important",
                    fontFamily: "'Cormorant Garamond', serif !important",
                    fontWeight: "400 !important",
                    fontSize: "15.5px !important",
                    fontStyle: "normal !important",
                    lineHeight: "100% !important",
                    letterSpacing: "0% !important",
                    textTransform: "none !important",
                    justifyContent: "space-between !important",
                    px: "16px !important",
                    transition: "all 0.3s ease-in-out !important",
                    "& .MuiButton-endIcon": {
                      ml: "0 !important",
                    },
                    "& .MuiSvgIcon-root": {
                      fontSize: { xs: "15px", md: "17px" },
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
                  borderColor: "rgba(79,21,36,0.14)",
                }}
              />

              {/* Delivery Cities */}
              <Box
                sx={{
                  padding: {
                    xs: "12px 18px !important",
                    md: "13px 24px !important",
                  },
                  boxSizing: "border-box",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Source Serif 4', serif !important",
                    fontWeight: "300 !important",
                    fontSize: "13px !important",
                    fontStyle: "normal !important",
                    lineHeight: "125% !important",
                    letterSpacing: "0% !important",
                    color: "#000000 !important",
                    position: "relative",
                    pl: "14px !important",
                    "&::before": {
                      content: '"•"',
                      position: "absolute",
                      left: 0,
                      top: 0,
                    },
                  }}
                >
                  Delivery Cities: Bengaluru, Chennai, Hyderabad
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Logo and Policy Links */}
        <Grid
          container
          alignItems="center"
          columnSpacing={4}
          rowSpacing={2}
          sx={{
            width: "100%",
            mt: { xs: "24px", md: "28px !important" },
          }}
        >
          {/* BIXZO Logo */}
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{
              display: "flex",
              alignItems: "center",
              width: {
                xs: "100% !important",
                md: "240px !important",
              },
              maxWidth: {
                xs: "100% !important",
                md: "240px !important",
              },
              height: "64px !important",
              flex: {
                xs: "0 0 100% !important",
                md: "0 0 240px !important",
              },
              boxSizing: "border-box",
              mb: "8px !important"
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
              }}
            >
              <Box
                component="img"
                src="/logo.png"
                alt="BIXZO"
                sx={{
                  width: "100% !important",
                  height: "64px !important",
                  display: "block",
                  objectFit: "contain",
                  objectPosition: "left center",
                }}
              />
            </Box>
          </Grid>

          {/* Policy Links */}
          <Grid
            size={{ xs: 12, md: 8 }}
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
              minWidth: 0,
              mt: { xs: "0px", md: "10px !important" },
            }}
          >
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="flex-start"
              divider={
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{
                    borderColor: "rgba(255,255,255,0.65)",
                    borderRightWidth: "1px",
                    height: "14px",
                    alignSelf: "center",
                    display: { xs: "none", sm: "block" },
                  }}
                />
              }
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "flex-start", sm: "center" },
                flexWrap: { xs: "nowrap", sm: "wrap", md: "nowrap" },
                columnGap: { xs: 0, sm: "16px", md: "12px" },
                rowGap: "12px",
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
                    fontSize: "14.5px !important",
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
          minHeight: "34px",
          display: "flex",
          alignItems: "center",
          boxSizing: "border-box",
          px: {
            xs: "12px !important",
            md: "24px !important",
          },
          borderTop: "0.5px solid #FFFFFF !important",
          py: {
            xs: "10px",
            md: 0,
          },
          mt: "auto !important",
        }}
      >
        <Grid
          container
          alignItems="center"
          justifyContent="space-between"
          columnSpacing={0}
          wrap="nowrap"
          sx={{
            width: "100%",
            maxWidth: "1280px",
            mx: "auto",
            minHeight: "34px",
          }}
        >
          {/* Copyright - Left */}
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
                  sm: "12.5px",
                  md: "13px",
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

          {/* Developer Credit - Right */}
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
            <Typography
              sx={{
                fontFamily: "'Source Serif 4', serif !important",
                fontWeight: 300,
                fontStyle: "normal",
                fontSize: {
                  xs: "11px",
                  sm: "12.5px",
                  md: "13px",
                },
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "#FFFFFF",
                whiteSpace: "nowrap",
                textAlign: "right",
              }}
            >
              Developed By Waytowebs
            </Typography>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}