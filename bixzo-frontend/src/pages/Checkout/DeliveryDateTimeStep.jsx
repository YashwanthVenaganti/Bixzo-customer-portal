"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Box, Typography, Button, Divider } from "@mui/material";
import { PRIMARY, BG } from "./checkoutStyles";
import { InfoIcon } from "./CheckoutIcons";
import {
  StepButtons,
  formatLocalDate,
  getMinimumDeliveryDate,
} from "./CheckoutShared";

const DAY_NAMES = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const TOTAL_UPCOMING_DAYS = 30;

function buildUpcomingDates(daysCount = TOTAL_UPCOMING_DAYS) {
  const minDateStr = getMinimumDeliveryDate();
  const [year, month, day] = minDateStr.split("-").map(Number);
  const start = new Date(year, month - 1, day);

  return Array.from({ length: daysCount }, (_, index) => {
    const current = new Date(start);
    current.setDate(start.getDate() + index);

    return {
      day: DAY_NAMES[current.getDay()],
      date: String(current.getDate()).padStart(2, "0"),
      year: String(current.getFullYear()),
      value: formatLocalDate(current),
    };
  });
}

export default function DeliveryDateTimeStep({ data = {}, onChange = () => {}, onNext, onBack }) {
  const dates = useMemo(() => buildUpcomingDates(TOTAL_UPCOMING_DAYS), []);
  const minDateValue = dates[0]?.value || "";
  const [localSelectedDate, setLocalSelectedDate] = useState(minDateValue);

  const hasValidPropDate =
    typeof data?.date === "string" && data.date >= minDateValue;
  const selectedDate = hasValidPropDate
    ? data.date
    : data?.date
      ? minDateValue
      : localSelectedDate;

  useEffect(() => {
    if (data?.date && minDateValue && data.date < minDateValue) {
      onChange("date", minDateValue);
    }
  }, [data?.date, minDateValue, onChange]);

  const selectedDateItem = dates.find((item) => item.value === selectedDate);
  const displayYear =
    selectedDateItem?.year ||
    dates[0]?.year ||
    String(new Date().getFullYear());

  const slots = [
    "10:00 AM - 11:00AM",
    "11:00AM - 12:00AM",
    "12:00AM - 1:00PM",
    "1:00PM - 2:00PM",
    "2:00PM - 3:00PM",
    "3:00PM - 4:00PM",
    "4:00PM - 5:00PM",
    "5:00PM - 6:00PM",
    "6:00PM - 7:00PM",
    "7:00PM - 8:00PM",
  ];

  return (
    <Box
      sx={{
        px: { xs: "12px !important", md: "15px !important" },
        py: { xs: "15px !important", md: "20px !important" },
        backgroundColor: BG,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          mb: "14px !important",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Delight",
            fontSize: { xs: "12px", md: "13px" },
            fontWeight: 600,
          }}
        >
          Delivery Date
        </Typography>

        <Typography
          sx={{
            border: "1px solid #E5DDDE",
            borderRadius: "6px",
            px: "9px !important",
            py: "3px !important",
            fontSize: { xs: "10px", md: "11px" },
            fontFamily: "Delight",
          }}
        >
          {displayYear}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridAutoFlow: "column",
          gridAutoColumns: {
            xs: "minmax(60px, 1fr)",
            md: "minmax(72px, 1fr)",
          },
          gap: { xs: "7px", md: "9px" },
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
          pb: "8px !important",
          "&::-webkit-scrollbar": { height: "4px" },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#E0CCD0",
            borderRadius: "4px",
          },
        }}
      >
        {dates.map((item) => {
          const active = selectedDate === item.value;

          return (
            <Box
              key={item.value}
              onClick={() => {
                setLocalSelectedDate(item.value);
                onChange("date", item.value);
              }}
              sx={{
                minWidth: { xs: "60px", md: "72px" },
                height: { xs: "66px", md: "78px" },
                border: "1px solid #E3DADB",
                borderRadius: "9px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                backgroundColor: active ? PRIMARY : "#FFFFFF",
                color: active ? "#FFFFFF" : "#171313",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Delight",
                  fontSize: { xs: "9px", md: "10px" },
                }}
              >
                {item.day}
              </Typography>

              <Typography
                sx={{
                  fontFamily: "Alga",
                  fontSize: { xs: "18px", md: "23px" },
                  mt: { xs: "3px", md: "5px" },
                }}
              >
                {item.date}
              </Typography>
            </Box>
          );
        })}
      </Box>

      <Divider sx={{ my: { xs: "18px !important", md: "25px !important" }, borderColor: "#EDE8E8" }} />

      <Typography
        sx={{
          fontFamily: "Delight",
          fontSize: { xs: "12px", md: "13px" },
          fontWeight: 600,
          mb: "10px !important",
        }}
      >
        Available Time Slot
      </Typography>

      <Box
        sx={{
          display: { xs: "grid", sm: "flex" },
          gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", sm: "unset" },
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        {slots.map((slot, index) => {
          const disabled = index === 1 || index === 4;
          const active =
            data?.timeSlot === slot || (!data?.timeSlot && index === 2);

          return (
            <Button
              key={slot}
              disabled={disabled}
              onClick={() => onChange("timeSlot", slot)}
              sx={{
                minWidth: { xs: "auto", sm: "117px" },
                width: { xs: "100%", sm: "auto" },
                height: "32px",
                px: { xs: "6px !important", md: "10px !important" },
                border: `1px solid ${active ? PRIMARY : "#E3DADB"}`,
                borderRadius: "7px",
                backgroundColor: active ? PRIMARY : "#FFFFFF",
                color: active ? "#FFFFFF" : "#171313",
                fontFamily: "Delight",
                fontSize: { xs: "9.5px", md: "10px" },
                fontWeight: 400,
                textTransform: "none",
                "&:hover": {
                  backgroundColor: active ? PRIMARY : "#FFF8F8",
                },
                "&.Mui-disabled": {
                  color: "#BDB6B6",
                  borderColor: "#EEE9E9",
                },
              }}
            >
              {slot}
            </Button>
          );
        })}
      </Box>

      <StepButtons onNext={onNext} onBack={onBack} />

      <Box
        sx={{
          mt: { xs: "20px !important", md: "30px !important" },
          p: "12px !important",
          borderRadius: "9px",
          backgroundColor: "#FFFFFF",
          border: "1px solid #F4EEEE",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            mb: { xs: "10px !important", md: "12px !important" },
          }}
        >
          <InfoIcon />
          <Typography
            sx={{
              fontFamily: "Delight",
              fontSize: { xs: "10px", md: "11px" },
              fontWeight: 600,
            }}
          >
            Note
          </Typography>
        </Box>

        <Box
          component="ul"
          sx={{
            m: "0px !important",
            pl: "15px !important",
            fontFamily: "Delight, sans-serif",
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: { xs: "12px", sm: "14px", md: "16px" },
            lineHeight: { xs: "140%", md: "100%" },
            letterSpacing: "0%",
            background:
              "linear-gradient(90deg, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%)",
            color: "#222222",
            "& li": {
              mb: "8px !important",
            },
            "& li:last-child": {
              mb: "0px !important",
            },
          }}
        >
          <li>
            Orders must be placed at least 10 hours before the preferred
            delivery time.
          </li>
          <li>
            Available dates and time slots depend on the selected city and
            order availability.
          </li>
          <li>Delivery slots are subject to availability and confirmation.</li>
        </Box>
      </Box>
    </Box>
  );
}