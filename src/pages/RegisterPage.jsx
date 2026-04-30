import {
  Box,
  TextField,
  Button,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Checkbox,
  MenuItem,
  Paper,
} from "@mui/material";

import { useState } from "react";

function RegisterPage() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
    interests: [],
    country: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleCheckbox = (e) => {
    const value = e.target.value;

    if (user.interests.includes(value)) {
      setUser({
        ...user,
        interests: user.interests.filter((i) => i !== value),
      });
    } else {
      setUser({
        ...user,
        interests: [...user.interests, value],
      });
    }
  };

  const inputStyle = {
    input: { color: "white" },
    label: { color: "#aaa" },
    "& label.Mui-focused": { color: "#E50914" },
    "& .MuiOutlinedInput-root": {
      "&:hover fieldset": { borderColor: "#888" },
      "&.Mui-focused fieldset": { borderColor: "#E50914" },
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(user);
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
        component="form"
        onSubmit={handleSubmit}
        elevation={10}
        sx={{
          width: { xs: "90%", sm: 420, md: 450 },
          maxHeight: "90vh",
          overflowY: "auto",
          p: { xs: 2, sm: 3, md: 4 },
          background: "rgba(30,30,30,0.9)",
          borderRadius: 4,
          boxShadow: "0 10px 30px rgba(0,0,0,0.7)",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            color: "white",
            mb: 3,
            textAlign: "center",
          }}
        >
          Register
        </Typography>

        <TextField
          fullWidth
          label="Name"
          name="name"
          value={user.name}
          onChange={handleChange}
          margin="normal"
          sx={inputStyle}
        />

        <TextField
          fullWidth
          label="Email"
          name="email"
          value={user.email}
          onChange={handleChange}
          margin="normal"
          sx={inputStyle}
        />

        <TextField
          fullWidth
          label="Age"
          name="age"
          value={user.age}
          onChange={handleChange}
          margin="normal"
          sx={inputStyle}
        />

        <FormControl sx={{ mt: 2 }}>
          <FormLabel sx={{ color: "#aaa" }}>Gender</FormLabel>
          <RadioGroup name="gender" onChange={handleChange}>
            <FormControlLabel
              value="male"
              control={<Radio sx={{ color: "#aaa" }} />}
              label={<span style={{ color: "white" }}>Male</span>}
            />
            <FormControlLabel
              value="female"
              control={<Radio sx={{ color: "#aaa" }} />}
              label={<span style={{ color: "white" }}>Female</span>}
            />
          </RadioGroup>
        </FormControl>

        <FormControl sx={{ mt: 2 }}>
          <FormLabel sx={{ color: "#aaa" }}>Favorite Movies</FormLabel>

          <FormControlLabel
            control={<Checkbox sx={{ color: "#aaa" }} />}
            label={<span style={{ color: "white" }}>Action</span>}
            value="action"
            onChange={handleCheckbox}
          />
          <FormControlLabel
            control={<Checkbox sx={{ color: "#aaa" }} />}
            label={<span style={{ color: "white" }}>Drama</span>}
            value="drama"
            onChange={handleCheckbox}
          />
          <FormControlLabel
            control={<Checkbox sx={{ color: "#aaa" }} />}
            label={<span style={{ color: "white" }}>Comedy</span>}
            value="comedy"
            onChange={handleCheckbox}
          />
        </FormControl>

        <TextField
          select
          fullWidth
          label="Country"
          name="country"
          value={user.country}
          onChange={handleChange}
          margin="normal"
          sx={{
            ...inputStyle,

            "& .MuiFormLabel-root": {
              color: "white",
            },

            "& .MuiFormLabel-root.Mui-focused": {
              color: "#E50914",
            },
            "& .MuiSelect-select": {
              color: "white",
            },
          }}
        >
          <MenuItem value="Egypt">Egypt</MenuItem>
          <MenuItem value="USA">USA</MenuItem>
          <MenuItem value="UK">UK</MenuItem>
        </TextField>

        <Button
          type="submit"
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
          Register
        </Button>
      </Paper>
    </Box>
  );
}

export default RegisterPage;
