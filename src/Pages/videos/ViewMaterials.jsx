import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { navContext } from "../../context/navContext";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { Typography, Button, TextField, CircularProgress } from "@mui/material";
import { Container } from "react-bootstrap";

const ViewMaterials = ({ refreshTrigger }) => {
  const { Endpoint } = useContext(navContext);
  const email = localStorage.getItem("userMail");

  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit dialog state
  const [editOpen, setEditOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [editTopic, setEditTopic] = useState("");

  // Delete dialog state
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [actionMsg, setActionMsg] = useState("");

  useEffect(() => {
    fetchMaterials();
  }, [refreshTrigger]);

  const fetchMaterials = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${Endpoint}admin/get/A_GetMaterials.php?email=${email}`);
      setMaterials(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Fetch error:", err);
      setMaterials([]);
    } finally {
      setLoading(false);
    }
  };

  // ---- EDIT ----
  const openEdit = (item) => {
    setEditItem(item);
    setEditTopic(item.topic);
    setEditOpen(true);
  };

  const handleEditSave = async () => {
    try {
      const res = await axios.post(`${Endpoint}admin/put/A_UpdateMaterialTopic.php`, {
        id: editItem.id,
        topic: editTopic,
      });
      if (res.data.status === "success") {
        setActionMsg("Topic updated successfully!");
        fetchMaterials();
      } else {
        setActionMsg(res.data.message || "Update failed");
      }
    } catch (err) {
      setActionMsg("Error: " + err.message);
    }
    setEditOpen(false);
  };

  // ---- DELETE ----
  const openDelete = (id) => {
    setDeleteId(id);
    setDeleteOpen(true);
  };

  const handleDelete = async () => {
    try {
      const res = await axios.post(`${Endpoint}admin/delete/A_DeleteMaterial.php`, {
        id: deleteId,
      });
      if (res.data.status === "success") {
        setActionMsg("Material deleted successfully!");
        fetchMaterials();
      } else {
        setActionMsg(res.data.message || "Delete failed");
      }
    } catch (err) {
      setActionMsg("Error: " + err.message);
    }
    setDeleteOpen(false);
  };

  return (
    <Container style={{ paddingTop: "20px", paddingBottom: "40px" }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, textAlign: "center" }}>
        View Materials
      </Typography>

      {actionMsg && (
        <div
          style={{
            background: "#e8f5e9",
            border: "1px solid #a5d6a7",
            borderRadius: 8,
            padding: "10px 20px",
            marginBottom: 20,
            color: "#2e7d32",
            fontWeight: 600,
          }}
        >
          {actionMsg}
          <button
            onClick={() => setActionMsg("")}
            style={{ float: "right", background: "none", border: "none", cursor: "pointer", fontWeight: 700 }}
          >
            ✕
          </button>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: "center", paddingTop: 60 }}>
          <CircularProgress />
        </div>
      ) : materials.length === 0 ? (
        <div style={{ textAlign: "center", color: "#999", paddingTop: 60 }}>
          <PictureAsPdfIcon sx={{ fontSize: 60, color: "#ddd", mb: 2 }} />
          <Typography>No materials uploaded yet.</Typography>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {materials.map((item) => (
            <div
              key={item.id}
              style={{
                background: "#fff",
                borderRadius: 14,
                boxShadow: "0 4px 18px rgba(0,0,0,0.10)",
                padding: "22px 20px 16px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                border: "1px solid #e3f2fd",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                <PictureAsPdfIcon sx={{ fontSize: 38, color: "#e53935" }} />
                <Typography sx={{ fontWeight: 700, fontSize: 16, color: "#333", wordBreak: "break-word" }}>
                  {item.topic}
                </Typography>
              </div>

              <Typography sx={{ fontSize: 12, color: "#999" }}>
                Uploaded: {item.upload_date ? new Date(item.upload_date).toLocaleDateString("en-IN") : "N/A"}
              </Typography>

              <a
                href={`${Endpoint.replace("controllers/api/", "")}${item.pdf_path}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: 13,
                  color: "#1976d2",
                  textDecoration: "underline",
                  wordBreak: "break-all",
                }}
              >
                View PDF
              </a>

              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                <Button
                  variant="outlined"
                  startIcon={<EditIcon />}
                  size="small"
                  sx={{ flex: 1, borderRadius: 2, textTransform: "capitalize", fontWeight: 600 }}
                  onClick={() => openEdit(item)}
                >
                  Edit
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  startIcon={<DeleteIcon />}
                  size="small"
                  sx={{ flex: 1, borderRadius: 2, textTransform: "capitalize", fontWeight: 600 }}
                  onClick={() => openDelete(item.id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Edit Topic
          <IconButton
            onClick={() => setEditOpen(false)}
            sx={{ position: "absolute", right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <TextField
            label="Topic"
            value={editTopic}
            onChange={(e) => setEditTopic(e.target.value)}
            fullWidth
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setEditOpen(false)} variant="outlined">Cancel</Button>
          <Button onClick={handleEditSave} variant="contained" sx={{ fontWeight: 700 }}>Save</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirm Dialog */}
      <Dialog open={deleteOpen} onClose={() => setDeleteOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this material? This action cannot be undone.</Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDeleteOpen(false)} variant="outlined">Cancel</Button>
          <Button onClick={handleDelete} variant="contained" color="error" sx={{ fontWeight: 700 }}>Delete</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ViewMaterials;
