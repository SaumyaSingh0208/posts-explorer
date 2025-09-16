import { useState, useMemo } from "react";
import { Container, Grid, CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import Header from "./components/Header";
import PostCard from "./components/PostCard";
import PostDialog from "./components/PostDialog";
import usePosts from "./hooks/usePosts";

export default function App() {
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const { posts } = usePosts();

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? "dark" : "light",
          primary: { main: darkMode ? "#90caf9" : "#1976d2" },
          secondary: { main: darkMode ? "#f48fb1" : "#d81b60" },
          background: {
            default: darkMode ? "#121212" : "#f5f7fa",
            paper: darkMode ? "#1e1e1e" : "#ffffff",
          },
        },
      }),
    [darkMode]
  );

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header
        search={search}
        setSearch={setSearch}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        theme={theme}
      />

      <Container sx={{ py: 6 }}>
        <Grid
          container
          spacing={4}
          justifyContent={filteredPosts.length === 1 ? "center" : "flex-start"}
          alignItems="stretch"
        >
          {filteredPosts.map((post) => (
            <Grid
              item
              key={post.id}
              xs={12}
              sm={filteredPosts.length === 1 ? 12 : 6}
              md={filteredPosts.length === 1 ? 8 : 4}
              lg={filteredPosts.length === 1 ? 6 : 3}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <PostCard post={post} setSelectedPost={setSelectedPost} theme={theme} />
            </Grid>
          ))}
        </Grid>
      </Container>

      <PostDialog selectedPost={selectedPost} setSelectedPost={setSelectedPost} />
    </ThemeProvider>
  );
}
