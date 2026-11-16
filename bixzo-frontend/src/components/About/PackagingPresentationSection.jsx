"use client";

import React, { useRef, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Stack,
  IconButton,
  Chip,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";
import {
  EcoPackagingIcon,
  HygienicSealIcon,
  CustomSleeveIcon,
} from "./AboutIcons";

const packagingFeatures = [
  {
    icon: EcoPackagingIcon,
    title: "Eco-Conscious Rigid Box",
    description:
      "Crafted from premium recyclable high-density board that safeguards treats with zero transit crushing.",
  },
  {
    icon: HygienicSealIcon,
    title: "Spill-Proof Bento Trays",
    description:
      "Individually sealed food-grade compartments that keep sweet and savory flavors fresh and separate.",
  },
  {
    icon: CustomSleeveIcon,
    title: "Gold-Foiled Sleeves & Ribbons",
    description:
      "Finished with bespoke outer sleeves, personalized greeting cards, and optional corporate foil-stamping.",
  },
];

export default function PackagingPresentationSection() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <Box
      component="section"
      sx={{
        py: { xs: "32px !important", sm: "48px !important", md: "64px !important" },
        px: { xs: "16px !important", sm: "24px !important", md: "36px !important", lg: "48px !important" },
        m: "0px !important",
        width: "100% !important",
        backgroundColor: "#FAFAF8",
        borderTop: "1px solid #F0D5D8",
        borderBottom: "1px solid #F0D5D8",
        boxSizing: "border-box !important",
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          px: { xs: "0px !important", sm: "16px !important", md: "24px !important" },
          m: "0 auto !important",
          width: "100% !important",
          boxSizing: "border-box !important",
        }}
      >
        <Grid
          container
          spacing={{ xs: 3, md: 4 }}
          alignItems="center"
          sx={{ width: "100% !important", m: "0 auto !important", boxSizing: "border-box !important" }}
        >
          {/* Side 1: Video Playing Box Opening */}
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={{ width: "100% !important", boxSizing: "border-box !important" }}>
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: { xs: "280px", sm: "360px", md: "430px" },
                borderRadius: "20px",
                overflow: "hidden",
                border: "2px solid #D1960F",
                boxShadow: "0 16px 40px rgba(53, 0, 6, 0.16)",
                backgroundColor: "#2A0005",
              }}
            >
              {/* HTML5 Video Player */}
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                poster="/boxhero.jpg"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              >
                <source
                  src="https://assets.mixkit.co/videos/preview/mixkit-opening-a-gift-box-with-a-red-ribbon-42084-large.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>

              {/* Video Overlay Top Badge */}
              <Box
                sx={{
                  position: "absolute",
                  top: "14px !important",
                  left: "14px !important",
                  zIndex: 2,
                }}
              >
                <Chip
                  label="✨ The Unboxing Experience"
                  size="small"
                  sx={{
                    backgroundColor: "rgba(53, 0, 6, 0.85)",
                    backdropFilter: "blur(6px)",
                    color: "#FCD878",
                    fontFamily: "Delight, sans-serif",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    border: "1px solid rgba(209, 150, 15, 0.4)",
                  }}
                />
              </Box>

              {/* Video Controls (Play/Pause & Mute) */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: "14px !important",
                  right: "14px !important",
                  zIndex: 2,
                  display: "flex",
                  gap: "8px !important",
                }}
              >
                <IconButton
                  onClick={togglePlay}
                  size="small"
                  aria-label={isPlaying ? "Pause Video" : "Play Video"}
                  sx={{
                    backgroundColor: "rgba(0, 0, 0, 0.65)",
                    backdropFilter: "blur(4px)",
                    color: "#FFFFFF",
                    "&:hover": {
                      backgroundColor: "rgba(85, 0, 17, 0.9)",
                    },
                  }}
                >
                  {isPlaying ? (
                    <PauseIcon fontSize="small" />
                  ) : (
                    <PlayArrowIcon fontSize="small" />
                  )}
                </IconButton>

                <IconButton
                  onClick={toggleMute}
                  size="small"
                  aria-label={isMuted ? "Unmute Video" : "Mute Video"}
                  sx={{
                    backgroundColor: "rgba(0, 0, 0, 0.65)",
                    backdropFilter: "blur(4px)",
                    color: "#FFFFFF",
                    "&:hover": {
                      backgroundColor: "rgba(85, 0, 17, 0.9)",
                    },
                  }}
                >
                  {isMuted ? (
                    <VolumeOffIcon fontSize="small" />
                  ) : (
                    <VolumeUpIcon fontSize="small" />
                  )}
                </IconButton>
              </Box>
            </Box>
          </Grid>

          {/* Side 2: Packaging & Presentation Copy */}
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} sx={{ width: "100% !important", boxSizing: "border-box !important" }}>
            <Box sx={{ pl: { md: "16px !important" } }}>
              {/* Eyebrow Label */}
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#7A1626",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  mb: "8px !important",
                }}
              >
                Packaging &amp; Presentation
              </Typography>

              {/* Tagline Header (Exact user value) */}
              <Typography
                variant="h2"
                sx={{
                  fontFamily: "Alga, serif",
                  fontSize: { xs: "28px", sm: "36px", md: "42px" },
                  fontWeight: 400,
                  color: "#350006",
                  lineHeight: 1.2,
                  mb: "14px !important",
                }}
              >
                Beautifully Boxed. Ready to Delight.
              </Typography>

              {/* Description */}
              <Typography
                sx={{
                  fontFamily: "Delight, sans-serif",
                  fontSize: { xs: "14px", sm: "15.5px" },
                  color: "#666",
                  lineHeight: 1.65,
                  mb: "24px !important",
                }}
              >
                At BIXZO, we believe opening a snack box should feel like unwrapping
                a gift. Every layer is intentionally styled to deliver crispness,
                aesthetic elegance, and unforgettable hospitality from the very
                first touch.
              </Typography>

              {/* Feature Highlights */}
              <Stack spacing={2} sx={{ gap: "16px !important" }}>
                {packagingFeatures.map((feat, index) => {
                  const Icon = feat.icon;
                  return (
                    <Stack
                      key={index}
                      direction="row"
                      spacing={2}
                      alignItems="flex-start"
                      sx={{ gap: "14px !important" }}
                    >
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          minWidth: 44,
                          borderRadius: "10px",
                          backgroundColor: "#F5ECEE",
                          color: "#550011",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mt: "2px !important",
                        }}
                      >
                        <Icon sx={{ fontSize: 22 }} />
                      </Box>
                      <Box>
                        <Typography
                          sx={{
                            fontFamily: "Alga, serif",
                            fontSize: "17px",
                            fontWeight: 400,
                            color: "#350006",
                            mb: "3px !important",
                            lineHeight: 1.3,
                          }}
                        >
                          {feat.title}
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: "Delight, sans-serif",
                            fontSize: "13px",
                            color: "#666",
                            lineHeight: 1.6,
                          }}
                        >
                          {feat.description}
                        </Typography>
                      </Box>
                    </Stack>
                  );
                })}
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
