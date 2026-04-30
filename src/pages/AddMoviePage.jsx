import { useContext, useState } from "react";
import { MoviesContext } from "../contexts/MoviesContext";
import AddMovie from "../components/AddMovie";
import { useNavigate } from "react-router-dom";

import { Box, Paper, Typography, Alert, Fade } from "@mui/material";

import MovieCreationIcon from "@mui/icons-material/MovieCreation";

function AddMoviePage() {
  const { addMovie } = useContext(MoviesContext);
  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  const handleAdd = async (movie) => {
    await addMovie(movie);
    setMessage("Successfully Added");

    setTimeout(() => {
      setMessage("");
      navigate("/");
    }, 1200);
  };

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 4, md: 6 },
        boxSizing: "border-box",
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
          textAlign: "center",
          boxSizing: "border-box",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: "bold",
            mb: 2,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 1,
            fontSize: { xs: 20, sm: 24 },
          }}
        >
          <MovieCreationIcon />
          Add New Movie
        </Typography>

        <Fade in={!!message}>
          <div>
            {message && (
              <Alert
                severity="success"
                sx={{
                  mb: 2,
                  backgroundColor: "#0f5132",
                  color: "#d1e7dd",
                }}
              >
                {message}
              </Alert>
            )}
          </div>
        </Fade>

        <AddMovie addMovieFun={handleAdd} />
      </Paper>
    </Box>
  );
}

export default AddMoviePage;
