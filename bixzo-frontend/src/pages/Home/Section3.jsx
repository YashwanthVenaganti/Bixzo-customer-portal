'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  Paper,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material';

import { keyframes } from '@mui/material/styles';
import AddIcon from '@mui/icons-material/Add';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { productBoxService } from '@/api/productBoxService';
import { cartService } from '@/api/cartService';
import { authService, getApiErrorMessage } from '@/api/authService';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

const COLORS = {
  bg: '#ffffff',
  maroon: '#4F1524',
  maroonText: '#7A1626',
  pillBorder: '#E6B3B8',
  plusBg: '#FDF6F0',
  exploreBg: '#F9F9F7',
  exploreBorder: '#D9D6D0',
};

const SPLASH_IMAGES = [
  '/home1.svg',
  '/home2.svg',
  '/home3.svg',
];

const CARD_IMAGE_BGS = [
  '#E9D3B0',
  '#D9D4CF',
  '#E7A9B3',
  '#EFD9B4',
  '#CFD3CE',
  '#5A3A25',
  '#9CC6EE',
  '#E8D8B8',
];

const COPIES = [0, 1, 2];

const moveRight = keyframes`
  from {
    transform: translate3d(-33.3333%, 0, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
`;

const moveLeft = keyframes`
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-33.3333%, 0, 0);
  }
`;

const TABS = [
  { label: 'Kids', category: 'kids' },
  { label: 'Healthy', category: 'healthy' },
  { label: 'Premium', category: 'premium' },
  { label: 'Normal', category: 'normal' },
];

const TAB_CATEGORY_MAP = Object.fromEntries(
  TABS.map((item) => [item.label, item.category])
);

const sectionFadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function mapBoxToCardItem(box, index, tabLabel) {
  const badge = box.isFeatured
    ? 'Best Seller'
    : box.type || tabLabel;
  const unit = box.subcategory || box.type || 'Per box';

  return {
    id: box.id,
    badge,
    price: Number.isFinite(Number(box.price)) ? Number(box.price) : 0,
    unit,
    title: box.title || box.name || 'Product Box',
    img: box.image || SPLASH_IMAGES[index % SPLASH_IMAGES.length],
    imgBg: CARD_IMAGE_BGS[index % CARD_IMAGE_BGS.length],
    imageSide: 'right',
    box,
  };
}

function ensureMarqueeItems(list, minCount = 4) {
  if (!Array.isArray(list) || list.length === 0) return [];
  if (list.length >= minCount) return list;

  const repeated = [];
  while (repeated.length < minCount) {
    repeated.push(...list);
  }
  return repeated.slice(0, minCount);
}

function splitIntoRows(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return { row1: [], row2: [] };
  }

  if (items.length === 1) {
    const padded = ensureMarqueeItems(items);
    return { row1: padded, row2: padded };
  }

  if (items.length <= 4) {
    const first = items.filter((_, idx) => idx % 2 === 0);
    const second = items.filter((_, idx) => idx % 2 === 1);
    return {
      row1: ensureMarqueeItems(first),
      row2: ensureMarqueeItems(second.length > 0 ? second : first),
    };
  }

  const mid = Math.ceil(items.length / 2);
  return {
    row1: ensureMarqueeItems(items.slice(0, mid)),
    row2: ensureMarqueeItems(items.slice(mid)),
  };
}

