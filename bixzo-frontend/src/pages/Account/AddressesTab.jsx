"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControlLabel,
  Grid,
  IconButton,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  AddOutlined,
  CheckCircleOutlined,
  Close as CloseIcon,
  DeleteOutlined,
  EditOutlined,
  HomeOutlined,
  LocationOnOutlined,
  StarOutlined,
  VisibilityOutlined,
  WorkOutlined,
} from "@mui/icons-material";
import { authService, getApiErrorMessage } from "@/api/authService";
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
  extractPayload,
  fieldStyles,
  labelStyles,
  neutralButtonStyles,
  primaryButtonStyles,
  secondaryButtonStyles,
} from "./accountStyles";

const ADDRESS_TYPES = [
  { value: "HOME", label: "Home" },
  { value: "WORK", label: "Work" },
  { value: "OTHER", label: "Other" },
];

const EMPTY_FORM = {
  address_type: "HOME",
  full_name: "",
  phone: "",
  address_line_1: "",
  address_line_2: "",
  landmark: "",
  city: "",
  state: "",
  country: "India",
  postal_code: "",
  is_default: false,
};

function getAddressTypeIcon(type) {
  const normalized = String(type || "HOME").toUpperCase();
  if (normalized === "WORK") return <WorkOutlined sx={{ fontSize: 16 }} />;
  if (normalized === "HOME") return <HomeOutlined sx={{ fontSize: 16 }} />;
  return <LocationOnOutlined sx={{ fontSize: 16 }} />;
}

function normalizeAddressesList(responseData) {
  const payload = extractPayload(responseData);
  const rawList = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.addresses)
      ? payload.addresses
      : Array.isArray(responseData?.addresses)
        ? responseData.addresses
        : [];
  return [...rawList].sort(
    (a, b) => Number(Boolean(b?.is_default)) - Number(Boolean(a?.is_default))
  );
}

function extractSingleAddress(responseData) {
  const payload = extractPayload(responseData);
  return payload?.address && typeof payload.address === "object"
    ? payload.address
    : payload;
}

