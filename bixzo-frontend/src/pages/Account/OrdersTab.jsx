"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  MenuItem,
  Pagination,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  CancelOutlined,
  Close as CloseIcon,
  DownloadOutlined,
  ReceiptLongOutlined,
  RefreshOutlined,
  ShoppingBagOutlined,
  VisibilityOutlined,
} from "@mui/icons-material";
import { getApiErrorMessage } from "@/api/authService";
import { orderService } from "@/api/orderService";
import {
  BG,
  BORDER_COLOR,
  CORMORANT,
  DARK_MAROON,
  INK,
  MUTED,
  PRIMARY,
  SOFT_CREAM,
  SOFT_ROSE,
  SOURCE_SERIF,
  cardStyles,
  dropdownMenuItemSx,
  extractPayload,
  formatCurrency,
  formatDateOnly,
  formatDateTime,
  getOrderStatusMeta,
  getPaymentStatusMeta,
  neutralButtonStyles,
  primaryButtonStyles,
  secondaryButtonStyles,
  selectDropdownProps,
} from "./accountStyles";

const ORDER_STATUS_OPTIONS = [
  "",
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "NOT_DELIVERED",
  "CANCELLED",
  "RETURNED",
];

const PAYMENT_STATUS_OPTIONS = ["", "PENDING", "PAID", "FAILED", "REFUNDED"];

const CANCELLABLE_STATUSES = new Set(["PENDING", "CONFIRMED"]);

function canCancelOrder(order) {
  return CANCELLABLE_STATUSES.has(String(order?.status || "").toUpperCase());
}

function getOrderNumberDisplay(order) {
  if (!order) return "—";
  if (order.order_number) return `#${order.order_number}`;
  if (order.order_code) return `#${order.order_code}`;
  if (order.id) return `#${String(order.id).slice(0, 8).toUpperCase()}`;
  return "—";
}

function extractOrdersPayload(responseData) {
  const payload = extractPayload(responseData);
  const orders = Array.isArray(payload?.orders)
    ? payload.orders
    : Array.isArray(responseData?.orders)
      ? responseData.orders
      : Array.isArray(payload)
        ? payload
        : [];
  const pagination =
    payload?.pagination ||
    responseData?.pagination || {
      total: orders.length,
      page: 1,
      totalPages: 1,
    };
  return { orders, pagination };
}

function extractSingleOrder(responseData) {
  const payload = extractPayload(responseData);
  return payload?.order && typeof payload.order === "object"
    ? payload.order
    : payload;
}

function StatusChip({ meta }) {
  return (
    <Chip
      label={meta.label}
      size="small"
      sx={{
        height: "28px",
        px: "4px !important",
        backgroundColor: meta.bg,
        color: meta.color,
        border: `1px solid ${meta.border}`,
        fontFamily: SOURCE_SERIF,
        fontSize: "12px",
        fontWeight: 600,
      }}
    />
  );
}

