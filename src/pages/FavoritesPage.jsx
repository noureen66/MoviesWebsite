// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchMovies, toggleFavorite } from "../redux/slices/moviesSlice.js";

// function FavoritesPage() {
//   const dispatch = useDispatch();

//   const { movies, isLoading } = useSelector((state) => state.movies);

//   useEffect(() => {
//     dispatch(fetchMovies());
//   }, [dispatch]);

//   const favMovies = movies.filter((m) => m.isFavorite);

//   if (isLoading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

//   return (
//     <div
//       style={{
//         padding: 30,
//         minHeight: "90vh",
//         background: "linear-gradient(180deg, #0f0f0f, #1a1a1a)",
//       }}
//     >
//       <h1 style={{ color: "white", textAlign: "center", marginBottom: 30 }}>
//         ❤️ My Favorite Movies
//       </h1>

//       {favMovies.length === 0 ? (
//         <p style={{ color: "#aaa", textAlign: "center" }}>
//           No favorite movies yet !
//         </p>
//       ) : (
//         <div
//           style={{
//             display: "flex",
//             flexWrap: "wrap",
//             justifyContent: "center",
//             gap: 25,
//           }}
//         >
//           {favMovies.map((movie) => (
//             <div
//               key={movie.id}
//               style={{
//                 width: 250,
//                 background: "#1e1e1e",
//                 borderRadius: 15,
//                 overflow: "hidden",
//                 boxShadow: "0 0 10px rgba(0,0,0,0.6)",
//                 textAlign: "center",
//                 paddingBottom: 15,
//               }}
//             >
//               <img
//                 src={movie.image}
//                 alt={movie.title}
//                 style={{ width: "100%", height: 300, objectFit: "cover" }}
//               />

//               <h3 style={{ color: "white", margin: "10px 0" }}>
//                 {movie.title}
//               </h3>

//               <p style={{ color: "#ccc" }}>⭐ {movie.rating}</p>

//               <button
//                 onClick={() => dispatch(toggleFavorite(movie.id))}
//                 style={{
//                   marginTop: 10,
//                   padding: "8px 12px",
//                   border: "none",
//                   borderRadius: 8,
//                   background: "crimson",
//                   color: "white",
//                   cursor: "pointer",
//                 }}
//               >
//                 ❌ Remove from Favorites
//               </button>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default FavoritesPage;
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovies, toggleFavorite } from "../redux/slices/moviesSlice";

import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Stack,
  CircularProgress,
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import DeleteIcon from "@mui/icons-material/Delete";

function FavoritesPage() {
  const dispatch = useDispatch();
  const { movies, isLoading } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  const favMovies = movies.filter((m) => m.isFavorite);

  if (isLoading) {
    return (
      <Box>
        <CircularProgress color="error" />
        <Typography sx={{ mt: 2, color: "#aaa" }}>Loading...</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        py: 5,
        px: { xs: 2, sm: 3, md: 4 },
        boxSizing: "border-box",
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            color: "white",
            fontWeight: "bold",
            mb: 5,
          }}
        >
          <FavoriteIcon sx={{ mr: 1, verticalAlign: "middle" }} />
          My Favorite Movies
        </Typography>

        {favMovies.length === 0 ? (
          <Typography sx={{ textAlign: "center", color: "#aaa" }}>
            No favorite movies yet
          </Typography>
        ) : (
          <Grid container spacing={3} justifyContent="center">
            {favMovies.map((movie) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={movie.id}>
                <Box sx={{ display: "flex", justifyContent: "center" }}> </Box>
                <Card
                  sx={{
                    width: "100%",
                    maxWidth: 260,
                    borderRadius: 4,
                    background: "linear-gradient(135deg, #0f0f0f, #1c1c1c)",
                    color: "white",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.6)",
                    transition: "0.3s",
                    "&:hover": { transform: "translateY(-5px)" },
                  }}
                >
                  <CardMedia
                    component="img"
                    image={movie.image}
                    sx={{
                      height: 300,
                      objectFit: "cover",
                    }}
                  />

                  <CardContent sx={{ textAlign: "center" }}>
                    <Typography sx={{ fontWeight: "bold", color: "white" }}>
                      {movie.title}
                    </Typography>

                    <Typography sx={{ color: "#aaa" }}>
                      ⭐ {movie.rating}
                    </Typography>

                    <Button
                      onClick={() => dispatch(toggleFavorite(movie.id))}
                      startIcon={<DeleteIcon />}
                      variant="contained"
                      sx={{
                        mt: 2,
                        borderRadius: 2,
                        textTransform: "none",
                        background: "crimson",
                        "&:hover": {
                          background: "#b30000",
                        },
                      }}
                    >
                      Remove
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}

export default FavoritesPage;
