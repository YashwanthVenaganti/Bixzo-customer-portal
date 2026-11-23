import { Box } from "@mui/material";
import CitySelectorModal from "@/pages/CitySelector";
import Section1 from "./Section1";
import Section10 from "./Section10";
import Section11 from "./Section11";
import CollectionsPage from "./Section2";
import Section3 from "./Section3";
import Section4 from "./Section4";
import Section5 from "./Section5";
import MadeForEveryMoment from "./Section6";
import Section7 from "./Section7";
import Section8 from "./Section8";
import Section9 from "./Section9";

export default function HomePage() {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#FFFFFF",
      }}
    >
      <CitySelectorModal />
      <Section1 />
      <CollectionsPage />
      <Section3 />
      <Section4 />
      <Section5 />
      <MadeForEveryMoment />
      <Section7 />
      <Section8 />
      <Section9 />
      <Section10 />
      <Section11 />
    </Box>
  );
}