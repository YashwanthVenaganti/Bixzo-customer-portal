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
const MIN_LEAD_HOURS = 10;

const TIME_SLOTS = [
  { label: "10:00 AM - 11:00AM", startHour: 10, endHour: 11 },
  { label: "11:00AM - 12:00PM", startHour: 11, endHour: 12 },
  { label: "12:00PM - 1:00PM", startHour: 12, endHour: 13 },
  { label: "1:00PM - 2:00PM", startHour: 13, endHour: 14 },
  { label: "2:00PM - 3:00PM", startHour: 14, endHour: 15 },
  { label: "3:00PM - 4:00PM", startHour: 15, endHour: 16 },
  { label: "4:00PM - 5:00PM", startHour: 16, endHour: 17 },
  { label: "5:00PM - 6:00PM", startHour: 17, endHour: 18 },
  { label: "6:00PM - 7:00PM", startHour: 18, endHour: 19 },
  { label: "7:00PM - 8:00PM", startHour: 19, endHour: 20 },
];

function getSlotStartTimestamp(dateStr, startHour) {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day, startHour, 0, 0, 0).getTime();
}

function getAvailableSlotsForDate(dateStr, minAllowedTimestamp) {
  if (!dateStr) return [];
  return TIME_SLOTS.filter(
    (slot) => getSlotStartTimestamp(dateStr, slot.startHour) >= minAllowedTimestamp
  );
}

