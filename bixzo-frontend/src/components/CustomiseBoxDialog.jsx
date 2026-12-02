"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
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
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import SearchIcon from "@mui/icons-material/Search";
import { productBoxService } from "@/api/productBoxService";
import { productService } from "@/api/productService";
import { authService, getApiErrorMessage } from "@/api/authService";

const BURGUNDY = "#590018";
const TEXT_COLOR = "#302327";
const FALLBACK_IMAGE = "/kids.svg";

function formatPrice(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "0";
  return Number.isInteger(num) ? String(num) : num.toFixed(2);
}

export default function CustomiseBoxDialog({
  open,
  onClose,
  boxId,
  productName,
  onCustomizedBoxChange,
}) {
  const router = useRouter();

  const [customizedBox, setCustomizedBox] = useState(null);
  const [loadingBox, setLoadingBox] = useState(false);
  const [boxError, setBoxError] = useState("");
  const [requiresLogin, setRequiresLogin] = useState(false);

  const [catalogSnacks, setCatalogSnacks] = useState([]);
  const [loadingSnacks, setLoadingSnacks] = useState(false);
  const [snacksError, setSnacksError] = useState("");
  const [search, setSearch] = useState("");

  const [mutatingProductId, setMutatingProductId] = useState(null);
  const [actionError, setActionError] = useState("");
  const [actionRequiresLogin, setActionRequiresLogin] = useState(false);

  const redirectToLogin = useCallback(() => {
    const redirectPath = router.asPath || "/Product";
    router.push(`/login?redirect=${encodeURIComponent(redirectPath)}`);
  }, [router]);

  const loadCustomizationData = useCallback(
    async (signal) => {
      if (!boxId) {
        setBoxError("Product box ID is missing.");
        setLoadingBox(false);
        return;
      }

      setRequiresLogin(false);
      setActionRequiresLogin(false);
      setCustomizedBox((prev) =>
        prev && String(prev.product_box_id) === String(boxId) ? prev : null
      );
      setLoadingBox(true);
      setLoadingSnacks(true);
      setBoxError("");
      setSnacksError("");
      setActionError("");

      const boxPromise = productBoxService
        .getCustomizedProductBox(boxId, signal ? { signal } : {})
        .then((data) => {
          setCustomizedBox(data);
          onCustomizedBoxChange?.(data);
        })
        .catch((err) => {
          if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") {
            return;
          }
          if (err?.response?.status === 401) {
            setRequiresLogin(true);
          }
          setBoxError(
            getApiErrorMessage(err, "Unable to load box customisation.")
          );
        })
        .finally(() => {
          setLoadingBox(false);
        });

      const snacksPromise = productService
        .getPublicProducts(
          { status: "ACTIVE", page: 1, limit: 100 },
          signal ? { signal } : {}
        )
        .then((items) => {
          setCatalogSnacks(Array.isArray(items) ? items : []);
        })
        .catch((err) => {
          if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") {
            return;
          }
          setSnacksError(
            getApiErrorMessage(err, "Unable to load extra snacks.")
          );
        })
        .finally(() => {
          setLoadingSnacks(false);
        });

      await Promise.all([boxPromise, snacksPromise]);
    },
    [boxId, onCustomizedBoxChange]
  );

  useEffect(() => {
    if (!open) return;

    const controller = new AbortController();
    queueMicrotask(() => {
      loadCustomizationData(controller.signal);
    });

    return () => {
      controller.abort();
    };
  }, [open, loadCustomizationData]);

  const handleRetrySnacks = async () => {
    if (loadingSnacks) return;
    setLoadingSnacks(true);
    setSnacksError("");
    try {
      const items = await productService.getPublicProducts({
        status: "ACTIVE",
        page: 1,
        limit: 100,
      });
      setCatalogSnacks(Array.isArray(items) ? items : []);
    } catch (err) {
      setSnacksError(getApiErrorMessage(err, "Unable to load extra snacks."));
    } finally {
      setLoadingSnacks(false);
    }
  };

  const handleAddSnack = async (productId) => {
    if (!boxId || !productId || mutatingProductId) return;

    if (!authService.isAuthenticated()) {
      setActionRequiresLogin(true);
      setActionError("Please login to customise snacks in this box.");
      return;
    }

    try {
      setMutatingProductId(productId);
      setActionError("");
      setActionRequiresLogin(false);
      const updated = await productBoxService.addProductToCustomizedBox(boxId, {
        product_id: productId,
        quantity: 1,
      });
      setCustomizedBox(updated);
      onCustomizedBoxChange?.(updated);
    } catch (err) {
      if (err?.response?.status === 401) {
        setActionRequiresLogin(true);
      }
      setActionError(
        getApiErrorMessage(err, "Failed to add snack to your box.")
      );
    } finally {
      setMutatingProductId(null);
    }
  };

  const handleRemoveSnack = async (productId) => {
    if (!boxId || !productId || mutatingProductId) return;

    if (!authService.isAuthenticated()) {
      setActionRequiresLogin(true);
      setActionError("Please login to customise snacks in this box.");
      return;
    }

    try {
      setMutatingProductId(productId);
      setActionError("");
      setActionRequiresLogin(false);
      const updated = await productBoxService.removeProductFromCustomizedBox(
        boxId,
        productId
      );
      setCustomizedBox(updated);
      onCustomizedBoxChange?.(updated);
    } catch (err) {
      if (err?.response?.status === 401) {
        setActionRequiresLogin(true);
      }
      setActionError(
        getApiErrorMessage(err, "Failed to remove snack from your box.")
      );
    } finally {
      setMutatingProductId(null);
    }
  };

  const boxItems = useMemo(
    () => (Array.isArray(customizedBox?.items) ? customizedBox.items : []),
    [customizedBox]
  );

  const quantityByProductId = useMemo(() => {
    const map = new Map();
    boxItems.forEach((item) => {
      if (item.product_id) {
        map.set(String(item.product_id), item.quantity);
      }
    });
    return map;
  }, [boxItems]);

  const filteredSnacks = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return catalogSnacks;
    return catalogSnacks.filter((snack) =>
      String(snack.name || "")
        .toLowerCase()
        .includes(query)
    );
  }, [catalogSnacks, search]);

  const totalRate = customizedBox?.total_price ?? customizedBox?.price ?? 0;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      scroll="paper"
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: "rgba(30, 0, 5, 0.65)",
            backdropFilter: "blur(6px)",
          },
        },
        paper: {
          sx: {
            borderRadius: "20px",
            backgroundColor: "#FDF6F0",
            border: "1px solid #EBD9DC",
            maxHeight: "calc(100dvh - 32px)",
            m: "16px",
            overflow: "hidden",
          },
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          px: "20px !important",
          py: "14px !important",
          backgroundColor: "#FFFFFF",
          borderBottom: "1px solid #EFE0E3",
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              fontFamily: "'Cormorant Garamond', serif !important",
              fontSize: "20px",
              fontWeight: 600,
              color: TEXT_COLOR,
              lineHeight: 1.1,
              textTransform: "uppercase",
            }}
          >
            Customise Box
          </Typography>
          {productName && (
            <Typography
              noWrap
              sx={{
                fontFamily: "'Source Serif 4', serif !important",
                fontSize: "12px",
                color: "#6B5A5E",
                mt: "2px",
              }}
            >
              {productName}
            </Typography>
          )}
        </Box>

        <IconButton
          size="small"
          onClick={onClose}
          aria-label="Close customise dialog"
          sx={{
            color: BURGUNDY,
            border: "1px solid #EBD9DC",
            width: "30px",
            height: "30px",
          }}
        >
          <CloseIcon sx={{ fontSize: "17px" }} />
        </IconButton>
      </DialogTitle>

      <DialogContent
        sx={{
          px: "16px !important",
          py: "14px !important",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        {requiresLogin ? (
          <Alert
            severity="info"
            action={
              <Button color="inherit" size="small" onClick={redirectToLogin}>
                Login
              </Button>
            }
            sx={{ borderRadius: "12px" }}
          >
            Please login to customise snacks in this box.
          </Alert>
        ) : loadingBox && !customizedBox ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              py: "36px",
              gap: 1.5,
            }}
          >
            <CircularProgress size={26} sx={{ color: BURGUNDY }} />
            <Typography
              sx={{
                fontFamily: "'Source Serif 4', serif !important",
                fontSize: "13px",
                color: "#5A4D50",
              }}
            >
              Loading snacks in your box...
            </Typography>
          </Box>
        ) : boxError && !customizedBox ? (
          <Alert
            severity="error"
            action={
              <Button
                color="inherit"
                size="small"
                onClick={() => loadCustomizationData()}
              >
                Retry
              </Button>
            }
            sx={{ borderRadius: "12px" }}
          >
            {boxError}
          </Alert>
        ) : (
          <>
            {customizedBox && (
              <Paper
                elevation={0}
                sx={{
                  p: "12px 14px !important",
                  borderRadius: "14px",
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E5CFD3",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    gap: 1,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "'Cormorant Garamond', serif !important",
                      fontSize: "15px",
                      fontWeight: 600,
                      color: TEXT_COLOR,
                    }}
                  >
                    Updated Box Rate
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "'Source Serif 4', serif !important",
                      fontSize: "18px",
                      fontWeight: 700,
                      color: BURGUNDY,
                    }}
                  >
                    ₹{formatPrice(totalRate)}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                    mt: "8px",
                  }}
                >
                  <Chip
                    size="small"
                    label={`Base: ₹${formatPrice(customizedBox.base_price)}`}
                    sx={{
                      height: "22px",
                      fontSize: "11px",
                      backgroundColor: "#F8EEF0",
                      color: TEXT_COLOR,
                    }}
                  />
                  {customizedBox.removed_amount > 0 && (
                    <Chip
                      size="small"
                      label={`Removed: -₹${formatPrice(customizedBox.removed_amount)}`}
                      sx={{
                        height: "22px",
                        fontSize: "11px",
                        backgroundColor: "#FEECEC",
                        color: "#B42318",
                      }}
                    />
                  )}
                  {customizedBox.extra_amount > 0 && (
                    <Chip
                      size="small"
                      label={`Extra: +₹${formatPrice(customizedBox.extra_amount)}`}
                      sx={{
                        height: "22px",
                        fontSize: "11px",
                        backgroundColor: "#E8F5EC",
                        color: "#1E7A3E",
                      }}
                    />
                  )}
                </Box>
              </Paper>
            )}

            {actionError && (
              <Alert
                severity={actionRequiresLogin ? "info" : "error"}
                onClose={() => {
                  setActionError("");
                  setActionRequiresLogin(false);
                }}
                action={
                  actionRequiresLogin ? (
                    <Button color="inherit" size="small" onClick={redirectToLogin}>
                      Login
                    </Button>
                  ) : null
                }
                sx={{ borderRadius: "12px", py: "2px" }}
              >
                {actionError}
              </Alert>
            )}

            <Box>
              <Typography
                sx={{
                  fontFamily: "'Cormorant Garamond', serif !important",
                  fontSize: "15px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  color: TEXT_COLOR,
                  mb: "8px",
                }}
              >
                Snacks in This Box ({boxItems.length})
              </Typography>

              {boxItems.length === 0 ? (
                <Paper
                  elevation={0}
                  sx={{
                    p: "14px !important",
                    borderRadius: "12px",
                    backgroundColor: "#FFFFFF",
                    border: "1px dashed #DFC7CC",
                    textAlign: "center",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "'Source Serif 4', serif !important",
                      fontSize: "12.5px",
                      color: "#6B5A5E",
                    }}
                  >
                    No snacks in this box. Add extra snacks below.
                  </Typography>
                </Paper>
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  {boxItems.map((item) => {
                    const itemProductId = item.product_id || item.id;
                    const isBusy = mutatingProductId === itemProductId;

                    return (
                      <Paper
                        key={`${item.id}-${itemProductId}`}
                        elevation={0}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          p: "8px 10px !important",
                          borderRadius: "12px",
                          backgroundColor: "#FFFFFF",
                          border: "1px solid #EFE0E3",
                        }}
                      >
                        <Box
                          component="img"
                          src={item.image || FALLBACK_IMAGE}
                          alt={item.name}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                          sx={{
                            width: "42px",
                            height: "42px",
                            borderRadius: "10px",
                            objectFit: "cover",
                            flexShrink: 0,
                            border: "1px solid #F0E2E4",
                          }}
                        />

                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                            }}
                          >
                            <Typography
                              noWrap
                              sx={{
                                fontFamily:
                                  "'Cormorant Garamond', serif !important",
                                fontSize: "14.5px",
                                fontWeight: 600,
                                color: TEXT_COLOR,
                                lineHeight: 1.15,
                              }}
                            >
                              {item.name}
                            </Typography>
                            {item.is_extra && (
                              <Chip
                                size="small"
                                label="Extra"
                                sx={{
                                  height: "18px",
                                  fontSize: "10px",
                                  backgroundColor: "#F9E6EA",
                                  color: BURGUNDY,
                                  flexShrink: 0,
                                  "& .MuiChip-label": { px: "6px" },
                                }}
                              />
                            )}
                          </Box>

                          <Typography
                            sx={{
                              fontFamily: "'Source Serif 4', serif !important",
                              fontSize: "11.5px",
                              color: "#5A4D50",
                              mt: "2px",
                            }}
                          >
                            ₹{formatPrice(item.unit_price)} × {item.quantity} • ₹
                            {formatPrice(item.line_total)}
                          </Typography>
                        </Box>

                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            flexShrink: 0,
                          }}
                        >
                          <IconButton
                            size="small"
                            disabled={Boolean(mutatingProductId)}
                            aria-label={`Add one more ${item.name}`}
                            onClick={() => handleAddSnack(itemProductId)}
                            sx={{
                              width: "28px",
                              height: "28px",
                              color: BURGUNDY,
                              border: "1px solid #E5CFD3",
                            }}
                          >
                            <AddIcon sx={{ fontSize: "15px" }} />
                          </IconButton>

                          <IconButton
                            size="small"
                            disabled={Boolean(mutatingProductId)}
                            aria-label={`Remove ${item.name}`}
                            onClick={() => handleRemoveSnack(itemProductId)}
                            sx={{
                              width: "28px",
                              height: "28px",
                              color: "#B42318",
                              backgroundColor: "#FEF3F2",
                              "&:hover": {
                                backgroundColor: "#FEE4E2",
                              },
                            }}
                          >
                            {isBusy ? (
                              <CircularProgress
                                size={14}
                                sx={{ color: BURGUNDY }}
                              />
                            ) : (
                              <DeleteOutlinedIcon sx={{ fontSize: "16px" }} />
                            )}
                          </IconButton>
                        </Box>
                      </Paper>
                    );
                  })}
                </Box>
              )}
            </Box>

            <Divider sx={{ borderColor: "#EAD6DA" }} />

            <Box>
              <Typography
                sx={{
                  fontFamily: "'Cormorant Garamond', serif !important",
                  fontSize: "15px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  color: TEXT_COLOR,
                  mb: "8px",
                }}
              >
                Add Extra Snacks
              </Typography>

              <TextField
                fullWidth
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search snacks..."
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon
                          sx={{ fontSize: "19px", color: BURGUNDY }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{
                  mb: "10px",
                  "& .MuiOutlinedInput-root": {
                    height: "40px",
                    minHeight: "40px",
                    borderRadius: "12px",
                    backgroundColor: "#FFFFFF",
                    fontSize: "14px",
                    mb:"10px",
                    px: "14px",
                    "& fieldset": {
                      borderColor: "#E5CFD3",
                    },
                    "&:hover fieldset": {
                      borderColor: BURGUNDY,
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: BURGUNDY,
                    },
                  },
                  "& .MuiOutlinedInput-input": {
                    py: "12px",
                  },
                }}
              />

              {loadingSnacks ? (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    py: "20px",
                    gap: 1,
                  }}
                >
                  <CircularProgress size={18} sx={{ color: BURGUNDY }} />
                  <Typography
                    sx={{
                      fontFamily: "'Source Serif 4', serif !important",
                      fontSize: "12px",
                      color: "#5A4D50",
                    }}
                  >
                    Loading available snacks...
                  </Typography>
                </Box>
              ) : snacksError ? (
                <Alert
                  severity="warning"
                  action={
                    <Button
                      color="inherit"
                      size="small"
                      onClick={handleRetrySnacks}
                    >
                      Retry
                    </Button>
                  }
                  sx={{ borderRadius: "12px" }}
                >
                  {snacksError}
                </Alert>
              ) : filteredSnacks.length === 0 ? (
                <Typography
                  sx={{
                    fontFamily: "'Source Serif 4', serif !important",
                    fontSize: "12.5px",
                    color: "#6B5A5E",
                    textAlign: "center",
                    py: "14px",
                  }}
                >
                  No matching snacks found.
                </Typography>
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    maxHeight: "220px",
                    overflowY: "auto",
                    pr: "2px",
                  }}
                >
                  {filteredSnacks.map((snack) => {
                    const existingQty =
                      quantityByProductId.get(String(snack.id)) || 0;
                    const isAddingThis = mutatingProductId === snack.id;

                    return (
                      <Paper
                        key={snack.id}
                        elevation={0}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          p: "8px 10px !important",
                          borderRadius: "12px",
                          backgroundColor: "#FFFFFF",
                          border: "1px solid #EFE0E3",
                        }}
                      >
                        <Box
                          component="img"
                          src={snack.image || FALLBACK_IMAGE}
                          alt={snack.name}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                          sx={{
                            width: "38px",
                            height: "38px",
                            borderRadius: "8px",
                            objectFit: "cover",
                            flexShrink: 0,
                            border: "1px solid #F0E2E4",
                          }}
                        />

                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography
                            noWrap
                            sx={{
                              fontFamily:
                                "'Cormorant Garamond', serif !important",
                              fontSize: "14px",
                              fontWeight: 600,
                              color: TEXT_COLOR,
                              lineHeight: 1.15,
                            }}
                          >
                            {snack.name}
                          </Typography>
                          <Typography
                            sx={{
                              fontFamily: "'Source Serif 4', serif !important",
                              fontSize: "11.5px",
                              color: "#5A4D50",
                              mt: "2px",
                            }}
                          >
                            +₹{formatPrice(snack.price)}
                            {existingQty > 0 ? ` • In box (${existingQty})` : ""}
                          </Typography>
                        </Box>

                        <Button
                          size="small"
                          variant="outlined"
                          disabled={Boolean(mutatingProductId)}
                          onClick={() => handleAddSnack(snack.id)}
                          startIcon={
                            isAddingThis ? null : (
                              <AddIcon sx={{ fontSize: "14px !important" }} />
                            )
                          }
                          sx={{
                            minWidth: "68px",
                            height: "30px",
                            borderRadius: "20px",
                            borderColor: BURGUNDY,
                            color: BURGUNDY,
                            fontSize: "12px",
                            textTransform: "none",
                            px: "10px !important",
                            flexShrink: 0,
                            "&:hover": {
                              backgroundColor: BURGUNDY,
                              borderColor: BURGUNDY,
                              color: "#FFFFFF",
                            },
                          }}
                        >
                          {isAddingThis ? (
                            <CircularProgress
                              size={13}
                              sx={{ color: BURGUNDY }}
                            />
                          ) : existingQty > 0 ? (
                            "+1"
                          ) : (
                            "Add"
                          )}
                        </Button>
                      </Paper>
                    );
                  })}
                </Box>
              )}
            </Box>
          </>
        )}
      </DialogContent>

      <DialogActions
        sx={{
          px: "20px !important",
          py: "12px !important",
          backgroundColor: "#FFFFFF",
          borderTop: "1px solid #EFE0E3",
          justifyContent: "space-between",
        }}
      >
        <Typography
          sx={{
            fontFamily: "'Source Serif 4', serif !important",
            fontSize: "13px",
            fontWeight: 600,
            color: TEXT_COLOR,
          }}
        >
          {customizedBox ? `Total: ₹${formatPrice(totalRate)}` : ""}
        </Typography>

        <Button
          onClick={onClose}
          variant="contained"
          sx={{
            borderRadius: "44px",
            backgroundColor: BURGUNDY,
            color: "#FFFFFF",
            fontFamily: "'Cormorant Garamond', serif !important",
            fontSize: "14px",
            textTransform: "none",
            px: "22px !important",
            height: "36px",
            boxShadow: "none",
            "&:hover": {
              backgroundColor: "#75001F",
              boxShadow: "none",
            },
          }}
        >
          Done
        </Button>
      </DialogActions>
    </Dialog>
  );
}
