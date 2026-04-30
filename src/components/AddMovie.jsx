import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Stack,
} from "@mui/material";

import MovieIcon from "@mui/icons-material/Movie";
import StarIcon from "@mui/icons-material/Star";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ImageIcon from "@mui/icons-material/Image";

const AddMovie = ({ addMovieFun }) => {
  const [movie, setMovie] = useState({
    title: "",
    rate: "",
    image: "",
    year: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovie({ ...movie, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!movie.title || !movie.rate) return;
    addMovieFun(movie);
    setMovie({ title: "", rate: "", image: "", year: "" });
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
      }}
    >
      <Paper
        elevation={10}
        sx={{
          width: "100%",
          maxWidth: 450,
          p: { xs: 3, sm: 4 },
          borderRadius: 4,
          background: "linear-gradient(145deg, #1e1e1e, #2a2a2a)",
          color: "white",
        }}
      >
        <Stack spacing={2}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: "bold",
              fontSize: 10,
              textAlign: "center",
              mb: 1,
            }}
          >
            Add Movie Details
          </Typography>

          <TextField
            name="title"
            value={movie.title}
            onChange={handleChange}
            fullWidth
            label="Movie Title"
            variant="outlined"
          />

          <TextField
            name="rate"
            value={movie.rate}
            onChange={handleChange}
            fullWidth
            label="Rating"
            type="number"
            InputProps={{
              startAdornment: <StarIcon sx={{ mr: 1, color: "#ffb347" }} />,
            }}
          />

          <TextField
            name="year"
            value={movie.year}
            onChange={handleChange}
            fullWidth
            label="Year"
            InputProps={{
              startAdornment: (
                <CalendarMonthIcon sx={{ mr: 1, color: "#aaa" }} />
              ),
            }}
          />

          <TextField
            name="image"
            value={movie.image}
            onChange={handleChange}
            fullWidth
            label="Image URL"
            InputProps={{
              startAdornment: <ImageIcon sx={{ mr: 1, color: "#aaa" }} />,
            }}
          />

          <Button
            onClick={handleSubmit}
            fullWidth
            variant="contained"
            sx={{
              mt: 1,
              py: 1.2,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: "bold",
              background: "linear-gradient(90deg, #ff4b2b, #ff416c)",
            }}
          >
            Add Movie
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};

export default AddMovie;
