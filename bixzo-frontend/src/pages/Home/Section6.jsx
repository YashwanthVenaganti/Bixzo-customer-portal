
import { Box, Typography, Button } from "@mui/material";
import { Phone, MessageSquare, MessageCircle, Mail } from "lucide-react";

const galleryImages = [
  {
    title: "Office Meetings",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000",
    className: "office",
  },
  {
    title: "",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800",
    className: "celebration",
  },
  {
    title: "",
    image:
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800",
    className: "sports",
  },
  {
    title: "Kids Parties",
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800",
    className: "kids",
  },
  {
    title: "Festivals",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800",
    className: "festivals",
  },
  {
    title: "Return Gifts",
    image:
      "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1200",
    className: "gifts",
  },
];

export default function MadeForEveryMoment() {
  const firstRow = galleryImages.slice(0, 3);
  const secondRow = galleryImages.slice(3, 6);

  return (
    <Box
      sx={{
        width: "100%",
        height: "auto",
        minHeight: {
          xs: "100vh",
          md: "100vh",
        },
        "@supports (height: 100svh)": {
          minHeight: "100svh",
        },
        backgroundColor: "#FAFAF8",
        overflow: "hidden",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",

        pt: {
          xs: "25px !important",
          md: "32px !important",
        },
        pb: {
          xs: "25px !important",
          md: "30px !important",
        },

        "@keyframes marqueeRight": {
          from: {
            transform: "translateX(-50%)",
          },
          to: {
            transform: "translateX(0)",
          },
        },

        "@keyframes marqueeLeft": {
          from: {
            transform: "translateX(0)",
          },
          to: {
            transform: "translateX(-50%)",
          },
        },
      }}
    >
      {/* HEADING */}
      <Box
        sx={{
          textAlign: "center",
          flexShrink: 0,
          mb: {
            xs: "24px !important",
            md: "36px !important",
          },
          px: {
            xs: "12px !important",
            md: "16px !important",
          },
        }}
      >
        <Typography
          sx={{
            fontFamily: "Alga, serif",
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: {
              xs: "30px",
              sm: "48px",
              md: "74px",
            },
            lineHeight: "100%",
            letterSpacing: "0%",
            textAlign: "center",
            textTransform: "uppercase",
            color: "#650018",
          }}
        >
          MADE FOR EVERY MOMENT.
        </Typography>

        <Typography
          sx={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 300,
            fontStyle: "normal",
            fontSize: {
              xs: "12px",
              sm: "16px",
              md: "20px",
            },
            lineHeight: {
              xs: "140%",
              md: "100%",
            },
            letterSpacing: "0%",
            textAlign: "center",
            color: "#292323",
            mt: {
              xs: "8px !important",
              md: "6px !important",
            },
          }}
        >
          From a Tuesday stand-up to a Diwali evening, a BIXZO
          <br />
          box fits the occasion and lifts it a little.
        </Typography>
      </Box>

      {/* IMAGE GALLERY */}
      <Box
        sx={{
          width: "100%",
          position: "relative",
          overflow: "hidden",

          flex: "none",
          height: {
            xs: "auto",
            md: "650px",
          },
          minHeight: {
            xs: "auto",
            md: "650px",
          },

          display: "flex",

          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            zIndex: 2,
            pointerEvents: "none",
            background:
              "linear-gradient(90.04deg, #F5F5F1 0.89%, rgba(255, 255, 255, 0) 5.02%, rgba(255, 255, 255, 0) 94.66%, #F5F5F1 98.48%)",
          },

          "&:hover .marquee-track": {
            animationPlayState: "paused",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: {
              xs: "10px",
              md: "11px",
            },
            width: "100%",
            flex: 1,
            minHeight: {
              md: 0,
            },
          }}
        >
          {/* FIRST ROW - MOVES RIGHT */}
          <Box
            sx={{
              display: "flex",
              width: "200%",
              flex: {
                xs: "none",
                md: 1,
              },
              minHeight: {
                md: 0,
              },
              animation: "marqueeRight 22s linear infinite",
              willChange: "transform",
            }}
            className="marquee-track"
          >
            {[...firstRow, ...firstRow].map((item, index) => (
              <Box
                key={`${item.className}-${index}`}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "46.6fr 26.9fr 23.9fr",
                  gap: {
                    xs: "6px",
                    md: "9px",
                  },
                  width: "50%",
                  flexShrink: 0,
                  height: {
                    xs: "180px",
                    sm: "228px",
                    md: "100%",
                  },
                  pr: {
                    xs: "6px !important",
                    md: "9px !important",
                  },
                }}
              >
                {firstRow.map((card) => (
                  <GalleryCard key={card.className} item={card} />
                ))}
              </Box>
            ))}
          </Box>

          {/* SECOND ROW - MOVES LEFT */}
          <Box
            sx={{
              display: "flex",
              width: "200%",
              flex: {
                xs: "none",
                md: 1,
              },
              minHeight: {
                md: 0,
              },
              animation: "marqueeLeft 22s linear infinite",
              willChange: "transform",
            }}
            className="marquee-track"
          >
            {[...secondRow, ...secondRow].map((item, index) => (
              <Box
                key={`${item.className}-${index}`}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "18.7fr 26.8fr 52.3fr",
                  gap: {
                    xs: "6px",
                    md: "9px",
                  },
                  width: "50%",
                  flexShrink: 0,
                  height: {
                    xs: "204px",
                    sm: "240px",
                    md: "100%",
                  },
                  pr: {
                    xs: "6px !important",
                    md: "9px !important",
                  },
                }}
              >
                {secondRow.map((card) => (
                  <GalleryCard key={card.className} item={card} />
                ))}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* BOTTOM BUTTONS */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          flexShrink: 0,
          gap: {
            xs: "10px",
            md: "8px",
          },
          mt: {
            xs: "25px !important",
            md: "48px !important",
          },
          px: {
            xs: "12px !important",
            md: "16px !important",
          },
          mb: {
            xs: "25px !important",
            md: "48px !important",
          },
        }}
      >
        <ContactButton
          icon={<Phone size={12} />}
          label="Call Us Now"
        />

        <ContactButton
          icon={<Mail size={16} />}
          label="Send Enquiry Form"
          primary
        />

        <ContactButton
          icon={<WhatsAppIcon size={12} />}
          label="Whatsapp Us"
          whatsapp
        />
      </Box>
    </Box>
  );
}