export default function OrdersTab({ showToast, onAuthExpired }) {
  const [recentOrder, setRecentOrder] = useState(null);
  const [loadingRecent, setLoadingRecent] = useState(true);
  const [recentError, setRecentError] = useState("");

  const [showHistory, setShowHistory] = useState(false);
  const [historyOrders, setHistoryOrders] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyPage, setHistoryPage] = useState(1);
  const [historyTotalPages, setHistoryTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("");

  const [cancellingId, setCancellingId] = useState(null);
  const [cancelDialog, setCancelDialog] = useState({
    open: false,
    order: null,
  });

  const [detailsDialog, setDetailsDialog] = useState({
    open: false,
    loading: false,
    order: null,
  });
  const [downloadingInvoice, setDownloadingInvoice] = useState(false);

  const fetchMostRecentOrder = useCallback(async () => {
    try {
      setLoadingRecent(true);
      setRecentError("");
      const res = await orderService.getMyOrders({ page: 1, limit: 1 });
      const { orders } = extractOrdersPayload(res);
      setRecentOrder(orders[0] || null);
    } catch (err) {
      if (err?.response?.status === 401) {
        onAuthExpired?.();
        return;
      }
      setRecentError(
        getApiErrorMessage(err, "Unable to fetch your most recent order.")
      );
    } finally {
      setLoadingRecent(false);
    }
  }, [onAuthExpired]);

  const fetchOrderHistory = useCallback(
    async (page = 1, status = statusFilter, paymentStatus = paymentFilter) => {
      try {
        setHistoryLoading(true);
        const res = await orderService.getMyOrders({
          page,
          limit: 6,
          status: status || undefined,
          payment_status: paymentStatus || undefined,
        });
        const { orders, pagination } = extractOrdersPayload(res);
        setHistoryOrders(orders);
        setHistoryTotalPages(
          Math.max(
            1,
            Number(pagination?.totalPages ?? pagination?.total_pages ?? 1) || 1
          )
        );
      } catch (err) {
        if (err?.response?.status === 401) {
          onAuthExpired?.();
          return;
        }
        showToast?.(
          getApiErrorMessage(err, "Unable to load order history."),
          "error"
        );
      } finally {
        setHistoryLoading(false);
      }
    },
    [onAuthExpired, paymentFilter, showToast, statusFilter]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMostRecentOrder();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchMostRecentOrder]);

  useEffect(() => {
    if (!showHistory) return undefined;
    const timer = setTimeout(() => {
      fetchOrderHistory(historyPage, statusFilter, paymentFilter);
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchOrderHistory, historyPage, paymentFilter, showHistory, statusFilter]);

  const handleOpenDetails = async (order) => {
    if (!order?.id) return;
    setDetailsDialog({ open: true, loading: true, order });
    try {
      const res = await orderService.getOrderById(order.id);
      const full = extractSingleOrder(res);
      setDetailsDialog({
        open: true,
        loading: false,
        order: full && full.id ? full : order,
      });
    } catch (err) {
      if (err?.response?.status === 401) {
        setDetailsDialog({ open: false, loading: false, order: null });
        onAuthExpired?.();
        return;
      }
      setDetailsDialog({ open: true, loading: false, order });
      showToast?.(
        getApiErrorMessage(err, "Could not load full order details."),
        "error"
      );
    }
  };

  const handleCancelOrder = async () => {
    const target = cancelDialog.order;
    if (!target?.id || cancellingId) return;

    try {
      setCancellingId(target.id);
      const res = await orderService.cancelOrder(target.id);
      setCancelDialog({ open: false, order: null });
      showToast?.(
        res?.message || "Order cancelled successfully.",
        "success"
      );
      await fetchMostRecentOrder();
      if (showHistory) {
        await fetchOrderHistory(historyPage, statusFilter, paymentFilter);
      }
      if (detailsDialog.open && detailsDialog.order?.id === target.id) {
        handleOpenDetails(target);
      }
    } catch (err) {
      if (err?.response?.status === 401) {
        setCancelDialog({ open: false, order: null });
        onAuthExpired?.();
        return;
      }
      showToast?.(
        getApiErrorMessage(err, "This order can no longer be cancelled."),
        "error"
      );
    } finally {
      setCancellingId(null);
    }
  };

  const handleDownloadInvoice = async (orderId) => {
    if (!orderId || downloadingInvoice) return;
    try {
      setDownloadingInvoice(true);
      const blob = await orderService.downloadOrderInvoicePdf(orderId);
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `BIXZO-Invoice-${orderId.slice(0, 8)}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      showToast?.(
        getApiErrorMessage(
          err,
          "Invoice download is not available for this order yet."
        ),
        "error"
      );
    } finally {
      setDownloadingInvoice(false);
    }
  };

  const renderOrderMetaRow = (order) => {
    const statusMeta = getOrderStatusMeta(order?.status);
    const paymentMeta = getPaymentStatusMeta(order?.payment_status);
    const deliveryCity =
      order?.delivery_address?.delivery_city ||
      order?.delivery_address?.city ||
      order?.shipping_address?.city ||
      order?.delivery_city ||
      "—";

    return (
      <Box
        sx={{
          p: {
            xs: "18px 16px !important",
            sm: "22px 26px !important",
            md: "26px 30px !important",
          },
          borderRadius: "14px",
          backgroundColor: SOFT_ROSE,
          border: "1.5px solid #EFC2CA",
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            sm: "repeat(3, minmax(0, 1fr))",
            md: "repeat(5, minmax(0, 1fr))",
          },
          gap: { xs: "16px", md: "20px" },
          alignItems: "center",
        }}
      >
        {[
          ["Order ID", getOrderNumberDisplay(order)],
          ["Order Date", formatDateOnly(order?.created_at)],
          ["Delivery City", deliveryCity],
          [
            "Total Amount",
            formatCurrency(
              order?.total_amount ?? order?.pricing?.total_amount ?? 0,
              order?.currency || "INR"
            ),
          ],
        ].map(([label, value]) => (
          <Box key={label}>
            <Typography
              sx={{
                fontFamily: CORMORANT,
                fontSize: "16px",
                fontWeight: 600,
                color: DARK_MAROON,
                lineHeight: 1.15,
                textTransform: "uppercase",
                letterSpacing: "0.03em",
              }}
            >
              {label}
            </Typography>
            <Typography
              sx={{
                fontFamily: SOURCE_SERIF,
                fontSize: "15.5px",
                fontWeight: 600,
                color: DARK_MAROON,
                mt: "6px !important",
                wordBreak: "break-word",
              }}
            >
              {value}
            </Typography>
          </Box>
        ))}

        <Box sx={{ gridColumn: { xs: "1 / -1", sm: "auto" } }}>
          <Typography
            sx={{
              fontFamily: CORMORANT,
              fontSize: "16px",
              fontWeight: 600,
              color: DARK_MAROON,
              lineHeight: 1.15,
              textTransform: "uppercase",
              letterSpacing: "0.03em",
              mb: "8px !important",
            }}
          >
            Status
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
            <StatusChip meta={statusMeta} />
            <StatusChip meta={paymentMeta} />
          </Stack>
        </Box>
      </Box>
    );
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      {/* Most Recent Order Section */}
      <Box
        sx={{
          ...cardStyles,
          p: {
            xs: "24px 20px !important",
            sm: "28px 32px !important",
            md: "34px 38px !important",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            gap: "16px",
            mb: "24px !important",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: CORMORANT,
                fontSize: { xs: "24px", md: "28px" },
                fontWeight: 500,
                color: DARK_MAROON,
                textTransform: "uppercase",
                lineHeight: 1.1,
              }}
            >
              Most Recent Order
            </Typography>
            <Typography
              sx={{
                fontFamily: SOURCE_SERIF,
                fontSize: "14.5px",
                color: MUTED,
                mt: "6px !important",
              }}
            >
              Track your latest BIXZO order or cancel eligible pending and
              confirmed orders.
            </Typography>
          </Box>

          <Button
            onClick={fetchMostRecentOrder}
            disabled={loadingRecent}
            startIcon={
              loadingRecent ? (
                <CircularProgress size={16} sx={{ color: PRIMARY }} />
              ) : (
                <RefreshOutlined />
              )
            }
            sx={secondaryButtonStyles}
          >
            Refresh
          </Button>
        </Box>

        {loadingRecent ? (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              py: "56px !important",
            }}
          >
            <CircularProgress sx={{ color: PRIMARY }} />
          </Box>
        ) : recentError ? (
          <Alert
            severity="error"
            action={
              <Button
                color="inherit"
                size="small"
                onClick={fetchMostRecentOrder}
                sx={{ fontFamily: CORMORANT, fontWeight: 600 }}
              >
                Retry
              </Button>
            }
            sx={{
              borderRadius: "14px",
              p: "16px 20px !important",
              fontFamily: SOURCE_SERIF,
            }}
          >
            {recentError}
          </Alert>
        ) : !recentOrder ? (
          <Box
            sx={{
              backgroundColor: BG,
              border: `1.5px solid ${BORDER_COLOR}`,
              borderRadius: "14px",
              p: { xs: "32px 20px !important", md: "48px 28px !important" },
              textAlign: "center",
            }}
          >
            <ShoppingBagOutlined
              sx={{
                fontSize: 44,
                color: PRIMARY,
                opacity: 0.8,
                mb: "12px !important",
              }}
            />
            <Typography
              sx={{
                fontFamily: CORMORANT,
                fontSize: "26px",
                fontWeight: 500,
                color: INK,
              }}
            >
              No Orders Found
            </Typography>
            <Typography
              sx={{
                fontFamily: SOURCE_SERIF,
                fontSize: "15px",
                color: MUTED,
                maxWidth: "440px",
                mx: "auto !important",
                mt: "8px !important",
                mb: "24px !important",
                lineHeight: 1.55,
              }}
            >
              You haven&apos;t placed an order yet. Explore our artisanal snack
              boxes or craft your own MIXZO combination.
            </Typography>
            <Button component={Link} href="/boxes" sx={primaryButtonStyles}>
              Explore BIXZO Boxes
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            {renderOrderMetaRow(recentOrder)}

            {Array.isArray(recentOrder.items) && recentOrder.items.length > 0 && (
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: "14px",
                }}
              >
                {recentOrder.items.slice(0, 4).map((item, idx) => (
                  <Box
                    key={item.id || idx}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "14px",
                      p: "16px 18px !important",
                      border: `1.5px solid ${BORDER_COLOR}`,
                      borderRadius: "12px",
                      backgroundColor: BG,
                    }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontFamily: CORMORANT,
                          fontSize: "19px",
                          fontWeight: 600,
                          color: INK,
                          lineHeight: 1.2,
                        }}
                      >
                        {item.item_name ||
                          item.name ||
                          item.item_snapshot?.name ||
                          `Item ${idx + 1}`}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: SOURCE_SERIF,
                          fontSize: "13.5px",
                          color: MUTED,
                          mt: "4px !important",
                        }}
                      >
                        Qty: {item.quantity || 1}
                      </Typography>
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: SOURCE_SERIF,
                        fontSize: "15.5px",
                        fontWeight: 600,
                        color: DARK_MAROON,
                        flexShrink: 0,
                      }}
                    >
                      {formatCurrency(
                        item.line_total ??
                        item.discounted_line_total ??
                        item.unit_price ??
                        item.price ??
                        0,
                        recentOrder.currency || "INR"
                      )}
                    </Typography>
                  </Box>
                ))}
              </Box>
            )}

            <Divider sx={{ borderColor: BORDER_COLOR }} />

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "stretch", sm: "center" },
                justifyContent: "space-between",
                gap: "14px",
              }}
            >
              <Typography
                sx={{
                  fontFamily: SOURCE_SERIF,
                  fontSize: "13.5px",
                  color: MUTED,
                }}
              >
                {canCancelOrder(recentOrder)
                  ? "Eligible for cancellation while status is Pending or Confirmed."
                  : "Orders can only be cancelled while status is Pending or Confirmed."}
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{ flexShrink: 0 }}
              >
                <Button
                  onClick={() => handleOpenDetails(recentOrder)}
                  startIcon={<VisibilityOutlined />}
                  sx={secondaryButtonStyles}
                >
                  View Full Details
                </Button>

                {canCancelOrder(recentOrder) && (
                  <Button
                    onClick={() =>
                      setCancelDialog({ open: true, order: recentOrder })
                    }
                    disabled={cancellingId === recentOrder.id}
                    startIcon={<CancelOutlined />}
                    sx={{
                      ...primaryButtonStyles,
                      backgroundColor: "#991B1B",
                      "&:hover": { backgroundColor: "#7F1D1D" },
                    }}
                  >
                    Cancel Order
                  </Button>
                )}
              </Stack>
            </Box>
          </Box>
        )}
      </Box>

      {/* Expandable Order History */}
      <Box
        sx={{
          ...cardStyles,
          backgroundColor: SOFT_CREAM,
          borderColor: "#E5D3C4",
          p: {
            xs: "22px 20px !important",
            sm: "26px 30px !important",
            md: "30px 36px !important",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: CORMORANT,
                fontSize: { xs: "22px", md: "26px" },
                fontWeight: 500,
                color: DARK_MAROON,
                textTransform: "uppercase",
              }}
            >
              Order History & Filters
            </Typography>
            <Typography
              sx={{
                fontFamily: SOURCE_SERIF,
                fontSize: "14.5px",
                color: "#5C4749",
                mt: "4px !important",
              }}
            >
              Browse past orders and filter by order or payment status.
            </Typography>
          </Box>

          <Button
            onClick={() => setShowHistory((prev) => !prev)}
            startIcon={<ReceiptLongOutlined />}
            sx={{
              ...secondaryButtonStyles,
              backgroundColor: "#FFFFFF",
              flexShrink: 0,
            }}
          >
            {showHistory ? "Hide Order History" : "View All Orders"}
          </Button>
        </Box>

        {showHistory && (
          <Box sx={{ mt: "24px !important" }}>
            <Divider sx={{ borderColor: "#E3D1C3", mb: "22px !important" }} />

            <Grid container spacing={2.5} sx={{ mb: "22px !important" }}>
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Order Status"
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setHistoryPage(1);
                  }}
                  {...selectDropdownProps}
                >
                  <MenuItem value="" sx={dropdownMenuItemSx}>
                    All Statuses
                  </MenuItem>
                  {ORDER_STATUS_OPTIONS.filter(Boolean).map((st) => (
                    <MenuItem key={st} value={st} sx={dropdownMenuItemSx}>
                      {st.replaceAll("_", " ")}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <TextField
                  select
                  fullWidth
                  size="small"
                  label="Payment Status"
                  value={paymentFilter}
                  onChange={(e) => {
                    setPaymentFilter(e.target.value);
                    setHistoryPage(1);
                  }}
                  {...selectDropdownProps}
                >
                  <MenuItem value="" sx={dropdownMenuItemSx}>
                    All Payment Statuses
                  </MenuItem>
                  {PAYMENT_STATUS_OPTIONS.filter(Boolean).map((pst) => (
                    <MenuItem key={pst} value={pst} sx={dropdownMenuItemSx}>
                      {pst}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
            </Grid>

            {historyLoading ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  py: "44px !important",
                }}
              >
                <CircularProgress sx={{ color: PRIMARY }} />
              </Box>
            ) : historyOrders.length === 0 ? (
              <Box
                sx={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "14px",
                  border: `1.5px solid ${BORDER_COLOR}`,
                  p: "32px !important",
                  textAlign: "center",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: SOURCE_SERIF,
                    fontSize: "15px",
                    color: MUTED,
                  }}
                >
                  No orders matched your selected filters.
                </Typography>
              </Box>
            ) : (
              <Stack spacing={2}>
                {historyOrders.map((ord) => {
                  const sMeta = getOrderStatusMeta(ord.status);
                  const pMeta = getPaymentStatusMeta(ord.payment_status);

                  return (
                    <Box
                      key={ord.id}
                      sx={{
                        backgroundColor: "#FFFFFF",
                        border: `1.5px solid ${BORDER_COLOR}`,
                        borderRadius: "14px",
                        p: "18px 22px !important",
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        alignItems: { xs: "flex-start", md: "center" },
                        justifyContent: "space-between",
                        gap: "16px",
                        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                        "&:hover": {
                          borderColor: "#D8B9BE",
                          boxShadow: "0 8px 22px rgba(79, 21, 36, 0.06)",
                        },
                      }}
                    >
                      <Box sx={{ minWidth: 0 }}>
                        <Stack
                          direction="row"
                          spacing={1}
                          useFlexGap
                          flexWrap="wrap"
                          alignItems="center"
                        >
                          <Typography
                            sx={{
                              fontFamily: CORMORANT,
                              fontSize: "21px",
                              fontWeight: 600,
                              color: INK,
                            }}
                          >
                            {getOrderNumberDisplay(ord)}
                          </Typography>
                          <StatusChip meta={sMeta} />
                          <StatusChip meta={pMeta} />
                        </Stack>
                        <Typography
                          sx={{
                            fontFamily: SOURCE_SERIF,
                            fontSize: "13.5px",
                            color: MUTED,
                            mt: "6px !important",
                          }}
                        >
                          Placed on {formatDateTime(ord.created_at)} • Total:{" "}
                          <strong style={{ color: DARK_MAROON }}>
                            {formatCurrency(
                              ord.total_amount ??
                              ord.pricing?.total_amount ??
                              0,
                              ord.currency || "INR"
                            )}
                          </strong>
                        </Typography>
                      </Box>

                      <Stack direction="row" spacing={1.25} flexWrap="wrap">
                        <Button
                          size="small"
                          onClick={() => handleOpenDetails(ord)}
                          startIcon={
                            <VisibilityOutlined
                              sx={{ fontSize: "16px !important" }}
                            />
                          }
                          sx={{
                            ...neutralButtonStyles,
                            height: "36px",
                            px: "16px !important",
                            fontSize: "15px",
                          }}
                        >
                          Details
                        </Button>
                        {canCancelOrder(ord) && (
                          <Button
                            size="small"
                            disabled={cancellingId === ord.id}
                            onClick={() =>
                              setCancelDialog({ open: true, order: ord })
                            }
                            startIcon={
                              <CancelOutlined
                                sx={{ fontSize: "16px !important" }}
                              />
                            }
                            sx={{
                              ...neutralButtonStyles,
                              height: "36px",
                              px: "16px !important",
                              fontSize: "15px",
                              color: "#991B1B !important",
                              borderColor: "#EBC5C5",
                              "&:hover": {
                                backgroundColor: "#FDECEC",
                                borderColor: "#991B1B",
                              },
                            }}
                          >
                            Cancel
                          </Button>
                        )}
                      </Stack>
                    </Box>
                  );
                })}

                {historyTotalPages > 1 && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      pt: "12px !important",
                    }}
                  >
                    <Pagination
                      count={historyTotalPages}
                      page={historyPage}
                      onChange={(_e, page) => setHistoryPage(page)}
                      sx={{
                        "& .MuiPaginationItem-root": {
                          fontFamily: SOURCE_SERIF,
                          color: INK,
                        },
                        "& .Mui-selected": {
                          backgroundColor: `${PRIMARY} !important`,
                          color: "#FFFFFF !important",
                        },
                      }}
                    />
                  </Box>
                )}
              </Stack>
            )}
          </Box>
        )}
      </Box>

      {/* Order Details Dialog */}
      <Dialog
        open={detailsDialog.open}
        onClose={() =>
          setDetailsDialog({ open: false, loading: false, order: null })
        }
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            backgroundColor: BG,
            borderRadius: "18px",
            border: `1.5px solid ${BORDER_COLOR}`,
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `1px solid ${BORDER_COLOR}`,
            px: { xs: "22px !important", sm: "32px !important" },
            py: "20px !important",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: CORMORANT,
                fontSize: { xs: "24px", sm: "28px" },
                fontWeight: 500,
                color: DARK_MAROON,
                textTransform: "uppercase",
              }}
            >
              Order {getOrderNumberDisplay(detailsDialog.order)}
            </Typography>
            <Typography
              sx={{
                fontFamily: SOURCE_SERIF,
                fontSize: "13.5px",
                color: MUTED,
                mt: "4px !important",
              }}
            >
              Placed on {formatDateTime(detailsDialog.order?.created_at)}
            </Typography>
          </Box>
          <IconButton
            onClick={() =>
              setDetailsDialog({ open: false, loading: false, order: null })
            }
            aria-label="Close order details"
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent
          sx={{
            px: { xs: "22px !important", sm: "32px !important" },
            py: "26px !important",
          }}
        >
          {detailsDialog.loading ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                py: "44px !important",
              }}
            >
              <CircularProgress sx={{ color: PRIMARY }} />
            </Box>
          ) : detailsDialog.order ? (
            <Box sx={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              {renderOrderMetaRow(detailsDialog.order)}

              {Array.isArray(detailsDialog.order.items) &&
                detailsDialog.order.items.length > 0 && (
                  <Box
                    sx={{
                      backgroundColor: "#FFFFFF",
                      border: `1.5px solid ${BORDER_COLOR}`,
                      borderRadius: "14px",
                      p: "22px !important",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: CORMORANT,
                        fontSize: "21px",
                        fontWeight: 600,
                        color: INK,
                        mb: "14px !important",
                      }}
                    >
                      Order Items
                    </Typography>
                    <Stack
                      divider={<Divider sx={{ borderColor: BORDER_COLOR }} />}
                      spacing={1.75}
                    >
                      {detailsDialog.order.items.map((item, idx) => (
                        <Box
                          key={item.id || idx}
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "12px",
                            py: "4px !important",
                          }}
                        >
                          <Box>
                            <Typography
                              sx={{
                                fontFamily: CORMORANT,
                                fontSize: "18.5px",
                                fontWeight: 600,
                                color: INK,
                              }}
                            >
                              {item.item_name ||
                                item.name ||
                                item.item_snapshot?.name ||
                                `Item ${idx + 1}`}
                            </Typography>
                            <Typography
                              sx={{
                                fontFamily: SOURCE_SERIF,
                                fontSize: "13px",
                                color: MUTED,
                                mt: "2px !important",
                              }}
                            >
                              Quantity: {item.quantity || 1}
                              {item.unit_price != null
                                ? ` × ${formatCurrency(item.unit_price, detailsDialog.order.currency || "INR")}`
                                : ""}
                            </Typography>
                          </Box>
                          <Typography
                            sx={{
                              fontFamily: SOURCE_SERIF,
                              fontSize: "15.5px",
                              fontWeight: 600,
                              color: DARK_MAROON,
                            }}
                          >
                            {formatCurrency(
                              item.line_total ??
                              item.discounted_line_total ??
                              item.unit_price ??
                              item.price ??
                              0,
                              detailsDialog.order.currency || "INR"
                            )}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </Box>
                )}

              <Box
                sx={{
                  backgroundColor: "#FFFFFF",
                  border: `1.5px solid ${BORDER_COLOR}`,
                  borderRadius: "14px",
                  p: "22px !important",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: CORMORANT,
                    fontSize: "21px",
                    fontWeight: 600,
                    color: INK,
                    mb: "12px !important",
                  }}
                >
                  Payment Summary
                </Typography>
                <Stack spacing={1.25}>
                  {[
                    [
                      "Subtotal",
                      detailsDialog.order.subtotal ??
                      detailsDialog.order.pricing?.subtotal,
                    ],
                    [
                      "Discount",
                      detailsDialog.order.discount_amount ??
                      detailsDialog.order.pricing?.discount_amount,
                    ],
                    [
                      "Shipping",
                      detailsDialog.order.shipping_amount ??
                      detailsDialog.order.pricing?.shipping_amount,
                    ],
                    [
                      "Tax",
                      detailsDialog.order.tax_amount ??
                      detailsDialog.order.pricing?.tax_amount,
                    ],
                  ]
                    .filter(([, v]) => v != null)
                    .map(([label, val]) => (
                      <Box
                        key={label}
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: SOURCE_SERIF,
                            fontSize: "14.5px",
                            color: MUTED,
                          }}
                        >
                          {label}
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: SOURCE_SERIF,
                            fontSize: "14.5px",
                            color: INK,
                          }}
                        >
                          {formatCurrency(
                            val,
                            detailsDialog.order.currency || "INR"
                          )}
                        </Typography>
                      </Box>
                    ))}
                  <Divider
                    sx={{ borderColor: BORDER_COLOR, my: "8px !important" }}
                  />
                  <Box
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Typography
                      sx={{
                        fontFamily: CORMORANT,
                        fontSize: "21px",
                        fontWeight: 600,
                        color: DARK_MAROON,
                      }}
                    >
                      Total
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: SOURCE_SERIF,
                        fontSize: "17.5px",
                        fontWeight: 700,
                        color: DARK_MAROON,
                      }}
                    >
                      {formatCurrency(
                        detailsDialog.order.total_amount ??
                        detailsDialog.order.pricing?.total_amount ??
                        0,
                        detailsDialog.order.currency || "INR"
                      )}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </Box>
          ) : null}
        </DialogContent>

        <DialogActions
          sx={{
            px: { xs: "22px !important", sm: "32px !important" },
            pb: "24px !important",
            pt: "16px !important",
            borderTop: `1px solid ${BORDER_COLOR}`,
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <Box sx={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {detailsDialog.order && (
              <Button
                onClick={() => handleDownloadInvoice(detailsDialog.order.id)}
                disabled={downloadingInvoice}
                startIcon={<DownloadOutlined />}
                sx={secondaryButtonStyles}
              >
                {downloadingInvoice ? "Downloading..." : "Invoice"}
              </Button>
            )}
            {detailsDialog.order && canCancelOrder(detailsDialog.order) && (
              <Button
                onClick={() =>
                  setCancelDialog({ open: true, order: detailsDialog.order })
                }
                disabled={cancellingId === detailsDialog.order.id}
                startIcon={<CancelOutlined />}
                sx={{
                  ...primaryButtonStyles,
                  backgroundColor: "#991B1B",
                  "&:hover": { backgroundColor: "#7F1D1D" },
                }}
              >
                Cancel Order
              </Button>
            )}
          </Box>
          <Button
            onClick={() =>
              setDetailsDialog({ open: false, loading: false, order: null })
            }
            sx={neutralButtonStyles}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Cancel Order Confirmation Dialog */}
      <Dialog
        open={cancelDialog.open}
        onClose={() =>
          !cancellingId && setCancelDialog({ open: false, order: null })
        }
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            backgroundColor: BG,
            borderRadius: "18px",
            border: `1.5px solid ${BORDER_COLOR}`,
          },
        }}
      >
        <DialogTitle
          sx={{
            px: "24px !important",
            pt: "22px !important",
            pb: "12px !important",
            fontFamily: CORMORANT,
            fontSize: "24px",
            fontWeight: 600,
            color: DARK_MAROON,
          }}
        >
          Cancel Order {getOrderNumberDisplay(cancelDialog.order)}?
        </DialogTitle>
        <DialogContent sx={{ px: "24px !important", py: "12px !important" }}>
          <Typography
            sx={{
              fontFamily: SOURCE_SERIF,
              fontSize: "15px",
              color: "#3F3838",
              lineHeight: 1.6,
            }}
          >
            Only orders with status <strong>PENDING</strong> or{" "}
            <strong>CONFIRMED</strong> can be cancelled. Are you sure you want
            to cancel this order?
          </Typography>
        </DialogContent>
        <DialogActions
          sx={{
            px: "24px !important",
            pb: "22px !important",
            pt: "14px !important",
            gap: "12px",
          }}
        >
          <Button
            disabled={Boolean(cancellingId)}
            onClick={() => setCancelDialog({ open: false, order: null })}
            sx={neutralButtonStyles}
          >
            Keep Order
          </Button>
          <Button
            disabled={Boolean(cancellingId)}
            onClick={handleCancelOrder}
            sx={{
              ...primaryButtonStyles,
              backgroundColor: "#991B1B",
              "&:hover": { backgroundColor: "#7F1D1D" },
            }}
          >
            {cancellingId ? (
              <CircularProgress size={20} sx={{ color: "#FFFFFF" }} />
            ) : (
              "Confirm Cancellation"
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}