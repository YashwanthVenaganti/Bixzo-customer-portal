
'use client';

import { useState } from 'react';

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
  bg: '#F9F9F7',
  maroon: '#5C0013',
  maroonText: '#7A1626',
  pillBorder: '#E6B3B8',
  plusBg: '#F3F3EF',
  exploreBg: '#F9F9F7',
  exploreBorder: '#D9D6D0',
};

const FLOWER_BG = '/flower-design.svg';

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

function ProductCard({ item, active, onHover, onLeave, onAdd }) {
  const imageLeft = item.imageSide === 'left';

  return (
    <Box
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      sx={{
        position: 'relative',
        flex: '0 0 var(--w)',
        width: 'var(--w)',
        minWidth: 'var(--w)',
        height: 'var(--h)',
        borderRadius: { xs: 0, md: '44px' },
        bgcolor: active ? COLORS.maroon : '#FFFFFF',
        boxShadow: active
          ? 'none'
          : '0 14px 40px rgba(0,0,0,0.08)',
        overflow: 'hidden',
        transition: 'background-color .3s ease',
        cursor: 'pointer',

        '&:hover': {
          backgroundColor: `${COLORS.maroon} !important`,
          boxShadow: 'none',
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
          borderRadius: { xs: 0, md: '44px' },
          overflow: 'hidden',
          bgcolor: item.imgBg,
        }}
      >
        <Box
          component="img"
          src={item.img}
          alt={item.title}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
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
            sm: '14px',
            md: '20px',
          },
          pt: {
            xs: '10px',
            sm: '16px',
            md: '20px',
          },
          pb: {
            xs: '10px',
            sm: '14px',
            md: '20px',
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
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "110px !important",
            height: "24px !important",
            minWidth: "110px",
            flexShrink: 0,
            gap: "10px",
            borderRadius: { xs: 0, md: "44px" },
            border: "0.5px solid #000000",
            padding: "4px !important",
            color: active ? "#FFFFFF" : "#000000",

            fontFamily: "Delight, sans-serif",
            fontWeight: 300,
            fontStyle: "normal",
            fontSize: "12px",
            lineHeight: "100%",
            letterSpacing: "15%",
            textAlign: "center",
            textTransform: "uppercase",

            whiteSpace: "nowrap",
            marginTop: {
              xs: "12px !important",
              md: "20px !important",
            },
            marginLeft: "20px !important",
            transition: "color .3s ease, border-color .3s ease",
          }}
        >
          {item.badge}
        </Box>

        {/* Price and title */}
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
            marginLeft: '20px !important',
          }}
        >
          <Typography
            component="div"
            className="product-price"
            sx={{
              color: active ? "#FFFFFF" : "#2A2A2A",
              fontSize: { xs: 14, md: 20 },
              fontWeight: 300,
              fontFamily: "Montserrat, sans-serif",
              fontStyle: "normal",
              lineHeight: "100%",
              letterSpacing: "0%",
              textTransform: "uppercase",
              textAlign: "left",
              transition: "color .3s ease",
            }}
          >
            ₹{item.price}

            <Box
              component="span"
              className="product-unit"
              sx={{
                ml: "5px !important",
                fontSize: { xs: 9, md: 14 },
                fontWeight: 400,
                color: active
                  ? "rgba(255,255,255,0.8)"
                  : "#5E5E5E",
                fontFamily: "Montserrat, sans-serif",
                fontStyle: "normal",
                lineHeight: "100%",
                letterSpacing: "0%",
                textTransform: "none",
                transition: "color .3s ease",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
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
              fontFamily: 'Alga, serif',
              fontWeight: 400,
              fontStyle: 'normal',
              fontSize: {
                xs: 17,
                md: 24,
              },
              lineHeight: '100%',
              letterSpacing: '0%',
              textAlign: 'left',
              color: active ? '#FFFFFF' : '#2A2A2A',
              mt: '8px !important',
              transition: 'color .3s ease',
            }}
          >
            {item.title}
          </Typography>
        </Box>

        {/* Fixed action area: prevents content from shaking */}
        <Box
          sx={{
            position: 'relative',
            flex: '0 0 auto',
            width: {
              xs: '162px',
              md: '162px',
            },
            height: {
              xs: '36px',
              md: '48px',
            },
            marginLeft: '20px !important',
            marginBottom: {
              xs: '10px !important',
              md: '20px !important',
            },
          }}
        >
          {/* Add To Cart button: visible on hover */}
          <Button
            onClick={onAdd}
            disableElevation
            endIcon={<AddIcon />}
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: {
                xs: '125px !important',
                md: '162px !important',
              },
              minWidth: {
                xs: '125px !important',
                md: '162px !important',
              },
              height: {
                xs: '36px !important',
                md: '48px !important',
              },
              bgcolor: '#fff',
              color: '#1E1E1E',
              textTransform: 'none',
              borderRadius: '44px !important',
              px: {
                xs: '10px',
                md: '18px',
              },
              fontSize: {
                xs: '12px',
                md: '14px',
              },
              fontFamily: 'Alga, serif',
              whiteSpace: 'nowrap',
              opacity: active ? 1 : 0,
              visibility: active ? 'visible' : 'hidden',
              pointerEvents: active ? 'auto' : 'none',
              transition: 'opacity .2s ease, visibility .2s ease',
              '& .MuiButton-endIcon': {
                marginLeft: {
                  xs: "12px !important",
                  md: "20px !important",
                },



              },
              '&:hover': {
                bgcolor: '#fff',
              },
            }}
          >
            Add To Cart
          </Button>


          <IconButton
            onClick={onAdd}
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: { xs: 24, md: 32 },
              height: { xs: 24, md: 32 },
              bgcolor: COLORS.plusBg,
              color: COLORS.maroonText,
              opacity: active ? 0 : 1,
              visibility: active ? 'hidden' : 'visible',
              pointerEvents: active ? 'none' : 'auto',
              transition: 'opacity .2s ease, visibility .2s ease',
              '&:hover': {
                bgcolor: '#EAE4DC',
              },
            }}
          >
            <AddIcon
              sx={{
                fontSize: { xs: 13, md: 18 },
              }}
            />
          </IconButton>
        </Box>
      </Box>
    </Box>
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
        mt: '30px !important',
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
        minHeight: '100vh',
        minHeight: '100svh',
        height: 'auto',
        boxSizing: 'border-box',
        overflow: 'hidden',
        bgcolor: COLORS.bg,

        display: 'flex',
        flexDirection: 'column',

        '--w': {
          xs: '300px',
          sm: '350px',
          md: '480px',
        },

        '--h': {
          xs: '160px',
          sm: '175px',
          md: '230px',
        },

        '--gap': {
          xs: '16px',
          sm: '24px',
          md: '30px',
        },

        pt: {
          xs: '35px !important',
          sm: '45px !important',
          md: '55px !important',
        },

        pb: {
          xs: '40px !important',
          sm: '50px !important',
          md: '65px !important',
        },

        mt: '20px !important',
      }}
    >
      {/* Background flower */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          top: { xs: -60, md: -350 },
          left: { xs: -120, md: -10 },
          width: { xs: 320, md: 620 },
          height: { xs: 320, md: 620 },
          backgroundImage: `url("${FLOWER_BG}")`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'contain',
          backgroundPosition: 'top left',
          opacity: 0.7,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
        }}
      >
        {/* Tabs */}
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            mx: 'auto !important',
            px: '0 !important',
            mt: '40px !important',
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
              mb: '20px !important',
            }}
          >
            {TABS.map((t) => {
              const selected = tab === t;

              return (
                <Button
                  key={t}
                  onClick={() => setTab(t)}
                  disableElevation
                  disableRipple
                  sx={{
                    flex: '0 0 auto',
                    minWidth: {
                      xs: '72px !important',
                      sm: '100px !important',
                      md: '132px !important',
                    },
                    width: {
                      xs: '72px !important',
                      sm: '100px !important',
                      md: '132px !important',
                    },
                    height: {
                      xs: '30px !important',
                      md: '35px !important',
                    },
                    minHeight: {
                      xs: '30px !important',
                      md: '35px !important',
                    },
                    p: '0 !important',
                    borderRadius: '44px !important',
                    border: `1px solid ${selected
                      ? COLORS.maroon
                      : COLORS.pillBorder
                      }`,
                    bgcolor: selected
                      ? COLORS.maroon
                      : 'transparent',
                    color: selected
                      ? '#FFFFFF'
                      : COLORS.maroonText,
                    fontFamily: 'Alga, serif',
                    fontSize: {
                      xs: '11px',
                      md: '14px',
                    },
                    fontWeight: 400,
                    lineHeight: '100%',
                    textTransform: 'none',
                    whiteSpace: 'nowrap',
                    '&:hover': {
                      bgcolor: selected
                        ? COLORS.maroon
                        : 'rgba(92,0,19,0.04)',
                    },
                  }}
                >
                  {t}
                </Button>
              );
            })}
          </Stack>
        </Box>

        {/* Product rows */}
        <Stack
          sx={{
            mt: {
              xs: '28px !important',
              md: '55px !important',
            },
            gap: {
              xs: '20px',
              md: '40px',
            },
          }}
        >
          {renderRow(row1, 'right', '45s')}
          {renderRow(row2, 'left', '45s')}
        </Stack>

        {/* Explore all products */}
        <Box
          sx={{
            px: {
              xs: 2,
              md: '54px !important',
            },
            mt: {
              xs: '32px !important',
              md: '65px !important',
            },
            mb: {
              xs: '20px !important',
              md: '40px !important',
            },
          }}
        >
          <Button
            fullWidth
            disableElevation
            sx={{
              height: {
                xs: 38,
                md: 52,
              },
              borderRadius: '999px',
              bgcolor: COLORS.exploreBg,
              border: `1px solid ${COLORS.exploreBorder}`,
              color: '#2A2A2A',
              textTransform: 'none',
              fontSize: {
                xs: 12,
                md: 16,
              },
              fontFamily: 'Alga, serif',
              '&:hover': {
                bgcolor: '#F0EDE8',
              },
            }}
          >
            Explore All Products
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
