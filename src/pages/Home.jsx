import { useEffect } from "react";
import MovieCard from "../components/MovieCard";

import { useDispatch, useSelector } from "react-redux";
import { fetchMovies } from "../redux/slices/moviesSlice";

import {
  Box,
  Typography,
  Container,
  Grid,
  CircularProgress,
  Stack,
} from "@mui/material";

function Home() {
  const dispatch = useDispatch();

  const movies = useSelector((state) => state.movies.movies);
  const isLoading = useSelector((state) => state.movies.isLoading);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        py: 5,
        px: 2,
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          px: { xs: 1, sm: 2, md: 3 },
        }}
      >
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            color: "white",
            fontWeight: "bold",
            letterSpacing: 2,
            mb: 5,
          }}
        >
          🎬 Movies Collection
        </Typography>

        {isLoading ? (
          <Stack sx={{ mt: 10 }}>
            <CircularProgress color="error" />
            <Typography sx={{ mt: 2, color: "#aaa" }}>
              Loading movies...
            </Typography>
          </Stack>
        ) : (
          <Grid container spacing={3} justifyContent="center">
            {movies.map((m) => (
              <Grid
                item
                xs={6}
                sm={6}
                md={4}
                lg={3}
                key={m.id}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <MovieCard movie={m} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}

export default Home;
