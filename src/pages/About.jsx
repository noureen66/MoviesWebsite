import {
  Box,
  Typography,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import MovieIcon from "@mui/icons-material/Movie";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteIcon from "@mui/icons-material/Favorite";
import DeleteIcon from "@mui/icons-material/Delete";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

function About() {
  return (
    <Box
      sx={{
        minHeight: "100dvh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 4, md: 6 },
        boxSizing: "border-box",
        overflowX: "hidden",
      }}
    >
      <Paper
        elevation={10}
        sx={{
          width: "100%",
          maxWidth: 750,
          p: { xs: 3, sm: 4, md: 5 },
          borderRadius: 4,
          background: "linear-gradient(145deg, #1e1e1e, #2a2a2a)",
          color: "white",
          boxSizing: "border-box",
        }}
      >
        {/* TITLE */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            mb: 2,
            textAlign: "center",
            fontSize: { xs: 22, sm: 28, md: 34 },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
          }}
        >
          <MovieIcon /> About This App
        </Typography>

        {/* DESCRIPTION */}
        <Typography
          sx={{
            color: "#ccc",
            lineHeight: 1.8,
            fontSize: { xs: 14, sm: 15, md: 16 },
            textAlign: "center",
          }}
        >
          This app helps you explore movies easily in one place.
        </Typography>

        <Divider sx={{ my: 3, backgroundColor: "#333" }} />

        {/* FEATURES */}
        <Typography
          variant="h6"
          sx={{ mb: 1, display: "flex", alignItems: "center", gap: 1 }}
        >
          <InfoOutlinedIcon fontSize="small" />
          What you can do here:
        </Typography>

        <List sx={{ color: "#bbb" }}>
          <ListItem>
            <ListItemIcon sx={{ color: "#aaa" }}>
              <SearchIcon />
            </ListItemIcon>
            <ListItemText primary="Explore movies easily" />
          </ListItem>

          <ListItem>
            <ListItemIcon sx={{ color: "#aaa" }}>
              <MovieIcon />
            </ListItemIcon>
            <ListItemText primary="View movie details" />
          </ListItem>

          <ListItem>
            <ListItemIcon sx={{ color: "#ff4d4d" }}>
              <FavoriteIcon />
            </ListItemIcon>
            <ListItemText primary="Save favorites" />
          </ListItem>

          <ListItem>
            <ListItemIcon sx={{ color: "#aaa" }}>
              <DeleteIcon />
            </ListItemIcon>
            <ListItemText primary="Delete movies" />
          </ListItem>
        </List>

        <Typography
          sx={{
            mt: 3,
            textAlign: "center",
            fontSize: 13,
            color: "#aaa",
          }}
        >
          Enjoy discovering movies
        </Typography>
      </Paper>
    </Box>
  );
}

export default About;
