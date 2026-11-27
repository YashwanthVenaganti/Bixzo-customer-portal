'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

import {
  Box,
  Button,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';

import { keyframes } from '@mui/material/styles';
import AddIcon from '@mui/icons-material/Add';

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

const ROW_1 = [
  {
    id: 'chips',
    badge: 'Best Seller',
    price: 59,
    unit: 'Per pack',
    title: 'Masala Chips',
    img: SPLASH_IMAGES[0],
    imgBg: '#E9D3B0',
    imageSide: 'right',
  },
  {
    id: 'cookies',
    badge: 'Best Seller',
    price: 89,
    unit: 'Per pack',
    title: 'Choco Chip Cookie Trio',
    img: SPLASH_IMAGES[1],
    imgBg: '#D9D4CF',
    imageSide: 'right',
  },
  {
    id: 'gummy',
    badge: 'Kids Favorite',
    price: 69,
    unit: 'Per cup',
    title: 'Fruit Gummy Bears',
    img: SPLASH_IMAGES[2],
    imgBg: '#E7A9B3',
    imageSide: 'right',
  },
  {
    id: 'butter',
    badge: 'Filling Fast',
    price: 49,
    unit: 'Per cup',
    title: 'Butter Focaccia Bites',
    img: SPLASH_IMAGES[0],
    imgBg: '#EFD9B4',
    imageSide: 'right',
  },
];

const ROW_2 = [
  {
    id: 'fish',
    badge: 'Best Seller',
    price: 59,
    unit: 'Per pack',
    title: 'Fish Cheese Crackers',
    img: SPLASH_IMAGES[1],
    imgBg: '#CFD3CE',
    imageSide: 'right',
  },
  {
    id: 'popcorn',
    badge: 'Filling Fast',
    price: 49,
    unit: 'Per cup',
    title: 'Butter Popcorn Cup',
    img: SPLASH_IMAGES[2],
    imgBg: '#5A3A25',
    imageSide: 'right',
  },
  {
    id: 'biscuits',
    badge: 'Healthy',
    price: 49,
    unit: 'Per cup',
    title: 'Grain Biscuits',
    img: SPLASH_IMAGES[0],
    imgBg: '#9CC6EE',
    imageSide: 'right',
  },
  {
    id: 'oats',
    badge: 'Healthy',
    price: 59,
    unit: 'Per cup',
    title: 'Oat Cookies',
    img: SPLASH_IMAGES[1],
    imgBg: '#E8D8B8',
    imageSide: 'right',
  },
];

const TABS = ['Kids', 'Healthy', 'Premium', 'Normal'];

const PRODUCTS_BY_TAB = {
  Kids: { row1: ROW_1, row2: ROW_2 },
  Healthy: { row1: ROW_1, row2: ROW_2 },
  Premium: { row1: ROW_1, row2: ROW_2 },
  Normal: { row1: ROW_1, row2: ROW_2 },
};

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

function ProductCard({ item, active, onHover, onLeave, onAdd }) {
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
        {/* Product image */}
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

        {/* Product information */}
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
          {/* Badge */}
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
              padding: '3px !important',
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
                <Box component="span">
                  {item.unit} · Minimum 10 cups
                </Box>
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
                lineHeight: '100%',
                letterSpacing: '0%',
                textAlign: 'left',
                color: active ? '#FFFFFF' : '#2A2A2A',
                mt: '6px !important',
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
            {/* Add To Cart button: slides & fades in on hover */}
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
                Add To Cart
              </Button>
            </motion.div>

            {/* Default plus button */}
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
  const [tab, setTab] = useState('Kids');
  const [activeId, setActiveId] = useState(null);

  const { row1, row2 } = PRODUCTS_BY_TAB[tab];

  const handleAdd = (item) => {
    console.log('Add to cart:', item);
  };

  const renderRow = (items, direction, duration) => (
    <Box
      sx={{
        width: '100%',
        overflow: 'hidden',
        py: '30px !important',
        my: '-30px !important',

        // Pause the moving row while the pointer is over it.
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
            {items.map((item) => (
              <ProductCard
                key={`${item.id}-${copy}`}
                item={item}
                active={activeId === item.id}
                onHover={() => setActiveId(item.id)}
                onLeave={() => setActiveId(null)}
                onAdd={() => handleAdd(item)}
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
        {/* Tabs with smooth entrance and spring press */}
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
              justifyContent="center"
              alignItems="center"
              flexWrap="nowrap"
              sx={{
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
              {TABS.map((t) => {
                const selected = tab === t;

                return (
                  <motion.div
                    key={t}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button
                      onClick={() => setTab(t)}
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
                      {t}
                    </Button>
                  </motion.div>
                );
              })}
            </Stack>
          </Box>
        </motion.div>

        {/* Product rows with crossfade transition on tab switch */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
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
          </motion.div>
        </AnimatePresence>

        {/* Explore all products */}
        {/* Explore all products */}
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
          style={{ width: "100%" }}
        >
          <Box
            sx={{
              width: "100%",
              boxSizing: "border-box",
              px: {
                xs: "16px !important",
                sm: "24px !important",
                md: "32px !important",
              },
            }}
          >
            <Button
              href="/boxes"
              variant="outlined"
              fullWidth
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
                }}
              >
                Explore All Products
              </Box>
            </Button>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}