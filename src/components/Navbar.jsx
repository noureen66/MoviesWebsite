import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import { AppBar, Toolbar, Button, Box, Badge } from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import AddIcon from "@mui/icons-material/Add";
import FavoriteIcon from "@mui/icons-material/Favorite";

function Navbar() {
  const count = useSelector(
    (state) => state.movies.movies.filter((m) => m.isFavorite).length,
  );

  return (
    <AppBar
      position="sticky"
      elevation={8}
      sx={{
        background: "linear-gradient(90deg, #111, #1f1f1f)",
        backdropFilter: "blur(10px)",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: { xs: 1, sm: 2 },
        }}
      >
        <Button component={Link} to="/" startIcon={<HomeIcon />} sx={navStyle}>
          Home
        </Button>

        <Button
          component={Link}
          to="/about"
          startIcon={<InfoIcon />}
          sx={navStyle}
        >
          About
        </Button>

        <Button
          component={Link}
          to="/contact"
          startIcon={<ContactMailIcon />}
          sx={navStyle}
        >
          Contact Us
        </Button>

        <Button
          component={Link}
          to="/add"
          startIcon={<AddIcon />}
          sx={navStyle}
        >
          Add Movie
        </Button>

        <Button
          component={Link}
          to="/favorites"
          startIcon={<FavoriteIcon />}
          sx={{
            ...navStyle,
            position: "relative",
          }}
        >
          Favorites
          <Badge badgeContent={count} color="error" sx={{ ml: 1 }} />
        </Button>
      </Toolbar>
    </AppBar>
  );
}

const navStyle = {
  color: "white",
  fontWeight: "bold",
  textTransform: "none",
  borderRadius: 2,
  px: 1.5,
  py: 0.8,
  "&:hover": {
    backgroundColor: "#ff4c4c",
  },
};

export default Navbar;