function buildUpcomingDates(daysCount = TOTAL_UPCOMING_DAYS, minAllowedTimestamp) {
  const sharedMinDateStr = getMinimumDeliveryDate();
  const earliestAllowedDateStr = formatLocalDate(new Date(minAllowedTimestamp));
  const startDateStr =
    sharedMinDateStr && sharedMinDateStr > earliestAllowedDateStr
      ? sharedMinDateStr
      : earliestAllowedDateStr;

  const [year, month, day] = startDateStr.split("-").map(Number);
  const start = new Date(year, month - 1, day);

  // If the first day has zero slots >= now + 10 hours (e.g., ordered after 9:00 AM for today),
  // advance the starting date to the next day so the user never lands on an empty date.
  if (getAvailableSlotsForDate(formatLocalDate(start), minAllowedTimestamp).length === 0) {
    start.setDate(start.getDate() + 1);
  }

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

export default function DeliveryDateTimeStep({
  data = {},
  onChange = () => {},
  onNext,
  onBack,
}) {
  const minAllowedTimestamp = Date.now() + MIN_LEAD_HOURS * 60 * 60 * 1000;

  const dates = useMemo(
    () => buildUpcomingDates(TOTAL_UPCOMING_DAYS, minAllowedTimestamp),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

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

  const selectedDateItem = dates.find(
    (item) => item.value === selectedDate
  );

  const displayYear =
    selectedDateItem?.year ||
    dates[0]?.year ||
    String(new Date().getFullYear());

  // Only show slots whose start time is at least 10 hours from the current time
  // (works seamlessly across both same-day and next-day early morning slots).
  const visibleSlots = getAvailableSlotsForDate(
    selectedDate,
    minAllowedTimestamp
  );

  // Clear the selected slot if it falls within the 10-hour lead window.
  useEffect(() => {
    if (
      data?.timeSlot &&
      !visibleSlots.some((slot) => slot.label === data.timeSlot)
    ) {
      onChange("timeSlot", visibleSlots[0]?.label || "");
    }
  }, [data?.timeSlot, selectedDate, visibleSlots, onChange]);

  const defaultSelectedSlot = visibleSlots[0]?.label || "";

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
            fontFamily: "'Source Serif 4', Georgia, 'Times New Roman', serif !important",
            fontSize: "20px",
            fontWeight: 500,
            fontStyle: "normal",
            lineHeight: 1.2,
            letterSpacing: "0%",
            color: "#171313 !important",
            WebkitTextFillColor: "#171313",
            opacity: "1 !important",
            visibility: "visible !important",
          }}
        >
          Delivery Date
        </Typography>

        <Typography
          sx={{
            border: "1px solid #E5DDDE",
            borderRadius: "6px",
            backgroundColor: "#FFFFFF",
            px: "9px !important",
            py: "4px !important",
            fontFamily: "'Source Serif 4', Georgia, 'Times New Roman', serif !important",
            fontSize: "16px",
            fontWeight: 400,
            fontStyle: "normal",
            lineHeight: 1.2,
            letterSpacing: "0%",
            color: "#171313 !important",
            WebkitTextFillColor: "#171313",
            opacity: "1 !important",
            visibility: "visible !important",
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
                backgroundColor: active ? PRIMARY : "#FDF6F0",
                color: active ? "#FFFFFF" : "#171313",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  fontStyle: "normal",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  textAlign: "center",
                }}
              >
                {item.day}
              </Typography>

              <Typography
                sx={{
                  fontFamily: "'Source Serif 4', serif",
                  fontSize: "25px",
                  fontWeight: 300,
                  fontStyle: "normal",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  textAlign: "center",
                  textTransform: "uppercase",
                  mt: { xs: "3px !important", md: "10px !important" },
                }}
              >
                {item.date}
              </Typography>
            </Box>
          );
        })}
      </Box>

      <Divider
        sx={{
          my: { xs: "18px !important", md: "25px !important" },
          borderColor: "#EDE8E8",
        }}
      />

      <Typography
        sx={{
          fontFamily: "'Source Serif 4', Georgia, 'Times New Roman', serif !important",
          fontSize: "20px",
          fontWeight: 500,
          fontStyle: "normal",
          lineHeight: 1.2,
          letterSpacing: "0%",
          color: "#171313 !important",
          WebkitTextFillColor: "#171313",
          opacity: "1 !important",
          visibility: "visible !important",
          mb: "10px !important",
        }}
      >
        Available Time Slot
      </Typography>

      {visibleSlots.length === 0 ? (
        <Typography
          sx={{
            fontFamily: "Delight",
            fontSize: { xs: "11px", md: "12px" },
            color: "#7A6F71",
            py: "8px",
          }}
        >
          No remaining slots available for this date (orders require at least 10
          hours advance notice). Please select a later date.
        </Typography>
      ) : (
        <Box
          sx={{
            display: { xs: "grid", sm: "flex" },
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              sm: "unset",
            },
            flexWrap: "wrap",
            gap: "8px",
          }}
        >
          {visibleSlots.map((slot) => {
            const active = data?.timeSlot
              ? data.timeSlot === slot.label
              : slot.label === defaultSelectedSlot;

            return (
              <Button
                key={slot.label}
                onClick={() => onChange("timeSlot", slot.label)}
                sx={{
                  minWidth: { xs: "auto", sm: "117px" },
                  width: { xs: "100%", sm: "auto" },
                  height: "32px",
                  px: { xs: "6px !important", md: "10px !important" },
                  border: `1px solid ${active ? PRIMARY : "#E3DADB"}`,
                  borderRadius: "7px",
                  backgroundColor: active ? PRIMARY : "#FDF6F0",
                  color: active ? "#FFFFFF" : "#171313",
                  fontFamily: "Delight",
                  fontSize: { xs: "9.5px", md: "10px" },
                  fontWeight: 400,
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: active ? PRIMARY : "#FFF8F8",
                  },
                }}
              >
                {slot.label}
              </Button>
            );
          })}
        </Box>
      )}

      <StepButtons onNext={onNext} onBack={onBack} />

      <Box
        sx={{
          mt: { xs: "20px !important", md: "30px !important" },
          p: "12px !important",
          borderRadius: "9px",
          background:
            "linear-gradient(90deg, #FFFFFF 40%, rgba(255, 255, 255, 0) 60%)",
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
              fontFamily: "'Source Serif 4', Georgia, 'Times New Roman', serif !important",
              fontSize: "16px",
              fontWeight: 600,
              fontStyle: "normal",
              lineHeight: 1.2,
              letterSpacing: "0%",
              color: "#171313 !important",
              WebkitTextFillColor: "#171313",
              opacity: "1 !important",
              visibility: "visible !important",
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
            fontFamily: "'Source Serif 4', serif",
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
          <li>
            Delivery slots are subject to availability and confirmation.
          </li>
        </Box>
      </Box>
    </Box>
  );
}