"use client";

import React from "react";
import { Box, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const BURGUNDY = "#521021";

export default function FaqCategoriesNav({
  categories = [],
  selectedCategory = "",
  onSelectCategory,
}) {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "960px",
        mx: "auto !important",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: { xs: "8px", sm: "10px", md: "12px" },
        mb: { xs: "32px !important", sm: "40px !important", md: "48px !important" },
      }}
    >
      {categories.map((cat) => {
        const isActive = selectedCategory === cat.id;

        return (
          <Button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            disableElevation
            endIcon={
              isActive ? (
                <CloseIcon
                  sx={{
                    fontSize: "14px !important",
                    ml: "2px",
                  }}
                />
              ) : null
            }
            sx={{
              height: { xs: "36px", sm: "40px" },
              px: { xs: "16px !important", sm: "20px !important" },
              borderRadius: "44px",
              backgroundColor: isActive
                ? `${BURGUNDY} !important`
                : "#FFFFFF !important",
              color: isActive
                ? "#FFFFFF !important"
                : "#292323 !important",
              border: isActive
                ? `1px solid ${BURGUNDY}`
                : "1px solid rgba(82, 16, 33, 0.08)",
              fontFamily: "'Source Serif 4', serif !important",
              fontSize: { xs: "12.5px", sm: "13.5px", md: "14px" },
              fontWeight: 400,
              lineHeight: "100%",
              textTransform: "none",
              whiteSpace: "nowrap",
              boxShadow: isActive
                ? "0px 6px 16px rgba(82, 16, 33, 0.16)"
                : "0px 2px 10px rgba(82, 16, 33, 0.03)",
              transition: "all 0.25s ease",
              "&:hover": {
                backgroundColor: isActive
                  ? "#3D0A18 !important"
                  : "#FAF1EB !important",
                borderColor: BURGUNDY,
              },
            }}
          >
            {cat.name}
          </Button>
        );
      })}
    </Box>
  );
}