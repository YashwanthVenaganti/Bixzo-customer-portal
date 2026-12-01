import apiClient from "./axios";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function extractEnquiryErrorMessage(
  error,
  fallback = "Something went wrong. Please try again."
) {
  const data = error?.response?.data;

  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    const messages = data.errors
      .map((item) => (typeof item === "string" ? item : item?.message || item?.msg))
      .filter((msg) => typeof msg === "string" && msg.trim());
    if (messages.length > 0) {
      return messages.join(", ");
    }
  }

  if (typeof data?.message === "string" && data.message.trim()) {
    return data.message;
  }

  if (typeof error?.message === "string" && error.message.trim()) {
    return error.message;
  }

  return fallback;
}

export function buildEnquiryPayload({
  fullName = "",
  email = "",
  phone = "",
  subject = "",
  message = "",
  extraDetails = [],
}) {
  const formattedMessage = [
    ...extraDetails.filter(Boolean),
    String(message || "").trim(),
  ]
    .filter(Boolean)
    .join("\n");

  return {
    name: String(fullName || "").trim(),
    email: String(email || "").trim(),
    phone: String(phone || "").trim() || "",
    subject: String(subject || "").trim() || "",
    message: formattedMessage,
  };
}

export function validateEnquiryPayload(payload) {
  if (!payload.name || !payload.email) {
    return "Please enter your Full Name and Email Address to submit.";
  }

  if (!EMAIL_REGEX.test(payload.email)) {
    return "Please enter a valid Email Address.";
  }

  if (!payload.message || payload.message.length < 5) {
    return "Please enter a message of at least 5 characters.";
  }

  return "";
}

export const communicationService = {
  async submitEnquiry(payload) {
    const response = await apiClient.post("/communication/enquiries", payload);
    const result = response.data;

    if (!result?.success) {
      const validationMessage = result?.errors?.length
        ? result.errors.map((err) => err.message).join(", ")
        : result?.message;
      throw new Error(validationMessage || "Failed to submit enquiry.");
    }

    return result;
  },
};

export default communicationService;
