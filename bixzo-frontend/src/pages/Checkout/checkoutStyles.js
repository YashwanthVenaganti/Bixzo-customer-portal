export const PRIMARY = "#650014";
export const BG = "#FDF6F0";

export const STEP_DETAILS = {
  1: {
    title: "CUSTOMER DETAILS",
    description:
      "Please provide your contact information so we can process your order and keep you updated.",
  },
  2: {
    title: "DELIVERY DETAILS",
    description:
      "Please provide your contact information so we can process your order and keep you updated.",
  },
  3: {
    title: "DELIVERY DATE & TIME",
    description:
      "Select your preferred delivery date and an available time slot.",
  },
  4: {
    title: "ORDER SUMMARY",
    description:
      "Review your selected items, quantities, and total amount before placing your order.",
  },
  5: {
    title: "PAYMENT",
    description:
      "Choose your preferred payment method to complete your BIXZO order.",
  },
};

export const fieldStyles = {
  "& .MuiOutlinedInput-root": {
    minHeight: "38px",
    borderRadius: "7px",
    backgroundColor: "#FDF6F0",
    fontFamily: "Delight, sans-serif",
    fontSize: { xs: "13px", sm: "12px", md: "11px" },
    color: "#222222",
    boxShadow: "0px 4px 25px 0px #FFE1E1A8",
    transition: "background-color 0.2s ease, border-color 0.2s ease",
    "& fieldset": {
      borderColor: "#E6DEDF",
    },
    "&:hover": {
      backgroundColor: "#FFFFFF",
      "& fieldset": {
        borderColor: PRIMARY,
      },
    },
    "&.Mui-focused": {
      backgroundColor: "#FFFFFF",
      "& fieldset": {
        borderColor: PRIMARY,
        borderWidth: "1px",
      },
    },
  },
  "& .MuiOutlinedInput-input": {
    padding: "10px 12px !important",
    textAlign: "left !important",
    "&::placeholder": {
      color: "#B9B5B5",
      opacity: 1,
      textAlign: "left !important",
    },
    "&:-webkit-autofill": {
      WebkitBoxShadow: "0 0 0 100px #FFFFFF inset",
      WebkitTextFillColor: "#222222",
    },
  },
  "& .MuiFormHelperText-root": {
    marginLeft: "0px !important",
    fontSize: { xs: "11px", md: "10px" },
  },
};

export const labelStyles = {
  display: "block",
  fontFamily: "'Source Serif 4', serif",
  fontSize: "16px",
  fontWeight: 400,
  fontStyle: "normal",
  color: "#000000",
  lineHeight: "100%",
  letterSpacing: "0%",
  mb: "5px !important",
};

export const buttonStyles = {
  height: "37px",
  minWidth: "108px",
  px: "16px !important",
  borderRadius: "25px",
  backgroundColor: PRIMARY,
  color: "#FFFFFF",
  fontFamily: "Delight, sans-serif",
  fontSize: { xs: "13px", sm: "12px", md: "11px" },
  fontWeight: 500,
  textTransform: "none",
  boxShadow: "none",
  "&:hover": {
    backgroundColor: "#850019",
    boxShadow: "none",
  },
};

export const backButtonStyles = {
  height: "37px",
  minWidth: "75px",
  px: "16px !important",
  borderRadius: "25px",
  border: "1px solid #D9D0D1",
  color: "#171313",
  backgroundColor: "#FFFFFF",
  fontFamily: "Delight, sans-serif",
  fontSize: { xs: "13px", sm: "12px", md: "11px" },
  fontWeight: 400,
  textTransform: "none",
  "&:hover": {
    borderColor: PRIMARY,
    backgroundColor: "#FFFFFF",
  },
};

export default function CheckoutStyles() {
  return null;
}
