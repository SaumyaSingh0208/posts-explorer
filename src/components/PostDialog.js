import { Dialog, DialogTitle, DialogContent, Typography, DialogActions, Button } from "@mui/material";

export default function PostDialog({ selectedPost, setSelectedPost }) {
  return (
    <Dialog
      open={!!selectedPost}
      onClose={() => setSelectedPost(null)}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle>{selectedPost?.title}</DialogTitle>
      <DialogContent dividers>
        <Typography>{selectedPost?.body}</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setSelectedPost(null)}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