function GalleryCard({ item }) {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        borderRadius: {
          xs: "0px",
          md: "24px",
        },
        backgroundColor: "#ddd",
      }}
    >
      <Box
        component="img"
        src={item.image}
        alt={item.title || "Celebration moment"}
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          borderRadius: {
            xs: "0px",
            md: "24px",
          },
        }}
      />

      {item.title && (
        <>
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, transparent 45%, rgba(0,0,0,0.45) 100%)",
            }}
          />

          <Typography
            sx={{
              position: "absolute",
              bottom: {
                xs: "8px",
                md: "12px",
              },
              left: "0",
              width: "100%",
              textAlign: "center",
              fontFamily: "Alga, serif",
              fontSize: {
                xs: "10px",
                md: "20px",
              },
              fontWeight: 400,
              color: "#FFFFFF",
              zIndex: 1,
            }}
          >
            {item.title}
          </Typography>
        </>
      )}
    </Box>
  );
}

function ContactButton({ icon, label, primary, whatsapp }) {
  return (
    <Button
      startIcon={
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: whatsapp
              ? "#25D366"
              : primary
                ? "#FFFFFF"
                : "#292323",
            "& svg": {
              width: "17px",
              height: "17px",
              display: "block",
            },
          }}
        >
          {icon}
        </Box>
      }
      sx={{
        width: {
          xs: "100%",
          sm: "220px",
          md: "261px",
        },
        minWidth: {
          xs: "0",
          sm: "220px",
          md: "261px",
        },
        maxWidth: {
          xs: "320px",
          sm: "220px",
          md: "261px",
        },
        height: {
          xs: "50px",
          md: "62px",
        },
        px: {
          xs: "10px !important",
          md: "14px !important",
        },
        borderRadius: "88px",
        border: primary
          ? "0.5px solid #650018"
          : "0.5px solid #D7D7D7",
        backgroundColor: primary ? "#650018" : "transparent",
        color: primary ? "#FFFFFF" : "#292323",
        fontFamily: "Alga, serif",
        fontSize: {
          xs: "13px",
          md: "14px",
        },
        fontWeight: 400,
        textTransform: "none",
        boxShadow: "none",
        whiteSpace: "nowrap",

        "& .MuiButton-startIcon": {
          marginLeft: "0 !important",
          marginRight: "6px !important",
          display: "flex",
          alignItems: "center",
        },

        "&:hover": {
          backgroundColor: primary ? "#650018" : "#F0F0ED",
          boxShadow: "none",
        },
      }}
    >
      {label}
    </Button>
  );
}


function WhatsAppIcon() {
  return (
    <svg
      width="40px"
      height="40px"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16.004 3.2C8.938 3.2 3.2 8.936 3.2 16.002c0 2.256.59 4.458 1.71 6.4L3.09 28.8l6.582-1.726a12.75 12.75 0 0 0 6.332 1.678h.006c7.064 0 12.79-5.736 12.79-12.802 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2Z"
        fill="#25D366"
      />
      <path
        d="M22.248 19.376c-.342-.172-2.024-.998-2.338-1.112-.314-.114-.542-.172-.77.172-.228.342-.884 1.112-1.084 1.34-.2.228-.4.256-.742.086-.342-.172-1.444-.532-2.75-1.698-1.016-.906-1.702-2.026-1.902-2.368-.2-.342-.022-.528.15-.698.154-.154.342-.4.514-.6.172-.2.228-.342.342-.57.114-.228.058-.428-.028-.6-.086-.172-.77-1.854-1.056-2.538-.278-.666-.56-.576-.77-.586-.2-.01-.428-.012-.656-.012-.228 0-.6.086-.914.428-.314.342-1.198 1.17-1.198 2.854 0 1.684 1.226 3.31 1.398 3.538.172.228 2.414 3.686 5.848 5.168.816.352 1.454.562 1.95.72.82.26 1.566.224 2.156.136.658-.098 2.024-.828 2.31-1.626.286-.8.286-1.484.2-1.626-.086-.142-.314-.228-.656-.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}