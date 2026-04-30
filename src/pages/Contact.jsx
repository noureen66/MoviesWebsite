import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import MessageIcon from "@mui/icons-material/Message";
import SendIcon from "@mui/icons-material/Send";

function Contact() {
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
          maxWidth: 520,
          p: { xs: 3, sm: 4, md: 5 },
          borderRadius: 4,
          background: "linear-gradient(145deg, #1e1e1e, #2a2a2a)",
          color: "white",
          boxSizing: "border-box",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            fontWeight: "bold",
            mb: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 1,
            fontSize: { xs: 22, sm: 28 },
          }}
        >
          <SendIcon /> Contact Us
        </Typography>

        <Typography
          sx={{
            textAlign: "center",
            color: "#bbb",
            fontSize: { xs: 13, sm: 14 },
            mb: 3,
            lineHeight: 1.6,
          }}
        >
          Send us a message and we will respond as soon as possible.
        </Typography>

        <Stack spacing={2}>
          <TextField
            fullWidth
            placeholder="Your Name"
            variant="outlined"
            InputProps={{
              startAdornment: <PersonIcon sx={{ mr: 1, color: "#aaa" }} />,
            }}
            sx={inputStyle}
          />

          <TextField
            fullWidth
            placeholder="Your Email"
            variant="outlined"
            InputProps={{
              startAdornment: <EmailIcon sx={{ mr: 1, color: "#aaa" }} />,
            }}
            sx={inputStyle}
          />

          <TextField
            fullWidth
            multiline
            rows={5}
            placeholder="Your Message"
            variant="outlined"
            InputProps={{
              startAdornment: (
                <MessageIcon sx={{ mr: 1, mt: 1, color: "#aaa" }} />
              ),
            }}
            sx={inputStyle}
          />

          <Button
            fullWidth
            variant="contained"
            endIcon={<SendIcon />}
            sx={{
              mt: 1,
              py: 1.2,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: "bold",
              background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
              "&:hover": {
                opacity: 0.9,
              },
            }}
          >
            Send Message
          </Button>
        </Stack>

        <Typography
          sx={{
            mt: 3,
            textAlign: "center",
            fontSize: 12,
            color: "#888",
          }}
        >
          We usually respond within 24–48 hours
        </Typography>
      </Paper>
    </Box>
  );
}

const inputStyle = {
  "& .MuiOutlinedInput-root": {
    color: "white",
    backgroundColor: "#111",
    borderRadius: 2,
    "& fieldset": {
      borderColor: "#333",
    },
    "&:hover fieldset": {
      borderColor: "#555",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#ff4b2b",
    },
  },
  "& input, & textarea": {
    color: "white",
  },
};

export default Contact;
