"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Box,Container} from "@mui/material";
import OrderCompleteView from "./OrderCompleteView";
import CheckoutSlider from "./CheckoutSlider";
import { BG, STEP_DETAILS } from "./checkoutStyles";
import CustomerDetailsStep from "./CustomerDetailsStep";
import DeliveryDetailsStep from "./DeliveryDetailsStep";
import DeliveryDateTimeStep from "./DeliveryDateTimeStep";
import OrderSummaryStep from "./OrderSummaryStep";
import PaymentStep from "./PaymentStep";
import CartStatusSnackbar from "@/components/CartStatusSnackbar";
import { authService, getApiErrorMessage } from "@/api/authService";
import { cartService, normalizeCartResponse } from "@/api/cartService";
import {
  clearCheckoutSession,
  loadCheckoutSession,
  normalizeCheckoutResponse,
  orderService,
  saveCheckoutSession,
} from "@/api/orderService";
import {
  getDefaultDeliveryDate,
  getMinimumDeliveryDate,
} from "./CheckoutShared";
import { useCart } from "@/context/CartContext";

function normalizeIndianPhone(rawPhone) {
  const digits = String(rawPhone || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  if (digits.length === 10) {
    return digits;
  }
  return String(rawPhone || "").trim();
}

function extractApiPayload(responseData) {
  if (!responseData || typeof responseData !== "object") return {};
  return responseData.data && typeof responseData.data === "object"
    ? responseData.data
    : responseData;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { clearCart } = useCart();

  const [activeStep, setActiveStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [downloadingInvoice, setDownloadingInvoice] = useState(false);

  const [customerData, setCustomerData] = useState({
    fullName: "",
    phone: "",
    email: "",
  });

  const [addressData, setAddressData] = useState({
    city: "Hyderabad",
    address: "",
    apartment: "",
    landmark: "",
  });

  const [deliveryData, setDeliveryData] = useState(() => ({
    date: getDefaultDeliveryDate(),
    timeSlot: "12:00AM - 1:00PM",
  }));

  const [items, setItems] = useState([]);
  const [pricing, setPricing] = useState({
    currency: "INR",
    total_items: 0,
    subtotal: 0,
    discount_amount: 0,
    total_after_discount: 0,
    price_after_discount: 0,
    shipping_amount: 0,
    tax_amount: 0,
    total_amount: 0,
  });
  const [coupon, setCoupon] = useState(null);

  const [pendingPayment, setPendingPayment] = useState(null);
  const [completedOrder, setCompletedOrder] = useState(null);
  const [orderComplete, setOrderComplete] = useState(false);
  const [paymentType, setPaymentType] = useState("Via Credit");

  const [popup, setPopup] = useState({
    open: false,
    type: "error",
    message: "",
    requiresLogin: false,
  });

  const showError = useCallback((message, requiresLogin = false) => {
    setPopup({
      open: true,
      type: "error",
      message,
      requiresLogin,
    });
  }, []);

  const handleClosePopup = (_, reason) => {
    if (reason === "clickaway") return;
    setPopup((prev) => ({ ...prev, open: false }));
  };

  const applyCheckoutSummary = useCallback((responseData) => {
    const normalized = normalizeCheckoutResponse(responseData);
    const raw = normalized.raw || {};

    if (normalized.items.length > 0 || normalized.pricing.total_amount > 0) {
      setItems(normalized.items);
      setPricing(normalized.pricing);
      setCoupon(normalized.coupon);
    }

    if (raw.contact_details && typeof raw.contact_details === "object") {
      const c = raw.contact_details;
      setCustomerData((prev) => ({
        fullName: c.name || prev.fullName,
        phone: normalizeIndianPhone(c.mobile_number || c.phone || prev.phone),
        email: c.email || prev.email,
      }));
    }

    if (raw.delivery_address && typeof raw.delivery_address === "object") {
      const a = raw.delivery_address;
      setAddressData((prev) => ({
        city: a.delivery_city || a.city || prev.city,
        address: a.delivery_address || a.address_line1 || prev.address,
        apartment: a.apartment || a.address_line2 || prev.apartment,
        landmark: a.landmark || prev.landmark,
      }));
    }

    if (raw.delivery_schedule && typeof raw.delivery_schedule === "object") {
      const s = raw.delivery_schedule;
      const minDate = getMinimumDeliveryDate();
      const savedDate =
        typeof s.delivery_date === "string" &&
          /^\d{4}-\d{2}-\d{2}$/.test(s.delivery_date.trim()) &&
          s.delivery_date.trim() >= minDate
          ? s.delivery_date.trim()
          : null;
      setDeliveryData((prev) => ({
        date: savedDate || prev.date,
        timeSlot: s.time_slot || prev.timeSlot,
      }));
    }

    return normalized;
  }, []);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    const hydrateCustomerFromUser = (user) => {
      if (!user || typeof user !== "object") return;
      const resolvedName =
        user.name ||
        user.full_name ||
        [user.first_name, user.last_name].filter(Boolean).join(" ").trim();
      const resolvedPhone = normalizeIndianPhone(
        user.mobile_number || user.phone || ""
      );
      const resolvedEmail = user.email || "";

      setCustomerData((prev) => ({
        fullName: prev.fullName || resolvedName || "",
        phone: prev.phone || resolvedPhone || "",
        email: prev.email || resolvedEmail || "",
      }));
    };

    async function initCheckout() {
      const storedUser = authService.getCurrentUser();
      if (storedUser) {
        hydrateCustomerFromUser(storedUser);
      }

      const session = loadCheckoutSession();
      let hasSessionItems = false;
      if (session?.checkoutResponse) {
        const normalizedSession = normalizeCheckoutResponse(
          session.checkoutResponse
        );
        if (normalizedSession.items.length > 0) {
          hasSessionItems = true;
          setItems(normalizedSession.items);
          setPricing(normalizedSession.pricing);
          setCoupon(normalizedSession.coupon);
        }
      }

      if (!authService.isAuthenticated()) {
        showError("Please login to continue with checkout.", true);
        return;
      }

      if (!storedUser) {
        try {
          const meRes = await authService.getMe();
          const mePayload = extractApiPayload(meRes);
          if (active) {
            hydrateCustomerFromUser(mePayload.user || mePayload);
          }
        } catch {
        }
      }

      try {
        const summaryRes = await orderService.getCheckoutSummary({
          signal: controller.signal,
        });
        if (!active) return;
        const normalized = applyCheckoutSummary(summaryRes);
        if (normalized.items.length > 0) {
          hasSessionItems = true;
        }
      } catch (err) {
        if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") {
          return;
        }
        if (err?.response?.status === 401) {
          if (active) {
            showError("Session expired. Please login to continue.", true);
          }
          return;
        }
      }

      if (!hasSessionItems && active) {
        try {
          const cartRes = await cartService.getCart({
            signal: controller.signal,
          });
          if (!active) return;
          const normalizedCart = normalizeCartResponse(cartRes);
          if (normalizedCart.items.length > 0) {
            setItems(normalizedCart.items);
            setCoupon(normalizedCart.coupon);
            setPricing((prev) => ({
              ...prev,
              total_items: normalizedCart.total_items,
              subtotal: normalizedCart.subtotal,
              discount_amount: normalizedCart.discount_amount,
              total_after_discount: normalizedCart.total_after_discount,
              price_after_discount: normalizedCart.total_after_discount,
              total_amount: normalizedCart.total_after_discount,
            }));
          }
        } catch (cartErr) {
          if (
            cartErr?.name !== "CanceledError" &&
            cartErr?.code !== "ERR_CANCELED" &&
            cartErr?.response?.status === 401 &&
            active
          ) {
            showError("Session expired. Please login to continue.", true);
          }
        }
      }
    }

    initCheckout();

    return () => {
      active = false;
      controller.abort();
    };
  }, [applyCheckoutSummary, showError]);

  const subtotal = pricing.subtotal || 0;
  const shipping = pricing.shipping_amount || 0;
  const discount = pricing.discount_amount || 0;
  const tax = pricing.tax_amount || 0;
  const total = pricing.total_amount || 0;

  const current = STEP_DETAILS[activeStep];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const next = () => {
    setActiveStep((step) => Math.min(step + 1, 5));
    scrollToTop();
  };

  const back = () => {
    setActiveStep((step) => Math.max(step - 1, 1));
    scrollToTop();
  };

  const updateCustomer = (field, value) => {
    setCustomerData((prev) => ({ ...prev, [field]: value }));
  };

  const updateAddress = (field, value) => {
    setAddressData((prev) => ({ ...prev, [field]: value }));
  };

  const updateDelivery = useCallback((field, value) => {
    setDeliveryData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const handleContactNext = async () => {
    if (submitting) return;
    if (!authService.isAuthenticated()) {
      showError("Please login to save your contact details.", true);
      return;
    }

    try {
      setSubmitting(true);
      await orderService.saveCheckoutContact({
        name: customerData.fullName.trim(),
        mobile_number: normalizeIndianPhone(customerData.phone),
        email: customerData.email.trim(),
      });
      next();
    } catch (err) {
      showError(
        getApiErrorMessage(err, "Unable to save contact details."),
        err?.response?.status === 401
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddressNext = async () => {
    if (submitting) return;
    if (!authService.isAuthenticated()) {
      showError("Please login to save your delivery address.", true);
      return;
    }

    const payload = {
      delivery_city: addressData.city.trim(),
      delivery_address: addressData.address.trim(),
    };
    if (addressData.apartment?.trim()) {
      payload.apartment = addressData.apartment.trim();
    }
    if (addressData.landmark?.trim()) {
      payload.landmark = addressData.landmark.trim();
    }

    try {
      setSubmitting(true);
      await orderService.saveCheckoutAddress(payload);
      next();
    } catch (err) {
      showError(
        getApiErrorMessage(err, "Unable to save delivery address."),
        err?.response?.status === 401
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleScheduleNext = async () => {
    if (submitting) return;
    if (!authService.isAuthenticated()) {
      showError("Please login to save delivery schedule.", true);
      return;
    }

    const payload = {
      delivery_date: deliveryData.date,
      time_slot: deliveryData.timeSlot,
    };

    const couponCode =
      typeof coupon === "string" ? coupon.trim() : coupon?.code?.trim();
    if (couponCode) {
      payload.coupon_code = couponCode;
    }

    try {
      setSubmitting(true);
      const res = await orderService.saveCheckoutSchedule(payload);
      applyCheckoutSummary(res);
      const session = loadCheckoutSession();
      saveCheckoutSession(res, session?.cartItemIds || []);
      next();
    } catch (err) {
      showError(
        getApiErrorMessage(err, "Unable to save delivery date and time slot."),
        err?.response?.status === 401
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handlePaymentComplete = async (paymentData) => {
    if (submitting) return;
    if (!authService.isAuthenticated()) {
      showError("Please login to complete payment.", true);
      return;
    }

    try {
      setSubmitting(true);

      let orderId = pendingPayment?.orderId || null;
      let transactionId = pendingPayment?.transactionId || null;
      let latestPayload = null;

      if (!transactionId) {
        const payRes = await orderService.checkoutPay({
          payment_method: "ONLINE",
        });
        latestPayload = extractApiPayload(payRes);
        orderId =
          latestPayload?.order?.id ||
          latestPayload?.order_details?.order_id ||
          orderId;
        transactionId =
          latestPayload?.payment_session?.transaction_id || null;

        const initialPaymentStatus =
          latestPayload?.order_details?.payment_status ||
          latestPayload?.order?.payment_status;

        if (transactionId && initialPaymentStatus !== "PAID") {
          setPendingPayment({ orderId, transactionId });
        }
      }

      const currentPaymentStatus =
        latestPayload?.order_details?.payment_status ||
        latestPayload?.order?.payment_status;

      if (transactionId && currentPaymentStatus !== "PAID") {
        const simRes = await orderService.simulateDummyPayment(
          transactionId,
          "SUCCESS"
        );
        latestPayload = extractApiPayload(simRes);
        orderId =
          latestPayload?.order?.id ||
          latestPayload?.order_details?.order_id ||
          orderId;
      }

      let finalPayload = latestPayload || {};
      if (orderId) {
        try {
          const orderRes = await orderService.getOrderById(orderId);
          finalPayload = extractApiPayload(orderRes);
        } catch (fetchErr) {
          console.warn("Unable to fetch order details after payment:", fetchErr);
        }
      }

      const orderRecord = finalPayload.order || {};
      const orderDetails = finalPayload.order_details || {};
      const orderSummary = finalPayload.order_summary || {};
      const invoice = finalPayload.invoice || {};
      const resolvedOrderId =
        orderDetails.order_id || orderRecord.id || orderId;
      const resolvedOrderNumber =
        orderDetails.order_number || orderRecord.order_number || "";

      if (orderDetails.delivery_address) {
        setAddressData((prev) => ({
          city:
            orderDetails.delivery_address.delivery_city ||
            orderDetails.delivery_address.city ||
            prev.city,
          address:
            orderDetails.delivery_address.delivery_address ||
            orderDetails.delivery_address.address_line1 ||
            prev.address,
          apartment:
            orderDetails.delivery_address.apartment ||
            orderDetails.delivery_address.address_line2 ||
            prev.apartment,
          landmark: orderDetails.delivery_address.landmark || prev.landmark,
        }));
      }

      if (orderDetails.delivery_schedule) {
        setDeliveryData((prev) => ({
          date: orderDetails.delivery_schedule.delivery_date || prev.date,
          timeSlot: orderDetails.delivery_schedule.time_slot || prev.timeSlot,
        }));
      }

      if (orderSummary && typeof orderSummary === "object") {
        const normalizedOrderSummary = normalizeCheckoutResponse({
          ...orderSummary,
          pricing: orderSummary.pricing || orderSummary,
          coupon:
            orderSummary.coupon ||
            (orderSummary.coupon_code
              ? { code: orderSummary.coupon_code }
              : null),
        });
        if (normalizedOrderSummary.items.length > 0) {
          setItems(normalizedOrderSummary.items);
        }
        setPricing(normalizedOrderSummary.pricing);
      }

      setCompletedOrder({
        orderId: resolvedOrderId,
        orderNumber: resolvedOrderNumber,
        placedAt: orderDetails.placed_at || orderRecord.created_at || null,
        invoiceNumber: invoice.invoice_number || "",
        invoiceDownloadUrl: finalPayload.invoice_download_url || "",
      });

      setPaymentType(
        paymentData?.method === "upi" ? "Via UPI" : "Via Credit"
      );
      setPendingPayment(null);
      clearCart();
      clearCheckoutSession();
      setOrderComplete(true);
      scrollToTop();
    } catch (err) {
      showError(
        getApiErrorMessage(err, "Payment failed. Please try again."),
        err?.response?.status === 401
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadInvoice = async () => {
    if (downloadingInvoice) return;
    const orderId = completedOrder?.orderId;
    if (!orderId) {
      showError("Invoice is not available for this order yet.");
      return;
    }

    try {
      setDownloadingInvoice(true);
      const blobData = await orderService.downloadOrderInvoicePdf(orderId);
      const pdfBlob =
        blobData instanceof Blob
          ? blobData
          : new Blob([blobData], { type: "application/pdf" });
      const blobUrl = window.URL.createObjectURL(pdfBlob);
      const link = document.createElement("a");
      const fileLabel =
        completedOrder.invoiceNumber ||
        completedOrder.orderNumber ||
        orderId;
      link.href = blobUrl;
      link.download = `${String(fileLabel).replace(/^#/, "")}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      showError(
        getApiErrorMessage(err, "Unable to download invoice PDF."),
        err?.response?.status === 401
      );
    } finally {
      setDownloadingInvoice(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "";

    const raw = String(date).trim();
    const parsedDate =
      date instanceof Date
        ? date
        : /^\d{4}-\d{2}-\d{2}$/.test(raw)
          ? new Date(`${raw}T00:00:00`)
          : new Date(raw);

    if (Number.isNaN(parsedDate.getTime())) return raw;

    return parsedDate
      .toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
      .replace(/ /g, "-");
  };

  if (orderComplete) {
    return (
      <>
        <OrderCompleteView
          addressData={addressData}
          deliveryData={deliveryData}
          paymentType={paymentType}
          formatDate={formatDate}
          items={items}
          subtotal={subtotal}
          shipping={shipping}
          discount={discount}
          tax={tax}
          total={total}
          orderData={completedOrder}
          onDownloadInvoice={handleDownloadInvoice}
          downloadingInvoice={downloadingInvoice}
          onContinueShopping={() => router.push("/boxes")}
        />
        <CartStatusSnackbar
          popup={popup}
          onClose={handleClosePopup}
          fallbackRedirect="/checkout"
        />
      </>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: BG,
        pb: "35px !important",
        boxSizing: "border-box",
        mt: { xs: "70px !important", md: "100px !important" },
        mb: "20px !important",
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          width: "100%",
          maxWidth: "1200px !important",
          mx: "auto !important",
          boxSizing: "border-box",
          px: {
            xs: "16px !important",
            sm: "24px !important",
            md: "32px !important",
          },
        }}
      >
        {activeStep !== 5 && (
          <Box
            sx={{
              width: "100%",
              "& .mui-r517y7": {
                marginTop: "23px !important",
              },
            }}
          >
            <CheckoutSlider
              activeStep={activeStep}
              title={current.title}
              description={current.description}
            />
          </Box>
        )}

        {activeStep === 1 && (
          <CustomerDetailsStep
            data={customerData}
            onChange={updateCustomer}
            onNext={handleContactNext}
            loading={submitting}
          />
        )}

        {activeStep === 2 && (
          <DeliveryDetailsStep
            data={addressData}
            onChange={updateAddress}
            onNext={handleAddressNext}
            onBack={back}
            loading={submitting}
          />
        )}

        {activeStep === 3 && (
          <DeliveryDateTimeStep
            data={deliveryData}
            onChange={updateDelivery}
            onNext={handleScheduleNext}
            onBack={back}
            loading={submitting}
          />
        )}

        {activeStep === 4 && (
          <OrderSummaryStep
            items={items}
            subtotal={subtotal}
            shipping={shipping}
            discount={discount}
            tax={tax}
            total={total}
            onNext={next}
            onBack={back}
          />
        )}

        {activeStep === 5 && (
          <PaymentStep
            total={total}
            onBack={back}
            onComplete={handlePaymentComplete}
            loading={submitting}
          />
        )}

        <CartStatusSnackbar
          popup={popup}
          onClose={handleClosePopup}
          fallbackRedirect="/checkout"
        />
      </Container>
    </Box>
  );
}

CheckoutPage.noFooter = true;
