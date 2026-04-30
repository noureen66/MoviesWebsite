import { Paper, TextField, Button, Typography, Box } from "@mui/material";

function LoginPage() {
  const inputStyle = {
    input: { color: "white" },
    label: { color: "#aaa" },
    "& label.Mui-focused": { color: "#E50914" },
    "& .MuiOutlinedInput-root": {
      color: "white",
      "& fieldset": { borderColor: "#555" },
      "&:hover fieldset": { borderColor: "#888" },
      "&.Mui-focused fieldset": { borderColor: "#E50914" },
    },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0f0f, #1a1a1a, #111)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
        py: 4,
      }}
    >
      <Typography
        sx={{
          color: "#E50914",
          fontWeight: "bold",
          fontSize: { xs: "28px", sm: "32px" },
          mb: 2,
          letterSpacing: 2,
        }}
      >
        🎬 Movie Time
      </Typography>

      <Paper
        elevation={10}
        sx={{
          width: { xs: "90%", sm: 380, md: 350 },
          p: { xs: 2, sm: 3, md: 4 },
          background: "rgba(30,30,30,0.9)",
          backdropFilter: "blur(10px)",
          borderRadius: 4,
        }}
      >
        <Typography
          variant="h5"
          sx={{
            color: "white",
            fontWeight: "bold",
            textAlign: "center",
            mb: 3,
          }}
        >
          Login
        </Typography>

        <TextField fullWidth label="Email" margin="normal" sx={inputStyle} />

        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          sx={inputStyle}
        />

        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 2,
            background: "linear-gradient(90deg, #ff4b2b, #ff416c)",
            color: "white",
            fontWeight: "bold",
            py: 1.2,
            borderRadius: 2,
            "&:hover": {
              opacity: 0.9,
            },
          }}
        >
          Login
        </Button>
      </Paper>
    </Box>
  );
}

export default LoginPage;