function ProductCard({ item, active, adding, onHover, onLeave, onAdd, onSelect }) {
  const imageLeft = item.imageSide === 'left';

  return (
    <motion.div
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      style={{
        flex: '0 0 var(--w)',
        width: 'var(--w)',
        minWidth: 'var(--w)',
        height: 'var(--h)',
      }}
    >
      <Box
        onClick={onSelect}
        sx={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: { xs: 0, md: '28px' },
          bgcolor: active ? COLORS.maroon : '#FFFFFF',
          boxShadow: active
            ? '0 18px 36px rgba(79, 21, 36, 0.22)'
            : '0 14px 40px rgba(0,0,0,0.08)',
          overflow: 'hidden',
          transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
          cursor: 'pointer',

          '&:hover': {
            backgroundColor: `${COLORS.maroon} !important`,
          },

          '&:hover .product-badge': {
            color: '#FFFFFF !important',
            borderColor: '#FFFFFF !important',
          },

          '&:hover .product-price': {
            color: '#FFFFFF !important',
          },

          '&:hover .product-unit': {
            color: 'rgba(255,255,255,0.8) !important',
          },

          '&:hover .product-title': {
            color: '#FFFFFF !important',
          },

          '&:hover .product-card-img': {
            transform: 'scale(1.06)',
          },
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: imageLeft ? 0 : 'auto',
            right: imageLeft ? 'auto' : 0,
            width: {
              xs: '42%',
              sm: '47%',
              md: '43%',
            },
            borderRadius: { xs: 0, md: '28px' },
            overflow: 'hidden',
            bgcolor: item.imgBg,
          }}
        >
          <Box
            component="img"
            className="product-card-img"
            src={item.img}
            alt={item.title}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        </Box>

        <Box
          sx={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: imageLeft
              ? { xs: '42%', sm: '47%', md: '47%' }
              : 0,
            right: imageLeft
              ? 0
              : { xs: '42%', sm: '47%', md: '47%' },
            boxSizing: 'border-box',
            px: {
              xs: '8px',
              sm: '12px',
              md: '14px',
            },
            pt: {
              xs: '8px',
              sm: '10px',
              md: '14px',
            },
            pb: {
              xs: '8px',
              sm: '10px',
              md: '14px',
            },
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            textAlign: 'left',
          }}
        >
          <Box
            component="span"
            className="product-badge"
            sx={{
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '108px !important',
              height: '22px !important',
              minWidth: '108px',
              flexShrink: 0,
              gap: '8px',
              borderRadius: { xs: 0, md: '44px' },
              border: active ? '0.5px solid #FFFFFF' : '0.5px solid #000000',
              padding: '3px 8px !important',
              color: active ? '#FFFFFF' : '#000000',
              fontFamily: 'Source Serif 4',
              fontWeight: 300,
              fontStyle: 'normal',
              fontSize: '10.5px',
              lineHeight: '100%',
              letterSpacing: '12%',
              textAlign: 'center',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              marginTop: {
                xs: '8px !important',
                md: '14px !important',
              },
              marginLeft: '16px !important',
              transition: 'color 0.3s ease, border-color 0.3s ease',
            }}
          >
            {item.badge}
          </Box>

          <Box
            sx={{
              width: '100%',
              flex: 1,
              minHeight: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              textAlign: 'left',
              marginLeft: '16px !important',
            }}
          >
            <Typography
              component="div"
              className="product-price"
              sx={{
                color: active ? '#FFFFFF' : '#2A2A2A',
                fontSize: { xs: 9, md: 13.5 },
                fontWeight: 300,
                fontFamily: 'Source Serif 4',
                fontStyle: 'normal',
                lineHeight: '100%',
                letterSpacing: '0%',
                textTransform: 'uppercase',
                textAlign: 'left',
                transition: 'color 0.3s ease',
              }}
            >
              ₹{item.price}
              <Box
                component="span"
                className="product-unit"
                sx={{
                  ml: '5px !important',
                  fontSize: { xs: 9, md: 13.5 },
                  fontWeight: 400,
                  color: active
                    ? 'rgba(255,255,255,0.8)'
                    : '#5E5E5E',
                  fontFamily: 'Source Serif 4',
                  fontStyle: 'normal',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  textTransform: 'none',
                  transition: 'color 0.3s ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Box component="span">-</Box>
                <Box component="span">{item.unit}</Box>
              </Box>
            </Typography>

            <Typography
              className="product-title"
              sx={{
                fontFamily: 'Cormorant Garamond',
                fontWeight: 500,
                fontStyle: 'normal',
                fontSize: {
                  xs: 14,
                  md: 16.5,
                },
                lineHeight: '110%',
                letterSpacing: '0%',
                textAlign: 'left',
                color: active ? '#FFFFFF' : '#2A2A2A',
                mt: '6px !important',
                pr: '12px !important',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                transition: 'color 0.3s ease',
              }}
            >
              {item.title}
            </Typography>
          </Box>

          <Box
            sx={{
              position: 'relative',
              flex: '0 0 auto',
              width: {
                xs: '130px',
                md: '146px',
              },
              height: {
                xs: '32px',
                md: '40px',
              },
              marginLeft: '16px !important',
              marginBottom: {
                xs: '8px !important',
                md: '14px !important',
              },
            }}
          >
            <motion.div
              initial={false}
              animate={{
                opacity: active ? 1 : 0,
                scale: active ? 1 : 0.92,
                x: active ? 0 : -6,
              }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                pointerEvents: active ? 'auto' : 'none',
              }}
            >
              <Button
                onClick={onAdd}
                disabled={adding}
                disableElevation
                endIcon={<AddIcon />}
                sx={{
                  width: {
                    xs: '116px !important',
                    md: '144px !important',
                  },
                  minWidth: {
                    xs: '116px !important',
                    md: '144px !important',
                  },
                  height: {
                    xs: '32px !important',
                    md: '40px !important',
                  },
                  bgcolor: '#FDF6F0 !important',
                  color: '#1E1E1E',
                  textTransform: 'none',
                  borderRadius: '44px !important',
                  px: {
                    xs: '10px',
                    md: '14px',
                  },
                  fontSize: {
                    xs: '11px',
                    md: '12.5px',
                  },
                  fontFamily: 'Alga, serif',
                  whiteSpace: 'nowrap',
                  '& .MuiButton-endIcon': {
                    marginLeft: {
                      xs: '8px !important',
                      md: '12px !important',
                    },
                  },
                  '&:hover': {
                    bgcolor: '#FDF6F0 !important',
                  },
                }}
              >
                {adding ? 'Adding...' : 'Add To Cart'}
              </Button>
            </motion.div>

            <motion.div
              initial={false}
              animate={{
                opacity: active ? 0 : 1,
                scale: active ? 0.8 : 1,
              }}
              transition={{ duration: 0.2 }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                pointerEvents: active ? 'none' : 'auto',
              }}
            >
              <IconButton
                onClick={onAdd}
                disabled={adding}
                sx={{
                  width: { xs: 22, md: 28 },
                  height: { xs: 22, md: 28 },
                  bgcolor: COLORS.plusBg,
                  color: COLORS.maroonText,
                  '&:hover': {
                    bgcolor: '#EAE4DC',
                  },
                }}
              >
                <AddIcon
                  sx={{
                    fontSize: { xs: 12, md: 16 },
                  }}
                />
              </IconButton>
            </motion.div>
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
}

