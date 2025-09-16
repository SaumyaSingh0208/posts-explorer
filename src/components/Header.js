import { AppBar, Toolbar, Typography, Box, TextField, IconButton } from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";

export default function Header({ search, setSearch, darkMode, setDarkMode, theme }) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: darkMode
          ? "linear-gradient(90deg, #0d47a1, #1976d2)"
          : "linear-gradient(90deg, #2196f3, #21cbf3)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", letterSpacing: 1 }}>
          📚 Posts Explorer
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <TextField
            size="small"
            placeholder="Search posts..."
            variant="outlined"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              width: { xs: "140px", sm: "220px", md: "300px" },
              "& .MuiOutlinedInput-root": {
                borderRadius: 8,
                backgroundColor: theme.palette.background.paper,
              },
            }}
          />
          <IconButton color="inherit" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
