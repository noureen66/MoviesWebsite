import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { deleteMovie, toggleFavorite } from "../redux/slices/moviesSlice";

import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  IconButton,
  Box,
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import DeleteIcon from "@mui/icons-material/Delete";
import InfoIcon from "@mui/icons-material/Info";

function MovieCard({ movie }) {
  const dispatch = useDispatch();

  return (
    <Card
      sx={{
        width: "100%",
        maxWidth: 260,
        mx: 0,
        borderRadius: 4,
        color: "white",
        background: "linear-gradient(135deg, #0f0f0f, #1c1c1c)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
        overflow: "hidden",
        transition: "0.3s ease",
        cursor: "pointer",

        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 18px 40px rgba(0,0,0,0.8)",
        },
      }}
    >
      <CardMedia
        component="img"
        image={movie.image || "https://placehold.co/200x300"}
        sx={{
          height: 300,
          objectFit: "cover",
        }}
      />
      <CardContent sx={{ textAlign: "center", py: 1.5 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            letterSpacing: 1,
            color: "#fff",
          }}
        >
          {movie.title}
        </Typography>

        <Typography variant="body2" sx={{ color: "#aaa", mt: 0.5 }}>
          {movie.year}
        </Typography>

        <Box
          sx={{
            mt: 1,
            display: "inline-flex",
            alignItems: "center",
            gap: 0.5,
            px: 1.5,
            py: 0.5,
            borderRadius: 2,
            background: "linear-gradient(90deg, #ffb347, #ffcc33)",
            color: "#000",
            fontWeight: "bold",
            fontSize: 13,
          }}
        >
          ⭐ {movie.rating}
        </Box>
      </CardContent>

      <CardActions sx={{ justifyContent: "center", pb: 2, gap: 1 }}>
        <Link to={`/movie/${movie.id}`} style={{ textDecoration: "none" }}>
          <Button
            variant="contained"
            startIcon={<InfoIcon />}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
              "&:hover": {
                opacity: 0.9,
              },
            }}
            size="small"
          >
            Details
          </Button>
        </Link>

        <Button
          onClick={() => dispatch(deleteMovie(movie.id))}
          startIcon={<DeleteIcon />}
          variant="contained"
          size="small"
          sx={{
            borderRadius: 2,
            textTransform: "none",
            backgroundColor: "#2a2a2a",
            "&:hover": {
              backgroundColor: "#3a3a3a",
            },
          }}
        >
          Delete
        </Button>

        <IconButton
          onClick={() => dispatch(toggleFavorite(movie.id))}
          sx={{
            color: movie.isFavorite ? "#ff4d4d" : "#aaa",
            transition: "0.2s",
            "&:hover": {
              transform: "scale(1.1)",
              color: "#ff4d4d",
            },
          }}
        >
          {movie.isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
      </CardActions>
    </Card>
  );
}

export default MovieCard;
