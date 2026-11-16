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

/*
  Responsive font sizes.
  md (900px+) values are the ORIGINAL sizes, so laptop / PC is unchanged.
  Only xs (mobile) and sm (tablet) are smaller.
*/
const FONT_HEADING = {
  xs: "22px",
  sm: "26px",
  md: "32px",
};

const FONT_BODY = {
  xs: "14px",
  sm: "16px",
  md: "20px",
};

const FONT_MEDIUM = {
  xs: "14px",
  sm: "16px",
  md: "18px",
};

const FONT_BAR = {
  xs: "12px",
  sm: "14px",
  md: "20px",
};
export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        width: "100%",
        color: "#FFFFFF",
        backgroundColor: "#350006",
        backgroundImage: "url('/footer.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        overflow: "hidden",
        // fixed height only on laptop/PC; on mobile the content decides the height
        height: { xs: "auto", md: "525px" },
        pb: { xs: 0, md: 0 },
      }}
    >
      {/* Main Footer Content */}
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          maxWidth: "1440px",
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
          pt: "30px !important",
          mt: "0px !important",
        }}
      >
        <Grid
          container
          columnSpacing={{ xs: 2, sm: 2, md: 3 }}
          rowSpacing={{ xs: 4, sm: 3, md: 0 }}
          alignItems="flex-start"
          sx={{
            mt: "0px !important",
            pt: 0,
          }}
        >
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography
              sx={{
                fontFamily: "Alga, serif",
                fontWeight: 400,
                fontSize: FONT_HEADING,
                fontStyle: "normal",
                lineHeight: 1,
                letterSpacing: 0,
                color: "#E8C96E",
                mb: "14px",
              }}
            >
              Explore
            </Typography>

            <Stack
              spacing="10px"
              sx={{
                marginTop: "20px !important",
              }}
            >
              {[
                { label: "Home", href: "/" },
                { label: "BIXZO Boxes", href: "/boxes" },
                { label: "MIXZO", href: "/mixzo" },
                { label: "Occasions", href: "/occasions" },
                { label: "About Us", href: "/about" },
                { label: "Contact Us", href: "/contact" },
                { label: "FAQs", href: "/faqs" },
              ].map((item) => (
                <Typography
                  key={item.label}
                  component={Link}
                  href={item.href}
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 300,
                    fontSize: FONT_BODY,
                    fontStyle: "normal",
                    lineHeight: 1.7,
                    letterSpacing: 0,
                    color: "#F5EDEF",
                    textDecoration: "none",
                    "&:hover": {
                      color: "#E8C96E",
                    },
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography
              sx={{
                fontFamily: "Alga, serif",
                fontWeight: 400,
                fontSize: FONT_HEADING,
                fontStyle: "normal",
                lineHeight: 1,
                letterSpacing: 0,
                color: "#E8C96E",
                mb: "14px",
              }}
            >
              BIXZO Boxes
            </Typography>

            <Stack
              spacing="10px"
              sx={{
                marginTop: "20px !important",
              }}
            >
              {[
                { label: "Kids", href: "/boxes/kids" },
                { label: "Healthy", href: "/boxes/healthy" },
                { label: "Premium", href: "/boxes/premium" },
                { label: "Normal", href: "/boxes/normal" },
              ].map((item) => (
                <Typography
                  key={item.label}
                  component={Link}
                  href={item.href}
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 300,
                    fontSize: FONT_BODY,
                    fontStyle: "normal",
                    lineHeight: 1.7,
                    letterSpacing: 0,
                    color: "#F5EDEF",
                    textDecoration: "none",
                    "&:hover": {
                      color: "#E8C96E",
                    },
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 2 }}>
            <Typography
              sx={{
                fontFamily: "Alga, serif",
                fontWeight: 400,
                fontSize: FONT_HEADING,
                fontStyle: "normal",
                lineHeight: 1,
                letterSpacing: 0,
                color: "#E8C96E",
                mb: "14px",
              }}
            >
              Businesses
            </Typography>

            <Stack
              spacing="10px"
              sx={{
                marginTop: "20px !important",
              }}
            >
              {[
                {
                  label: "Corporate & Bulk Orders",
                  href: "/businesses/corporate-orders",
                },
                {
                  label: "Corporate Gifting",
                  href: "/businesses/corporate-gifting",
                },
                {
                  label: "Events",
                  href: "/businesses/events",
                },
                {
                  label: "Customization",
                  href: "/businesses/customization",
                },
              ].map((item) => (
                <Typography
                  key={item.label}
                  component={Link}
                  href={item.href}
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 300,
                    fontSize: FONT_BODY,
                    fontStyle: "normal",
                    lineHeight: 1.7,
                    letterSpacing: 0,
                    color: "#F5EDEF",
                    textDecoration: "none",
                    "&:hover": {
                      color: "#E8C96E",
                    },
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography
              sx={{
                fontFamily: "Alga, serif",
                fontWeight: 400,
                fontSize: FONT_HEADING,
                fontStyle: "normal",
                lineHeight: 1,
                letterSpacing: 0,
                color: "#E8C96E",
                mb: "14px",
              }}
            >
              Connect
            </Typography>

            <Stack
              spacing="12px"
              sx={{
                mt: "20px !important",
                width: "100%",
                maxWidth: "155px",
              }}
            >
              {[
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
              ].map((item) => (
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
                    backgroundColor: "#550011",
                    color: "#F5EDEF",
                    textDecoration: "none",
                    transition: "background-color 0.2s ease",
                    "&:hover": {
                      backgroundColor: "#700018",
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
                        fontSize: { xs: "18px", md: "20px" },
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

          <Grid size={{ xs: 12, md: 3 }}>
            <Box
              sx={{
                width: "100%",
                minHeight: { xs: "auto", md: "304px" },
                backgroundColor: "#340009",
                borderRadius: { xs: "20px", md: "28px" },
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
                    xs: "24px !important",
                    md: "24px 31px 32px !important",
                  },
                  boxSizing: "border-box",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Alga, serif",
                    fontWeight: 400,
                    fontSize: FONT_HEADING,
                    fontStyle: "normal",
                    lineHeight: 1,
                    letterSpacing: 0,
                    color: "#FFFFFF",
                    mb: "13px",
                  }}
                >
                  Need Help?
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 300,
                    fontSize: FONT_BODY,
                    fontStyle: "normal",
                    lineHeight: 1.2,
                    letterSpacing: 0,
                    color: "#F5EDEF",
                    maxWidth: "300px",
                    mb: "23px",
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
                    width: { xs: "170px", md: "193px" },
                    height: { xs: "40px", md: "46px" },
                    mt: "20px !important",
                    borderRadius: 0,
                    border: "1px solid rgba(255,255,255,0.55)",
                    color: "#FFFFFF",
                    fontFamily: "Alga, serif",
                    fontWeight: 400,
                    fontSize: FONT_MEDIUM,
                    textTransform: "none",
                    justifyContent: "space-between",
                    px: "20px !important",
                    "& .MuiButton-endIcon": {
                      ml: 0,
                    },
                    "& .MuiSvgIcon-root": {
                      fontSize: { xs: "18px", md: "23px" },
                    },
                    "&:hover": {
                      borderColor: "#E8C96E",
                      backgroundColor: "rgba(255,255,255,0.05)",
                    },
                  }}
                >
                  Get in Touch
                </Button>
              </Box>

              {/* Divider */}
              <Divider
                sx={{
                  borderColor: "rgba(255,255,255,0.35)",
                }}
              />

              {/* Delivery Cities */}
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
                    fontFamily: "Alga, serif",
                    fontWeight: 400,
                    fontSize: FONT_MEDIUM,
                    lineHeight: 1.2,
                    letterSpacing: 0,
                    color: "#F5EDEF",
                    position: "relative",
                    pl: "18px",
                    "&::before": {
                      content: '"•"',
                      position: "absolute",
                      left: 0,
                      top: 0,
                    },
                  }}
                >
                  Delivery Cities: Hyderabad,
                  <br />
                  Bengaluru
                </Typography>
              </Box>
            </Box>
          </Grid>



        </Grid>

        <Grid
          container
          alignItems="center"
          columnSpacing={0}
          rowSpacing={2}
          sx={{
            width: "100%",
            mt: { xs: "32px", md: "30px !important" }
          }}
        >
          {/* BIXZO Logo */}
          <Grid
            size={{ xs: 12, md: 3 }}
            sx={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <Box
              component={Link}
              href="/"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                textDecoration: "none",
              }}
            >
              <Box
                component="img"
                src="/Logo.svg"
                alt="BIXZO"
                sx={{
                  width: { xs: "190px", sm: "210px", md: "235px" },
                  height: "auto",
                  display: "block",
                  objectFit: "contain",
                }}
              />
            </Box>
          </Grid>

          {/* Policy Links */}
          <Grid
            size={{ xs: 12, md: 9 }}
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
              minWidth: 0,
              mt: { xs: "0px", md: "35px !important" }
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
                flexWrap: { xs: "nowrap", sm: "wrap", md: "nowrap" },
                columnGap: { xs: 0, sm: "16px", md: "20px" },
                rowGap: "16px",
                width: "100%",
              }}
            >
              {[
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
              ].map((item) => (
                <Typography
                  key={item.label}
                  component={Link}
                  href={item.href}
                  sx={{
                    fontFamily: "Delight, sans-serif",
                    fontWeight: 300,
                    fontStyle: "normal",
                    fontSize: FONT_BODY,
                    lineHeight: "100%",
                    letterSpacing: "0%",
                    color: "#FFFFFF",
                    whiteSpace: "nowrap",
                    textDecoration: "none",
                    flexShrink: 0,
                    "&:hover": {
                      color: "#E8C96E",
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
          width: "100%",
          backgroundColor: "#41000C",
          minHeight: "40px",
          display: "flex",
          alignItems: "center",
          boxSizing: "border-box",
          px: { xs: "16px !important", md: "20px !important" },
          py: { xs: "12px", md: 0 },
          mt: { xs: "32px !important", md: "50px !important" }
        }}
      >
        <Grid
          container
          alignItems="center"
          justifyContent="space-between"
          columnSpacing={0}
          rowSpacing={1}
          sx={{
            width: "100%",
            minHeight: "40px",
          }}
        >
          {/* Copyright */}
          <Grid
            size={{ xs: 12, sm: 6 }}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: FONT_BAR,
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "#FFFFFF",
                whiteSpace: "nowrap",
              }}
            >
              © 2026 BIXZO. All rights reserved.
            </Typography>
          </Grid>

          {/* Developer Credit */}
          <Grid
            size={{ xs: 12, sm: 6 }}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: { xs: "flex-start", sm: "flex-end" },
            }}
          >
            <Typography
              sx={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: FONT_BAR,
                lineHeight: "100%",
                letterSpacing: "0%",
                color: "#FFFFFF",
                whiteSpace: "nowrap",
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