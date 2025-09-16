import { Card, CardContent, CardActions, Typography, Button } from "@mui/material";

export default function PostCard({ post, setSelectedPost, theme }) {
  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        maxWidth: 360,
        bgcolor: theme.palette.background.paper,
        borderRadius: 3,
        boxShadow: "0 12px 24px rgba(0,0,0,0.12)",
        transition: "transform 0.3s, box-shadow 0.3s",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
        },
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom noWrap>
          {post.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {post.body.substring(0, 100)}...
        </Typography>
      </CardContent>
      <CardActions
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 1, // space between buttons
        }}
      >
        <Button
          variant="contained"
          size="small"
          onClick={() => setSelectedPost(post)}
        >
          Read More
        </Button>
        <Button variant="outlined" size="small" color="primary">
          Share
        </Button>
      </CardActions>
    </Card>
  );
}
