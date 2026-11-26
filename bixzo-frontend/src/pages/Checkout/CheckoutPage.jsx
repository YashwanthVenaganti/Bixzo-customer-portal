"use client";

import React, { useMemo, useState } from "react";
import { Box } from "@mui/material";
import OrderCompleteView from "./OrderCompleteView";
import CheckoutSlider from "./CheckoutSlider";
import { BG, STEP_DETAILS } from "./checkoutStyles";
import CustomerDetailsStep from "./CustomerDetailsStep";
import DeliveryDetailsStep from "./DeliveryDetailsStep";
import DeliveryDateTimeStep from "./DeliveryDateTimeStep";
import OrderSummaryStep from "./OrderSummaryStep";
import PaymentStep from "./PaymentStep";


export default function CheckoutPage() {
  const [activeStep, setActiveStep] = useState(1);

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

  const [deliveryData, setDeliveryData] = useState({
    date: "2026-11-14",
    timeSlot: "12:00AM - 1:00PM",
  });

  const [orderComplete, setOrderComplete] = useState(false);
  const [paymentType, setPaymentType] = useState("Via Credit");

  const [items] = useState([
    {
      id: 1,
      name: "Item 01",
      price: 2300,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&auto=format&fit=crop&q=85",
    },
    {
      id: 2,
      name: "Item 02",
      price: 2300,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&auto=format&fit=crop&q=85",
    },
    {
      id: 3,
      name: "Item 03",
      price: 2300,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&auto=format&fit=crop&q=85",
    },
    {
      id: 4,
      name: "Item 04",
      price: 2300,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&auto=format&fit=crop&q=85",
    },
    {
      id: 5,
      name: "Item 05",
      price: 2300,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&auto=format&fit=crop&q=85",
    },
    {
      id: 6,
      name: "Item 06",
      price: 2300,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&auto=format&fit=crop&q=85",
    },
  ]);

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      ),
    [items]
  );

  const shipping = subtotal > 3000 ? 130 : 130;
  const discount = 30;
  const total = Math.max(0, subtotal + shipping - discount);

  const current = STEP_DETAILS[activeStep];

  const next = () => {
    setActiveStep((step) => Math.min(step + 1, 5));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const back = () => {
    setActiveStep((step) => Math.max(step - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const updateCustomer = (field, value) => {
    setCustomerData((prev) => ({ ...prev, [field]: value }));
  };

  const updateAddress = (field, value) => {
    setAddressData((prev) => ({ ...prev, [field]: value }));
  };

  const updateDelivery = (field, value) => {
    setDeliveryData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // PAYMENT COMPLETION
  const handlePaymentComplete = (paymentData) => {
    setPaymentType(
      paymentData.method === "upi" ? "Via UPI" : "Via Credit"
    );

    setOrderComplete(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // DATE FORMAT
  const formatDate = (date) => {
    if (!date) return "";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate
      .toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
      .replace(/ /g, "-");
  };

  // ORDER COMPLETE SCREEN
  if (orderComplete) {
    return (
      <OrderCompleteView
        addressData={addressData}
        deliveryData={deliveryData}
        paymentType={paymentType}
        formatDate={formatDate}
        items={items}
        subtotal={subtotal}
        shipping={shipping}
        discount={discount}
        total={total}
      />
    );
  }

  // EXISTING CHECKOUT STEPS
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
      {activeStep !== 5 && (
        <CheckoutSlider
          activeStep={activeStep}
          title={current.title}
          description={current.description}
        />
      )}

      {activeStep === 1 && (
        <CustomerDetailsStep
          data={customerData}
          onChange={updateCustomer}
          onNext={next}
        />
      )}

      {activeStep === 2 && (
        <DeliveryDetailsStep
          data={addressData}
          onChange={updateAddress}
          onNext={next}
          onBack={back}
        />
      )}

      {activeStep === 3 && (
        <DeliveryDateTimeStep
          data={deliveryData}
          onChange={updateDelivery}
          onNext={next}
          onBack={back}
        />
      )}

      {activeStep === 4 && (
        <OrderSummaryStep
          items={items}
          subtotal={subtotal}
          shipping={shipping}
          discount={discount}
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
        />
      )}
    </Box>
  );
}

CheckoutPage.noFooter = true;
