import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function MainLayout() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: `
  radial-gradient(circle at 20% 0%, #2f2f2f, transparent 60%),
  radial-gradient(circle at 80% 0%, #1f1f1f, transparent 60%),
  #0a0a0a
`,
        color: "white",
      }}
    >
      <Navbar />

      <Box sx={{ flex: 1 }}>
        <Outlet />
      </Box>
      <Footer />
    </Box>
  );
}

export default MainLayout;