export default function AddressesTab({ showToast, onAuthExpired }) {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loadingSingle, setLoadingSingle] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});

  const [viewDialog, setViewDialog] = useState({
    open: false,
    loading: false,
    address: null,
  });

  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    address: null,
  });

  const fetchAddresses = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res = await authService.getAddresses();
      setAddresses(normalizeAddressesList(res));
    } catch (err) {
      if (err?.response?.status === 401) {
        onAuthExpired?.();
        return;
      }
      setError(getApiErrorMessage(err, "Unable to load your saved addresses."));
    } finally {
      setLoading(false);
    }
  }, [onAuthExpired]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchAddresses();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchAddresses]);

  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData({
      ...EMPTY_FORM,
      is_default: addresses.length === 0,
    });
    setFormErrors({});
    setFormOpen(true);
  };

  const handleOpenEdit = async (addr) => {
    setEditingId(addr.id);
    setFormErrors({});
    setFormData({
      address_type: addr.address_type || "HOME",
      full_name: addr.full_name || "",
      phone: addr.phone || "",
      address_line_1: addr.address_line_1 || "",
      address_line_2: addr.address_line_2 || "",
      landmark: addr.landmark || "",
      city: addr.city || "",
      state: addr.state || "",
      country: addr.country || "India",
      postal_code: addr.postal_code || "",
      is_default: Boolean(addr.is_default),
    });
    setFormOpen(true);

    try {
      setLoadingSingle(true);
      const res = await authService.getAddressById(addr.id);
      const fresh = extractSingleAddress(res);
      if (fresh && fresh.id) {
        setFormData({
          address_type: fresh.address_type || "HOME",
          full_name: fresh.full_name || "",
          phone: fresh.phone || "",
          address_line_1: fresh.address_line_1 || "",
          address_line_2: fresh.address_line_2 || "",
          landmark: fresh.landmark || "",
          city: fresh.city || "",
          state: fresh.state || "",
          country: fresh.country || "India",
          postal_code: fresh.postal_code || "",
          is_default: Boolean(fresh.is_default),
        });
      }
    } catch (err) {
      if (err?.response?.status === 401) {
        setFormOpen(false);
        onAuthExpired?.();
      }
    } finally {
      setLoadingSingle(false);
    }
  };

  const handleOpenView = async (addr) => {
    setViewDialog({ open: true, loading: true, address: addr });
    try {
      const res = await authService.getAddressById(addr.id);
      const fresh = extractSingleAddress(res);
      setViewDialog({
        open: true,
        loading: false,
        address: fresh && fresh.id ? fresh : addr,
      });
    } catch (err) {
      if (err?.response?.status === 401) {
        setViewDialog({ open: false, loading: false, address: null });
        onAuthExpired?.();
        return;
      }
      setViewDialog({ open: true, loading: false, address: addr });
      showToast?.(
        getApiErrorMessage(err, "Could not refresh address details."),
        "error"
      );
    }
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const next = {};
    if (!formData.full_name.trim()) {
      next.full_name = "Full name is required";
    }
    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (!formData.phone.trim() || phoneDigits.length < 10) {
      next.phone = "Enter a valid phone number (at least 10 digits)";
    }
    if (!formData.address_line_1.trim()) {
      next.address_line_1 = "Address line 1 is required";
    }
    if (!formData.city.trim()) {
      next.city = "City is required";
    }
    if (!formData.state.trim()) {
      next.state = "State is required";
    }
    if (!formData.country.trim()) {
      next.country = "Country is required";
    }
    if (!formData.postal_code.trim()) {
      next.postal_code = "Postal code is required";
    }
    setFormErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    if (saving || !validateForm()) return;

    const payload = {
      address_type: formData.address_type || "HOME",
      full_name: formData.full_name.trim(),
      phone: formData.phone.trim(),
      address_line_1: formData.address_line_1.trim(),
      address_line_2: formData.address_line_2.trim(),
      landmark: formData.landmark.trim(),
      city: formData.city.trim(),
      state: formData.state.trim(),
      country: formData.country.trim(),
      postal_code: formData.postal_code.trim(),
      is_default: Boolean(formData.is_default),
    };

    try {
      setSaving(true);
      if (editingId) {
        await authService.updateAddress(editingId, payload);
        showToast?.("Address updated successfully.", "success");
      } else {
        await authService.createAddress(payload);
        showToast?.("Address added successfully.", "success");
      }
      setFormOpen(false);
      await fetchAddresses();
    } catch (err) {
      if (err?.response?.status === 401) {
        setFormOpen(false);
        onAuthExpired?.();
        return;
      }
      showToast?.(
        getApiErrorMessage(err, "Unable to save address. Please try again."),
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSetDefault = async (addr) => {
    if (busyId || addr.is_default) return;
    try {
      setBusyId(addr.id);
      await authService.setDefaultAddress(addr.id);
      showToast?.("Default delivery address updated.", "success");
      await fetchAddresses();
    } catch (err) {
      if (err?.response?.status === 401) {
        onAuthExpired?.();
        return;
      }
      showToast?.(
        getApiErrorMessage(err, "Failed to update default address."),
        "error"
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    const target = deleteDialog.address;
    if (!target || busyId) return;
    try {
      setBusyId(target.id);
      await authService.deleteAddress(target.id);
      setDeleteDialog({ open: false, address: null });
      showToast?.("Address deleted successfully.", "success");
      await fetchAddresses();
    } catch (err) {
      if (err?.response?.status === 401) {
        setDeleteDialog({ open: false, address: null });
        onAuthExpired?.();
        return;
      }
      showToast?.(
        getApiErrorMessage(err, "Failed to delete address."),
        "error"
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "26px" }}>
      {/* Header Row */}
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
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          gap: "18px",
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
            Saved Delivery Addresses ({addresses.length})
          </Typography>
          <Typography
            sx={{
              fontFamily: SOURCE_SERIF,
              fontSize: "14.5px",
              color: "#5C4749",
              mt: "6px !important",
              lineHeight: 1.5,
            }}
          >
            Manage your home, work, and gifting addresses. Your default address
            appears first.
          </Typography>
        </Box>

        <Button
          onClick={handleOpenCreate}
          startIcon={<AddOutlined />}
          sx={{
            ...primaryButtonStyles,
            flexShrink: 0,
            alignSelf: { xs: "stretch", sm: "center" },
          }}
        >
          Add New Address
        </Button>
      </Box>

      {/* Content */}
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            py: "72px !important",
          }}
        >
          <CircularProgress sx={{ color: PRIMARY }} />
        </Box>
      ) : error ? (
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              onClick={fetchAddresses}
              sx={{ fontFamily: CORMORANT, fontWeight: 600, fontSize: "15px" }}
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
          {error}
        </Alert>
      ) : addresses.length === 0 ? (
        <Box
          sx={{
            ...cardStyles,
            p: { xs: "40px 24px !important", md: "60px 32px !important" },
            textAlign: "center",
          }}
        >
          <LocationOnOutlined
            sx={{
              fontSize: 46,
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
            No Saved Addresses Yet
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
            Save your preferred delivery location for faster BIXZO and MIXZO
            checkout.
          </Typography>
          <Button
            onClick={handleOpenCreate}
            startIcon={<AddOutlined />}
            sx={primaryButtonStyles}
          >
            Add Your First Address
          </Button>
        </Box>
      ) : (
        <Grid container spacing={{ xs: 2.5, md: 3 }}>
          {addresses.map((addr) => {
            const isBusy = busyId === addr.id;
            const isDefault = Boolean(addr.is_default);

            return (
              <Grid key={addr.id} size={{ xs: 12, md: 6 }}>
                <Box
                  sx={{
                    ...cardStyles,
                    borderColor: isDefault ? PRIMARY : BORDER_COLOR,
                    backgroundColor: isDefault ? "#FFFDFB" : "#FFFFFF",
                    p: {
                      xs: "22px 20px !important",
                      sm: "26px 28px !important",
                      md: "28px 30px !important",
                    },
                    height: "100%",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "18px",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: "0 14px 32px rgba(79, 21, 36, 0.09)",
                    },
                  }}
                >
                  <Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "10px",
                        flexWrap: "wrap",
                        mb: "16px !important",
                      }}
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Chip
                          icon={getAddressTypeIcon(addr.address_type)}
                          label={String(addr.address_type || "HOME").toUpperCase()}
                          size="small"
                          sx={{
                            height: "28px",
                            px: "4px !important",
                            backgroundColor: BG,
                            color: DARK_MAROON,
                            border: `1px solid ${BORDER_COLOR}`,
                            fontFamily: SOURCE_SERIF,
                            fontSize: "12px",
                            fontWeight: 600,
                            "& .MuiChip-icon": { color: PRIMARY },
                          }}
                        />

                        {isDefault && (
                          <Chip
                            icon={
                              <CheckCircleOutlined
                                sx={{
                                  fontSize: "15px !important",
                                  color: `${PRIMARY} !important`,
                                }}
                              />
                            }
                            label="Default Address"
                            size="small"
                            sx={{
                              height: "28px",
                              px: "4px !important",
                              backgroundColor: SOFT_ROSE,
                              color: PRIMARY,
                              border: "1px solid #F1BFC7",
                              fontFamily: SOURCE_SERIF,
                              fontSize: "12px",
                              fontWeight: 600,
                            }}
                          />
                        )}
                      </Stack>

                      <IconButton
                        size="small"
                        onClick={() => handleOpenView(addr)}
                        aria-label="View address details"
                        title="View details"
                        sx={{
                          color: MUTED,
                          border: `1px solid ${BORDER_COLOR}`,
                          "&:hover": { color: PRIMARY, borderColor: PRIMARY },
                        }}
                      >
                        <VisibilityOutlined fontSize="small" />
                      </IconButton>
                    </Box>

                    <Typography
                      sx={{
                        fontFamily: CORMORANT,
                        fontSize: "23px",
                        fontWeight: 600,
                        color: INK,
                        lineHeight: 1.15,
                      }}
                    >
                      {addr.full_name}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: SOURCE_SERIF,
                        fontSize: "14px",
                        color: DARK_MAROON,
                        fontWeight: 500,
                        mt: "5px !important",
                      }}
                    >
                      {addr.phone}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: SOURCE_SERIF,
                        fontSize: "15px",
                        color: "#3F3838",
                        lineHeight: 1.65,
                        mt: "12px !important",
                      }}
                    >
                      {addr.address_line_1}
                      {addr.address_line_2 ? `, ${addr.address_line_2}` : ""}
                      <br />
                      {addr.landmark ? (
                        <>
                          Landmark: {addr.landmark}
                          <br />
                        </>
                      ) : null}
                      {addr.city}, {addr.state} - {addr.postal_code}
                      <br />
                      {addr.country}
                    </Typography>
                  </Box>

                  <Box>
                    <Divider
                      sx={{ borderColor: BORDER_COLOR, mb: "16px !important" }}
                    />
                    <Stack
                      direction="row"
                      spacing={1.25}
                      useFlexGap
                      flexWrap="wrap"
                      alignItems="center"
                    >
                      {!isDefault && (
                        <Button
                          size="small"
                          disabled={isBusy}
                          onClick={() => handleSetDefault(addr)}
                          startIcon={
                            <StarOutlined sx={{ fontSize: "16px !important" }} />
                          }
                          sx={{
                            ...secondaryButtonStyles,
                            height: "36px",
                            minWidth: "unset",
                            px: "16px !important",
                            py: "6px !important",
                            fontSize: "15px",
                          }}
                        >
                          {isBusy ? "Updating..." : "Set Default"}
                        </Button>
                      )}

                      <Button
                        size="small"
                        disabled={isBusy}
                        onClick={() => handleOpenEdit(addr)}
                        startIcon={
                          <EditOutlined sx={{ fontSize: "16px !important" }} />
                        }
                        sx={{
                          ...neutralButtonStyles,
                          height: "36px",
                          minWidth: "unset",
                          px: "16px !important",
                          py: "6px !important",
                          fontSize: "15px",
                        }}
                      >
                        Edit
                      </Button>

                      <Button
                        size="small"
                        disabled={isBusy}
                        onClick={() =>
                          setDeleteDialog({ open: true, address: addr })
                        }
                        startIcon={
                          <DeleteOutlined sx={{ fontSize: "16px !important" }} />
                        }
                        sx={{
                          ...neutralButtonStyles,
                          height: "36px",
                          minWidth: "unset",
                          px: "16px !important",
                          py: "6px !important",
                          fontSize: "15px",
                          color: "#991B1B !important",
                          borderColor: "#EBC5C5",
                          "&:hover": {
                            backgroundColor: "#FDECEC",
                            borderColor: "#991B1B",
                          },
                        }}
                      >
                        Delete
                      </Button>
                    </Stack>
                  </Box>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      )}

      {/* Create / Edit Address Dialog */}
      <Dialog
        open={formOpen}
        onClose={() => !saving && setFormOpen(false)}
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
            px: { xs: "22px !important", sm: "32px !important" },
            pt: "24px !important",
            pb: "16px !important",
            borderBottom: `1px solid ${BORDER_COLOR}`,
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
              {editingId ? "Edit Address" : "Add New Address"}
            </Typography>
            <Typography
              sx={{
                fontFamily: SOURCE_SERIF,
                fontSize: "13.5px",
                color: MUTED,
                mt: "4px !important",
              }}
            >
              {loadingSingle
                ? "Refreshing address details..."
                : "Provide complete delivery details for seamless BIXZO dispatch."}
            </Typography>
          </Box>
          <IconButton
            onClick={() => !saving && setFormOpen(false)}
            aria-label="Close dialog"
            sx={{ color: MUTED }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <Box component="form" onSubmit={handleSubmitForm} noValidate>
          <DialogContent
            sx={{
              px: { xs: "22px !important", sm: "32px !important" },
              py: "26px !important",
            }}
          >
            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Typography sx={labelStyles}>Address Type</Typography>
                <TextField
                  select
                  fullWidth
                  size="small"
                  value={formData.address_type}
                  onChange={(e) =>
                    handleFieldChange("address_type", e.target.value)
                  }
                  sx={fieldStyles}
                >
                  {ADDRESS_TYPES.map((opt) => (
                    <MenuItem
                      key={opt.value}
                      value={opt.value}
                      sx={{ fontFamily: SOURCE_SERIF }}
                    >
                      {opt.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <Typography sx={labelStyles}>Full Name</Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="John Doe"
                  value={formData.full_name}
                  onChange={(e) =>
                    handleFieldChange("full_name", e.target.value)
                  }
                  error={Boolean(formErrors.full_name)}
                  helperText={formErrors.full_name || ""}
                  sx={fieldStyles}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <Typography sx={labelStyles}>Phone Number</Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="+919876543210"
                  value={formData.phone}
                  onChange={(e) => handleFieldChange("phone", e.target.value)}
                  error={Boolean(formErrors.phone)}
                  helperText={formErrors.phone || ""}
                  sx={fieldStyles}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography sx={labelStyles}>Address Line 1</Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="123 Main Street"
                  value={formData.address_line_1}
                  onChange={(e) =>
                    handleFieldChange("address_line_1", e.target.value)
                  }
                  error={Boolean(formErrors.address_line_1)}
                  helperText={formErrors.address_line_1 || ""}
                  sx={fieldStyles}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography sx={labelStyles}>
                  Address Line 2 (Optional)
                </Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Apt 4B, Floor, Building"
                  value={formData.address_line_2}
                  onChange={(e) =>
                    handleFieldChange("address_line_2", e.target.value)
                  }
                  sx={fieldStyles}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography sx={labelStyles}>Landmark (Optional)</Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Near City Park"
                  value={formData.landmark}
                  onChange={(e) => handleFieldChange("landmark", e.target.value)}
                  sx={fieldStyles}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography sx={labelStyles}>City</Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Bengaluru"
                  value={formData.city}
                  onChange={(e) => handleFieldChange("city", e.target.value)}
                  error={Boolean(formErrors.city)}
                  helperText={formErrors.city || ""}
                  sx={fieldStyles}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <Typography sx={labelStyles}>State</Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Karnataka"
                  value={formData.state}
                  onChange={(e) => handleFieldChange("state", e.target.value)}
                  error={Boolean(formErrors.state)}
                  helperText={formErrors.state || ""}
                  sx={fieldStyles}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <Typography sx={labelStyles}>Country</Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="India"
                  value={formData.country}
                  onChange={(e) => handleFieldChange("country", e.target.value)}
                  error={Boolean(formErrors.country)}
                  helperText={formErrors.country || ""}
                  sx={fieldStyles}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <Typography sx={labelStyles}>Postal Code</Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="560001"
                  value={formData.postal_code}
                  onChange={(e) =>
                    handleFieldChange("postal_code", e.target.value)
                  }
                  error={Boolean(formErrors.postal_code)}
                  helperText={formErrors.postal_code || ""}
                  sx={fieldStyles}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formData.is_default}
                      onChange={(e) =>
                        handleFieldChange("is_default", e.target.checked)
                      }
                      sx={{
                        color: PRIMARY,
                        "&.Mui-checked": { color: PRIMARY },
                      }}
                    />
                  }
                  label={
                    <Typography
                      sx={{
                        fontFamily: SOURCE_SERIF,
                        fontSize: "15px",
                        color: INK,
                      }}
                    >
                      Set as default delivery address
                    </Typography>
                  }
                />
              </Grid>
            </Grid>
          </DialogContent>

          <DialogActions
            sx={{
              px: { xs: "22px !important", sm: "32px !important" },
              pb: "24px !important",
              pt: "16px !important",
              borderTop: `1px solid ${BORDER_COLOR}`,
              gap: "12px",
            }}
          >
            <Button
              type="button"
              onClick={() => setFormOpen(false)}
              disabled={saving}
              sx={neutralButtonStyles}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving} sx={primaryButtonStyles}>
              {saving ? (
                <CircularProgress size={20} sx={{ color: "#FFFFFF" }} />
              ) : editingId ? (
                "Update Address"
              ) : (
                "Save Address"
              )}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* Single Address View Dialog */}
      <Dialog
        open={viewDialog.open}
        onClose={() =>
          setViewDialog({ open: false, loading: false, address: null })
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
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: "24px !important",
            py: "18px !important",
            borderBottom: `1px solid ${BORDER_COLOR}`,
            fontFamily: CORMORANT,
            fontSize: "24px",
            fontWeight: 500,
            color: DARK_MAROON,
          }}
        >
          Address Details
          <IconButton
            size="small"
            onClick={() =>
              setViewDialog({ open: false, loading: false, address: null })
            }
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: "24px !important" }}>
          {viewDialog.loading ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                py: "28px !important",
              }}
            >
              <CircularProgress size={26} sx={{ color: PRIMARY }} />
            </Box>
          ) : viewDialog.address ? (
            <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <Stack direction="row" spacing={1}>
                <Chip
                  label={viewDialog.address.address_type || "HOME"}
                  size="small"
                  sx={{
                    backgroundColor: SOFT_CREAM,
                    color: DARK_MAROON,
                    fontFamily: SOURCE_SERIF,
                  }}
                />
                {viewDialog.address.is_default && (
                  <Chip
                    label="Default"
                    size="small"
                    sx={{
                      backgroundColor: SOFT_ROSE,
                      color: PRIMARY,
                      fontFamily: SOURCE_SERIF,
                    }}
                  />
                )}
              </Stack>
              <Typography
                sx={{
                  fontFamily: CORMORANT,
                  fontSize: "22px",
                  fontWeight: 600,
                  color: INK,
                  mt: "8px !important",
                }}
              >
                {viewDialog.address.full_name}
              </Typography>
              <Typography
                sx={{
                  fontFamily: SOURCE_SERIF,
                  fontSize: "14px",
                  color: DARK_MAROON,
                }}
              >
                {viewDialog.address.phone}
              </Typography>
              <Typography
                sx={{
                  fontFamily: SOURCE_SERIF,
                  fontSize: "15px",
                  color: "#3F3838",
                  lineHeight: 1.65,
                }}
              >
                {viewDialog.address.address_line_1}
                {viewDialog.address.address_line_2
                  ? `, ${viewDialog.address.address_line_2}`
                  : ""}
                <br />
                {viewDialog.address.landmark ? (
                  <>
                    Landmark: {viewDialog.address.landmark}
                    <br />
                  </>
                ) : null}
                {viewDialog.address.city}, {viewDialog.address.state} -{" "}
                {viewDialog.address.postal_code}
                <br />
                {viewDialog.address.country}
              </Typography>
            </Box>
          ) : null}
        </DialogContent>
        <DialogActions
          sx={{
            px: "24px !important",
            pb: "20px !important",
            pt: "12px !important",
            borderTop: `1px solid ${BORDER_COLOR}`,
          }}
        >
          <Button
            onClick={() =>
              setViewDialog({ open: false, loading: false, address: null })
            }
            sx={primaryButtonStyles}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog.open}
        onClose={() =>
          !busyId && setDeleteDialog({ open: false, address: null })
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
          Delete Address?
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
            Are you sure you want to remove{" "}
            <strong>{deleteDialog.address?.full_name}</strong>&apos;s address in{" "}
            <strong>{deleteDialog.address?.city}</strong>? This action cannot be
            undone.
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
            disabled={Boolean(busyId)}
            onClick={() => setDeleteDialog({ open: false, address: null })}
            sx={neutralButtonStyles}
          >
            Keep Address
          </Button>
          <Button
            disabled={Boolean(busyId)}
            onClick={handleConfirmDelete}
            sx={{
              ...primaryButtonStyles,
              backgroundColor: "#991B1B",
              "&:hover": { backgroundColor: "#7F1D1D" },
            }}
          >
            {busyId ? (
              <CircularProgress size={20} sx={{ color: "#FFFFFF" }} />
            ) : (
              "Delete"
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}