export default function Section3() {
  const router = useRouter();
  const { addToCart } = useCart();

  const [tab, setTab] = useState('Kids');
  const [activeId, setActiveId] = useState(null);
  const [boxesByCategory, setBoxesByCategory] = useState({});
  const [loadingCategory, setLoadingCategory] = useState('kids');
  const [errorByCategory, setErrorByCategory] = useState({});
  const [retryToken, setRetryToken] = useState(0);
  const [addingProductId, setAddingProductId] = useState(null);
  const [cartPopup, setCartPopup] = useState({
    open: false,
    type: 'success',
    message: '',
    requiresLogin: false,
  });

  const abortControllerRef = useRef(null);
  const activeCategory = TAB_CATEGORY_MAP[tab] || 'kids';

  const fetchCategoryBoxes = useCallback(async (categorySlug, tabLabel, signal) => {
    setLoadingCategory((prev) => categorySlug || prev);
    setErrorByCategory((prev) => ({ ...prev, [categorySlug]: '' }));

    try {
      const result = await productBoxService.getProductBoxes(
        {
          category: categorySlug,
          page: 1,
          limit: 12,
        },
        { signal }
      );

      const cards = (result.items || []).map((box, idx) =>
        mapBoxToCardItem(box, idx, tabLabel)
      );

      setBoxesByCategory((prev) => ({
        ...prev,
        [categorySlug]: cards,
      }));
    } catch (err) {
      if (err?.name === 'CanceledError' || err?.code === 'ERR_CANCELED') {
        return;
      }
      setErrorByCategory((prev) => ({
        ...prev,
        [categorySlug]: getApiErrorMessage(
          err,
          `Unable to load ${tabLabel} product boxes.`
        ),
      }));
    } finally {
      setLoadingCategory((prev) => (prev === categorySlug ? null : prev));
    }
  }, []);

  useEffect(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    fetchCategoryBoxes(activeCategory, tab, controller.signal);

    return () => {
      controller.abort();
    };
  }, [activeCategory, tab, retryToken, fetchCategoryBoxes]);

  const handleTabClick = (nextTab) => {
    setActiveId(null);
    setTab(nextTab);
    if (nextTab === tab) {
      setRetryToken((prev) => prev + 1);
    }
  };

  const currentItems = boxesByCategory[activeCategory];
  const hasLoadedCurrentTab = Array.isArray(currentItems);
  const isInitialLoading =
    loadingCategory === activeCategory && !hasLoadedCurrentTab;
  const currentError = errorByCategory[activeCategory] || '';

  const { row1, row2 } = useMemo(
    () => splitIntoRows(currentItems || []),
    [currentItems]
  );

  const handleClosePopup = (_, reason) => {
    if (reason === 'clickaway') return;
    setCartPopup((prev) => ({ ...prev, open: false }));
  };

  const handleSelectProduct = (item) => {
    const product = item.box || item;
    if (typeof window !== 'undefined') {
      const selected = {
        ...product,
        category: product.category || tab,
        source: 'box',
      };
      localStorage.setItem('selectedProduct', JSON.stringify(selected));
      sessionStorage.setItem('selectedProduct', JSON.stringify(selected));
    }
    router.push(
      `/Product/${encodeURIComponent(
        item.id
      )}?source=box&category=${encodeURIComponent(activeCategory)}`
    );
  };

  const handleAdd = async (event, item) => {
    event.stopPropagation();
    const product = item.box || item;
    if (addingProductId === item.id) return;

    if (!authService.isAuthenticated()) {
      setCartPopup({
        open: true,
        type: 'error',
        message: 'Please login to add items to your cart.',
        requiresLogin: true,
      });
      return;
    }

    try {
      setAddingProductId(item.id);

      await cartService.addCartItem({
        item_type: product.item_type || 'BIXZO_PRODUCT',
        reference_id: item.id,
        quantity: 1,
      });

      addToCart(product, 1);

      setCartPopup({
        open: true,
        type: 'success',
        message: 'ADDED to cart',
        requiresLogin: false,
      });
    } catch (err) {
      setCartPopup({
        open: true,
        type: 'error',
        message: getApiErrorMessage(err, 'Failed to add item to cart.'),
        requiresLogin: err?.response?.status === 401,
      });
    } finally {
      setAddingProductId(null);
    }
  };

  const renderRow = (items, direction, duration) => (
    <Box
      sx={{
        width: '100%',
        overflow: 'hidden',
        py: '30px !important',
        my: '-30px !important',

        '&:hover .product-marquee-track': {
          animationPlayState: 'paused',
        },
      }}
    >
      <Box
        className="product-marquee-track"
        sx={{
          display: 'flex',
          width: 'max-content',
          flexWrap: 'nowrap',
          willChange: 'transform',
          animation: `${direction === 'right' ? moveRight : moveLeft
            } ${duration} linear infinite`,

          '@media (prefers-reduced-motion: reduce)': {
            animation: 'none',
          },
        }}
      >
        {COPIES.map((copy) => (
          <Stack
            key={copy}
            direction="row"
            aria-hidden={copy > 0}
            sx={{
              display: 'flex',
              flex: '0 0 auto',
              flexWrap: 'nowrap',
              columnGap: 'var(--gap) !important',
              gap: 'var(--gap) !important',
              paddingLeft: 'var(--gap) !important',
              boxSizing: 'border-box',
            }}
          >
            {items.map((item, idx) => (
              <ProductCard
                key={`${item.id}-${copy}-${idx}`}
                item={item}
                active={activeId === item.id}
                adding={addingProductId === item.id}
                onHover={() => setActiveId(item.id)}
                onLeave={() => setActiveId(null)}
                onAdd={(event) => handleAdd(event, item)}
                onSelect={() => handleSelectProduct(item)}
              />
            ))}
          </Stack>
        ))}
      </Box>
    </Box>
  );

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        width: '100%',
        minHeight: 'auto',
        height: 'auto',
        boxSizing: 'border-box',
        overflow: 'hidden',
        bgcolor: COLORS.bg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',

        pt: { xs: '48px !important', md: '64px !important' },
        pb: { xs: '48px !important', md: '64px !important' },
        mt: '0px !important',
        mb: '0px !important',

        '--w': {
          xs: '260px',
          sm: '310px',
          md: '400px',
        },

        '--h': {
          xs: '140px',
          sm: '158px',
          md: '192px',
        },

        '--gap': {
          xs: '14px',
          sm: '20px',
          md: '24px',
        },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: {
            xs: '28px !important',
            md: '40px !important',
          },
        }}
      >
        <motion.div
          variants={sectionFadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              mx: 'auto !important',
              px: '0 !important',
              m: '0 !important',
            }}
          >
            <Stack
              direction="row"
              sx={{
                justifyContent: 'center',
                alignItems: 'center',
                flexWrap: 'nowrap',
                width: 'fit-content',
                gap: {
                  xs: '6px !important',
                  md: '9px !important',
                },
                mx: 'auto !important',
                p: '0 !important',
                m: '0 !important',
              }}
            >
              {TABS.map(({ label }) => {
                const selected = tab === label;

                return (
                  <motion.div
                    key={label}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button
                      onClick={() => handleTabClick(label)}
                      aria-pressed={selected}
                      disableElevation
                      disableRipple
                      sx={{
                        flex: '0 0 auto',
                        minWidth: {
                          xs: '68px !important',
                          sm: '88px !important',
                          md: '108px !important',
                        },
                        width: {
                          xs: '68px !important',
                          sm: '88px !important',
                          md: '108px !important',
                        },
                        height: {
                          xs: '28px !important',
                          md: '32px !important',
                        },
                        minHeight: {
                          xs: '28px !important',
                          md: '32px !important',
                        },
                        p: '0 !important',
                        borderRadius: '44px !important',
                        border: '0.5px solid #4F1524 !important',
                        backgroundColor: selected
                          ? `${COLORS.maroon} !important`
                          : 'transparent !important',
                        backgroundImage: 'none !important',
                        color: selected
                          ? '#FFFFFF !important'
                          : `${COLORS.maroonText} !important`,
                        fontFamily: 'Alga, serif',
                        fontSize: {
                          xs: '11px',
                          md: '13px',
                        },
                        fontWeight: 400,
                        lineHeight: '100%',
                        textTransform: 'none',
                        whiteSpace: 'nowrap',
                        transition:
                          'background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease',

                        "&:hover, &:active, &:focus-visible, &[aria-pressed='true']":
                        {
                          backgroundColor: `${COLORS.maroon} !important`,
                          backgroundImage: 'none !important',
                          color: '#FFFFFF !important',
                          border: '0.5px solid #4F1524 !important',
                        },
                      }}
                    >
                      {label}
                    </Button>
                  </motion.div>
                );
              })}
            </Stack>
          </Box>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {isInitialLoading ? (
              <Box
                sx={{
                  minHeight: { xs: '296px', sm: '336px', md: '410px' },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CircularProgress size={32} sx={{ color: COLORS.maroon }} />
              </Box>
            ) : currentError && !hasLoadedCurrentTab ? (
              <Box
                sx={{
                  minHeight: { xs: '296px', sm: '336px', md: '410px' },
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  px: '24px',
                  textAlign: 'center',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: 'Source Serif 4',
                    fontSize: '15px',
                    color: COLORS.maroonText,
                  }}
                >
                  {currentError}
                </Typography>
                <Button
                  onClick={() => setRetryToken((prev) => prev + 1)}
                  variant="outlined"
                  sx={{
                    borderRadius: '44px',
                    borderColor: COLORS.maroon,
                    color: COLORS.maroon,
                    textTransform: 'none',
                    px: '20px',
                    '&:hover': {
                      bgcolor: COLORS.maroon,
                      color: '#FFFFFF',
                      borderColor: COLORS.maroon,
                    },
                  }}
                >
                  Retry
                </Button>
              </Box>
            ) : row1.length === 0 && row2.length === 0 ? (
              <Box
                sx={{
                  minHeight: { xs: '296px', sm: '336px', md: '410px' },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  px: '24px',
                  textAlign: 'center',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: 'Cormorant Garamond',
                    fontSize: '20px',
                    color: '#5E5E5E',
                  }}
                >
                  No {tab} product boxes available right now.
                </Typography>
              </Box>
            ) : (
              <Stack
                sx={{
                  gap: {
                    xs: '16px',
                    md: '26px',
                  },
                }}
              >
                {renderRow(row1, 'right', '45s')}
                {renderRow(row2, 'left', '45s')}
              </Stack>
            )}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            duration: 0.6,
            delay: 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99 }}
          style={{ width: '100%' }}
        >
          <Box
            sx={{
              width: '100%',
              boxSizing: 'border-box',
              px: {
                xs: '16px !important',
                sm: '24px !important',
                md: '32px !important',
              },
            }}
          >
            <Button
              component={Link}
              href="/boxes/kids"
              variant="outlined"
              fullWidth
              disableRipple={false}
              sx={{
                width: "100%",
                minWidth: 0,
                height: "54px",
                minHeight: "54px",
                px: "12px !important",
                borderRadius: "30px",
                border: "0.5px solid #8D8D8D !important",
                backgroundColor: "transparent !important",
                color: "#333333 !important",
                fontFamily: "Alga, serif !important",
                fontSize: "14px !important",
                fontWeight: "400 !important",
                lineHeight: "100%",
                whiteSpace: "normal",
                textAlign: "center",
                textTransform: "none",
                textDecoration: "none !important",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: "1 !important",
                visibility: "visible !important",
                overflowWrap: "break-word",
                transition: "all 0.3s ease",
                cursor: "pointer",
                position: "relative",
                zIndex: 2,

                "&&:hover": {
                  border: "0.5px solid #4F1524 !important",
                  backgroundColor: "#4F1524 !important",
                  color: "#FFFFFF !important",
                  boxShadow: "0px 4px 12px rgba(79,21,36,0.20)",
                },
              }}
            >
              <Box
                component="span"
                sx={{
                  color: "inherit !important",
                  fontFamily: "inherit !important",
                  fontSize: "inherit !important",
                  fontWeight: "inherit !important",
                  pointerEvents: "none",
                }}
              >
                Explore All Products
              </Box>
            </Button>
          </Box>
        </motion.div>
      </Box>

      <Snackbar
        open={Boolean(cartPopup.open)}
        autoHideDuration={3000}
        onClose={handleClosePopup}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        {cartPopup.type === 'success' ? (
          <Paper
            elevation={6}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              px: '20px !important',
              py: '12px !important',
              borderRadius: '14px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #22C55E',
              boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.14)',
            }}
          >
            <CheckCircleIcon sx={{ color: '#16A34A', fontSize: 22 }} />
            <Typography
              sx={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '17px',
                fontWeight: 600,
                color: '#1B1B1B',
                lineHeight: 1.2,
              }}
            >
              {cartPopup.message}
            </Typography>
          </Paper>
        ) : (
          <Alert
            severity="error"
            onClose={handleClosePopup}
            action={
              cartPopup.requiresLogin ? (
                <Button
                  color="inherit"
                  size="small"
                  onClick={() => router.push('/login?redirect=/')}
                >
                  Login
                </Button>
              ) : null
            }
            sx={{
              borderRadius: '12px',
              boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.14)',
            }}
          >
            {cartPopup.message}
          </Alert>
        )}
      </Snackbar>
    </Box>
  );
}