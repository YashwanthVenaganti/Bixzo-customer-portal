"use client";

export const PRIMARY = "#650014";
export const DARK_MAROON = "#4F1524";
export const HEADER_MAROON = "#5C1628";
export const HOVER_MAROON = "#850015";
export const BG = "#FDF6F0";
export const SOFT_ROSE = "#FFE1E5";
export const SOFT_CREAM = "#F9EFE4";
export const BORDER_COLOR = "#E7D9DA";
export const INPUT_BORDER = "#DFD0D2";
export const INK = "#171313";
export const MUTED = "#6E6566";
export const GOLD_ACCENT = "#D9A441";

export const CORMORANT = "'Cormorant Garamond', Georgia, serif";
export const SOURCE_SERIF = "'Source Serif 4', Georgia, serif";

export const fieldStyles = {
  "& .MuiOutlinedInput-root": {
    minHeight: "48px",
    borderRadius: "10px",
    backgroundColor: "#FDF6F0",
    fontFamily: SOURCE_SERIF,
    fontSize: "15px",
    color: INK,
    boxShadow: "0px 4px 18px 0px rgba(101, 0, 20, 0.04)",
    transition: "background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
    "& fieldset": {
      borderColor: INPUT_BORDER,
      borderWidth: "1px",
    },
    "&:hover": {
      backgroundColor: "#FFFFFF",
      "& fieldset": {
        borderColor: PRIMARY,
      },
    },
    "&.Mui-focused": {
      backgroundColor: "#FFFFFF",
      boxShadow: "0px 6px 20px rgba(101, 0, 20, 0.08)",
      "& fieldset": {
        borderColor: PRIMARY,
        borderWidth: "1.5px",
      },
    },
  },
  "& .MuiOutlinedInput-input": {
    padding: "12px 16px !important",
    textAlign: "left !important",
    fontFamily: "'Source Serif 4', serif",
    fontSize: "15px",
    color: INK,
    "&::placeholder": {
      color: "#A89E9E",
      opacity: 1,
      textAlign: "left !important",
    },
    "&:-webkit-autofill": {
      WebkitBoxShadow: "0 0 0 100px #FFFFFF inset",
      WebkitTextFillColor: INK,
    },
  },
  "& .MuiFormHelperText-root": {
    marginLeft: "0px !important",
    marginTop: "6px !important",
    fontFamily: "'Source Serif 4', serif",
    fontSize: "12px",
  },
};

export const labelStyles = {
  display: "block",
  fontFamily: "'Cormorant Garamond', serif !important",
  fontSize: "17px",
  fontWeight: 600,
  fontStyle: "normal",
  color: DARK_MAROON,
  lineHeight: "115%",
  letterSpacing: "0.02em",
  mb: "8px !important",
};

export const primaryButtonStyles = {
  height: "44px",
  minWidth: "144px",
  px: "26px !important",
  py: "10px !important",
  borderRadius: "44px",
  backgroundColor: PRIMARY,
  color: "#FFFFFF !important",
  fontFamily: CORMORANT,
  fontSize: "17px",
  fontWeight: 600,
  letterSpacing: "0.03em",
  textTransform: "none",
  boxShadow: "0 6px 16px rgba(101, 0, 20, 0.16)",
  transition: "all 0.22s ease",
  "&:hover": {
    backgroundColor: HOVER_MAROON,
    transform: "translateY(-1px)",
    boxShadow: "0 10px 22px rgba(101, 0, 20, 0.24)",
  },
  "&.Mui-disabled": {
    backgroundColor: "#C9A6AC",
    color: "#FFFFFF !important",
    boxShadow: "none",
  },
};

export const selectDropdownProps = {
  SelectProps: {
    MenuProps: {
      disableScrollLock: true,
      PaperProps: {
        sx: {
          mt: "6px !important",
          borderRadius: "14px",
          backgroundColor: "#FFFFFF !important",
          border: `1.5px solid ${BORDER_COLOR}`,
          boxShadow: "0px 12px 30px rgba(79, 21, 36, 0.14)",
          py: "6px !important",
          "& .MuiList-root": {
            p: "4px 8px !important",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          },
        },
      },
    },
  },
  sx: {
    ...fieldStyles,
    "& .MuiInputLabel-root": {
      fontFamily: SOURCE_SERIF,
      fontSize: "14.5px",
      color: DARK_MAROON,
      "&.Mui-focused": {
        color: `${PRIMARY} !important`,
        fontWeight: 600,
      },
    },
    "& .MuiSelect-icon": {
      color: PRIMARY,
      right: "12px !important",
      transition: "transform 0.2s ease",
    },
    "& .MuiSelect-iconOpen": {
      transform: "rotate(180deg)",
    },
  },
};

