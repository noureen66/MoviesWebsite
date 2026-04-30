// export default Details;
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  Box,
  Typography,
  Card,
  CardMedia,
  Stack,
  CircularProgress,
} from "@mui/material";

function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3001/movies/${id}`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [id]);

  if (!movie)
    return (
      <Stack alignItems="center" justifyContent="center" sx={{ mt: 10 }}>
        <CircularProgress color="error" />
        <Typography sx={{ mt: 2, color: "#aaa" }}>Loading movie...</Typography>
      </Stack>
    );

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        mt: 6,
        px: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: 700,
          width: "100%",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 3,
          p: 3,
          borderRadius: 4,
          background: "linear-gradient(135deg, #0f0f0f, #1c1c1c)",
          boxShadow: "0 15px 35px rgba(0,0,0,0.7)",
          minHeight: "100vh",
          px: 2,
          py: 4,
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <CardMedia
          component="img"
          image={movie.image || "https://placehold.co/300x400"}
          sx={{
            width: { xs: "100%", sm: "80%", md: 280 },
            height: { xs: 300, sm: 350, md: 400 },
            mx: { xs: "auto", md: 0 },
            objectFit: "contain",
            borderRadius: 3,
            backgroundColor: "#000",
          }}
        />

        <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              mb: 1,
              lineHeight: 1.3,
              color: "white",
            }}
          >
            {movie.title}
          </Typography>

          <Typography sx={{ color: "#aaa", mb: 1 }}>📅 {movie.year}</Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#ccc",
              mb: 3,
              lineHeight: 1.7,
            }}
          >
            {movie.description}
          </Typography>

          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              px: 2,
              py: 1,
              borderRadius: 2,
              background: "linear-gradient(90deg, #ffb347, #ffcc33)",
              color: "#000",
              fontWeight: "bold",
              width: "fit-content",
            }}
          >
            ⭐ {movie.rating}
          </Box>
        </Box>
      </Card>
    </Box>
  );
}

export default Details;
