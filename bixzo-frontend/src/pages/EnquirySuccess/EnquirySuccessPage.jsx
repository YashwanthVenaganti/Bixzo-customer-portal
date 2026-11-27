
"use client";

import React from "react";
import Head from "next/head";
import { Box, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";

const burgundy = "#550011";

export default function EnquirySuccessPage() {
  return (
    <>
      

      <Box
        sx={{
          width: "100%",
          minHeight: "100vh",
          backgroundColor: "#FFF9FA",
          backgroundImage: 'url("/success.svg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: "16px", sm: "24px" },
          
          boxSizing: "border-box",
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: "800px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Success Icon */}
          <Box
            sx={{
              width: "55px",
              height: "55px",
              borderRadius: "50%",
              backgroundColor: burgundy,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: "19px !important",
            }}
          >
            <CheckIcon
              sx={{
                color: "#FFFFFF",
                fontSize: "25px",
                fontWeight: 600,
              }}
            />
          </Box>

          {/* Main Heading */}
          <Typography
            sx={{
              fontFamily: "Alga, serif",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: { xs: "20px", sm: "24px", md: "28px" },
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              textTransform: "uppercase",
              color: "#171313",
            }}
          >
            THANK YOU FOR CONSIDERING BIXZO!
          </Typography>


          <Typography
            sx={{
              fontFamily: "Delight, sans-serif",
              fontSize: { xs: "13px", sm: "14px", md: "16px" },
              fontWeight: 400,
              fontStyle: "normal",
              color: "#888888",
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              mt: "8px !important",
              mb: "30px !important",
              px: "0px !important",
              py: "0px !important",
            }}
          >
            Your enquiry has been received successfully.
          </Typography>


          <Box
            sx={{
              width: { xs: "100%", sm: "525px" },
              height: "225px",
              minHeight: "225px",
              boxSizing: "border-box",
              backgroundColor: "#550011",
              borderRadius: "20px",
              mt: "25px !important",
              px: "30px !important",
              py: "20px !important",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
            }}
          >
            {/* Phone Icon */}
            <Box
              sx={{
                width: "43px",
                height: "43px",
                borderRadius: "12px",
                backgroundColor: "#FFD6D9",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: "40px !important",
               
              }}
            >
              <PhoneOutlinedIcon
                sx={{
                  fontSize: "44px",
                  color: "#550011",
                }}
              />
            </Box>

            {/* Card Heading */}
            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "16px", sm: "18px", md: "20px" },
                fontWeight: 500,
                fontStyle: "normal",
                color: "#FFFFFF",
                lineHeight: "100%",
                letterSpacing: "0%",
                textAlign: "center",
                mb: "15px !important",
              }}
            >
              We'll Take It From Here
            </Typography>


            <Typography
              sx={{
                fontFamily: "Delight, sans-serif",
                fontSize: { xs: "13px", sm: "14px", md: "16px" },
                fontWeight: 400,
                fontStyle: "normal",
                color: "#E8D5D8",
                lineHeight: "100%",
                letterSpacing: "0%",
                textAlign: "center",
                maxWidth: "470px",
                mx: "auto !important",
                px: "0px !important",
                py: "0px !important",
              }}
            >
              Our team will review your requirements and get in touch
              with you to discuss the details.
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
}

EnquirySuccessPage.noHeaderFooter = true;