export const dropdownMenuItemSx = {
  fontFamily: SOURCE_SERIF,
  fontSize: "14.5px",
  color: INK,
  ml: "20px !important",
  mr: "8px !important",
  px: "14px !important",
  py: "9px !important",
  borderRadius: "9px",
  transition: "background-color 0.2s ease, color 0.2s ease",
  "&&:hover": {
    backgroundColor: `${PRIMARY} !important`,
    color: "#FFFFFF !important",
  },
  "&&.Mui-focusVisible": {
    backgroundColor: `${PRIMARY} !important`,
    color: "#FFFFFF !important",
  },
  "&&.Mui-selected": {
    backgroundColor: `${SOFT_ROSE} !important`,
    color: `${PRIMARY} !important`,
    fontWeight: 600,
  },
  "&&.Mui-selected:hover": {
    backgroundColor: `${PRIMARY} !important`,
    color: "#FFFFFF !important",
  },
};
export const secondaryButtonStyles = {
  height: "44px",
  minWidth: "124px",
  px: "22px !important",
  py: "10px !important",
  borderRadius: "44px",
  border: `1.5px solid ${PRIMARY}`,
  color: `${PRIMARY} !important`,
  backgroundColor: "transparent",
  fontFamily: CORMORANT,
  fontSize: "17px",
  fontWeight: 600,
  letterSpacing: "0.02em",
  textTransform: "none",
  transition: "all 0.22s ease",
  "&:hover": {
    backgroundColor: PRIMARY,
    color: "#FFFFFF !important",
    borderColor: PRIMARY,
    transform: "translateY(-1px)",
  },
};

export const neutralButtonStyles = {
  height: "42px",
  minWidth: "104px",
  px: "20px !important",
  py: "9px !important",
  borderRadius: "44px",
  border: "1.5px solid #D8CCCE",
  color: `${INK} !important`,
  backgroundColor: "#FFFFFF",
  fontFamily: CORMORANT,
  fontSize: "16px",
  fontWeight: 600,
  textTransform: "none",
  transition: "all 0.2s ease",
  "&:hover": {
    borderColor: PRIMARY,
    backgroundColor: SOFT_ROSE,
  },
};

export const cardStyles = {
  backgroundColor: "#FFFFFF",
  border: `1.5px solid ${BORDER_COLOR}`,
  borderRadius: "18px",
  boxShadow: "0px 10px 32px rgba(79, 21, 36, 0.06)",
};

export function extractPayload(responseData) {
  if (!responseData || typeof responseData !== "object") return {};
  return responseData.data && typeof responseData.data === "object"
    ? responseData.data
    : responseData;
}

export function formatCurrency(amount, currency = "INR") {
  const numeric = Number(amount ?? 0);
  const safe = Number.isFinite(numeric) ? numeric : 0;
  if (currency && currency !== "INR") {
    return `${currency} ${safe.toLocaleString("en-IN")}`;
  }
  return `₹${safe.toLocaleString("en-IN", {
    minimumFractionDigits: safe % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDateTime(value) {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateOnly(value) {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getOrderStatusMeta(status) {
  const normalized = String(status || "PENDING").toUpperCase();
  const map = {
    PENDING: {
      label: "Pending",
      bg: "#FFF4E5",
      color: "#9A5B00",
      border: "#F3D19E",
    },
    CONFIRMED: {
      label: "Confirmed",
      bg: "#E8F4FD",
      color: "#0D4E8B",
      border: "#B6D9F7",
    },
    PROCESSING: {
      label: "Processing",
      bg: "#F3EBFF",
      color: "#5B21B6",
      border: "#D8C2FA",
    },
    SHIPPED: {
      label: "Shipped",
      bg: "#E6F6F4",
      color: "#0F6B5E",
      border: "#AEE0D8",
    },
    OUT_FOR_DELIVERY: {
      label: "Out for Delivery",
      bg: "#E6F6F4",
      color: "#0F6B5E",
      border: "#AEE0D8",
    },
    DELIVERED: {
      label: "Delivered",
      bg: "#E7F6EC",
      color: "#166534",
      border: "#B4E2C3",
    },
    NOT_DELIVERED: {
      label: "Not Delivered",
      bg: "#FDECEC",
      color: "#991B1B",
      border: "#F5BDBD",
    },
    CANCELLED: {
      label: "Cancelled",
      bg: "#FDECEC",
      color: "#991B1B",
      border: "#F5BDBD",
    },
    RETURNED: {
      label: "Returned",
      bg: "#F5EFEF",
      color: "#57484A",
      border: "#DDD1D2",
    },
  };
  return (
    map[normalized] || {
      label: normalized.replaceAll("_", " "),
      bg: SOFT_ROSE,
      color: DARK_MAROON,
      border: "#F0C4CB",
    }
  );
}

export function getPaymentStatusMeta(paymentStatus) {
  const normalized = String(paymentStatus || "PENDING").toUpperCase();
  const map = {
    PAID: {
      label: "Paid",
      bg: "#E7F6EC",
      color: "#166534",
      border: "#B4E2C3",
    },
    PENDING: {
      label: "Payment Pending",
      bg: "#FFF4E5",
      color: "#9A5B00",
      border: "#F3D19E",
    },
    FAILED: {
      label: "Payment Failed",
      bg: "#FDECEC",
      color: "#991B1B",
      border: "#F5BDBD",
    },
    REFUNDED: {
      label: "Refunded",
      bg: "#E8F4FD",
      color: "#0D4E8B",
      border: "#B6D9F7",
    },
  };
  return (
    map[normalized] || {
      label: normalized.replaceAll("_", " "),
      bg: SOFT_CREAM,
      color: INK,
      border: BORDER_COLOR,
    }
  );
}

export default function AccountStyles() {
  return null;
}