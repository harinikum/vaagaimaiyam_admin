import React, { useState, useEffect, useContext } from "react";
import { Container } from "react-bootstrap";
import axios from "axios"; // wait, original was "axios" from "axios" but also import { Container } from "react-bootstrap". Let's check original import: "import axios from "axios";"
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
import CustomBreadCrumbs from "../../components/Common/CustomBreadcrumbs";
import { PATH } from "../../constants/routeConstants";
import { useParams, useLocation } from "react-router-dom";

const MaterialModule = ({ category, title }) => {
  const { sno } = useParams();
  const location = useLocation();
  const subjectName = location.state?.subjectName || title;

  const [data, setData] = useState({
    topic: "",
    pdf: null,
  });
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const { Endpoint } = useContext(navContext);
  const email = localStorage.getItem("userMail");

  // Edit dialog state
  const [editOpen, setEditOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [editTopic, setEditTopic] = useState("");

  // Delete dialog state
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [actionMsg, setActionMsg] = useState("");

  const handleChange = (e) => {
    setData({ ...data, topic: e.target.value });
  };

  const handleFileChange = (e) => {
    setData({ ...data, pdf: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.pdf) {
      alert("Please select a PDF file.");
      return;
    }

    const formData = new FormData();
    formData.append("email", email);
    formData.append("topic", data.topic);
    formData.append("category", category);
    formData.append("institution_id", sno);
    formData.append("pdf", data.pdf);

    try {
      const res = await axios.post(
        `${Endpoint}admin/post/A_UpdateMaterial.php`,
        formData
      );
      
      if (res.data.status === "success" || res.data.message === "success") {
        alert("Material uploaded successfully");
        setData({ topic: "", pdf: null });
        setRefreshTrigger(prev => prev + 1);
      } else {
        alert(res.data.message || "Upload failed");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Upload failed: " + error.message);
    }
  };

  useEffect(() => {
    fetchMaterials();
  }, [refreshTrigger, category, sno]);

  const fetchMaterials = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${Endpoint}admin/get/A_GetMaterials.php?email=${email}`);
      const allMaterials = Array.isArray(res.data) ? res.data : [];
      // Filter by category and institution_id
      setMaterials(allMaterials.filter(item => 
        item.category === category && String(item.institution_id) === String(sno)
      ));
    } catch (err) {
      console.error("Fetch error:", err);
      setMaterials([]);
    } finally {
      setLoading(false);
    }
  };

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
        setRefreshTrigger(prev => prev + 1);
      } else {
        setActionMsg(res.data.message || "Update failed");
      }
    } catch (err) {
      setActionMsg("Error: " + err.message);
    }
    setEditOpen(false);
  };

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
        setRefreshTrigger(prev => prev + 1);
      } else {
        setActionMsg(res.data.message || "Delete failed");
      }
    } catch (err) {
      setActionMsg("Error: " + err.message);
    }
    setDeleteOpen(false);
  };

  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "Materials", path: "#" },
    { label: title, path: "#" },
    { label: subjectName, path: "" },
  ];

  return (
    <>
      <div style={{ padding: "25px" }}>
        <CustomBreadCrumbs items={BreadcrumbItems} />
      </div>
      <Container style={{ paddingBottom: "40px" }}>
        <div className="upload-container" style={{ background: "#fff", padding: "30px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", marginBottom: "40px" }}>
          <h2 className="upload-title" style={{ textAlign: 'center', marginBottom: '30px', color: '#1976d2', fontWeight: 700 }}>Upload {subjectName} Material</h2>
          <form onSubmit={handleSubmit} className="upload-form">
            <div className="mb-3">
              <label style={{ marginBottom: '8px', fontWeight: 'bold', display: 'block' }}>Topic Name</label>
              <input
                type="text"
                placeholder="Enter Topic Name"
                value={data.topic}
                onChange={handleChange}
                required
                className="form-control"
                style={{ padding: '12px', borderRadius: '8px' }}
              />
            </div>
            
            <div className="mb-4">
              <label style={{ marginBottom: '8px', fontWeight: 'bold', display: 'block' }}>Select PDF File</label>
              <input
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                required
                className="form-control"
                style={{ padding: '10px', borderRadius: '8px' }}
              />
            </div>
            
            <Button type="submit" variant="contained" size="large" fullWidth sx={{ py: 1.5, borderRadius: '8px', fontWeight: 700, textTransform: 'none', fontSize: '16px' }}>
              Upload Material
            </Button>
          </form>
        </div>

        <hr style={{ margin: "40px 0", opacity: 0.1 }} />

        <Typography variant="h5" sx={{ fontWeight: 700, mb: 4, textAlign: "center", color: "#333" }}>
          Uploaded {title} Materials
        </Typography>

        {actionMsg && (
          <div
            style={{
              background: "#e8f5e9",
              border: "1px solid #a5d6a7",
              borderRadius: 8,
              padding: "12px 20px",
              marginBottom: 25,
              color: "#2e7d32",
              fontWeight: 600,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <span>{actionMsg}</span>
            <button
              onClick={() => setActionMsg("")}
              style={{ background: "none", border: "none", cursor: "pointer", fontWeight: 700, color: "#2e7d32" }}
            >
              ✕
            </button>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <CircularProgress />
          </div>
        ) : materials.length === 0 ? (
          <div style={{ textAlign: "center", color: "#bbb", padding: "80px 0", background: "#f9f9f9", borderRadius: "12px" }}>
            <PictureAsPdfIcon sx={{ fontSize: 70, color: "#eee", mb: 2 }} />
            <Typography variant="h6">No materials found for {title}</Typography>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "25px",
            }}
          >
            {materials.map((item) => (
              <div
                key={item.id}
                style={{
                  background: "#fff",
                  borderRadius: 16,
                  boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
                  padding: "25px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  border: "1px solid #f0f0f0",
                  transition: "all 0.3s ease",
                }}
                className="material-card"
              >
                <div style={{ display: "flex", alignItems: "center", gap: 15, marginBottom: 5 }}>
                  <div style={{ background: "#ffebee", padding: "10px", borderRadius: "12px" }}>
                    <PictureAsPdfIcon sx={{ fontSize: 32, color: "#d32f2f" }} />
                  </div>
                  <Typography sx={{ fontWeight: 700, fontSize: 17, color: "#2c3e50", lineHeight: 1.3 }}>
                    {item.topic}
                  </Typography>
                </div>

                <Typography sx={{ fontSize: 13, color: "#7f8c8d", mb: 1 }}>
                  📅 Uploaded: {item.upload_date ? new Date(item.upload_date).toLocaleDateString("en-IN") : "N/A"}
                </Typography>

                <Button
                  variant="outlined"
                  component="a"
                  href={`${Endpoint.replace("controllers/api/", "")}${item.pdf_path}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  fullWidth
                  sx={{ mb: 1, textTransform: "none", fontWeight: 600, borderRadius: "8px" }}
                >
                  View PDF
                </Button>

                <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
                  <Button
                    variant="tonal"
                    startIcon={<EditIcon />}
                    size="small"
                    color="primary"
                    sx={{ flex: 1, borderRadius: "8px", textTransform: "none", fontWeight: 600, bgcolor: "#e3f2fd" }}
                    onClick={() => openEdit(item)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    startIcon={<DeleteIcon />}
                    size="small"
                    sx={{ flex: 1, borderRadius: "8px", textTransform: "none", fontWeight: 600 }}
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
          <DialogTitle sx={{ fontWeight: 700 }}>
            Edit Material Topic
            <IconButton
              onClick={() => setEditOpen(false)}
              sx={{ position: "absolute", right: 16, top: 16 }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent>
            <TextField
              label="Topic Name"
              value={editTopic}
              onChange={(e) => setEditTopic(e.target.value)}
              fullWidth
              sx={{ mt: 3, mb: 1 }}
              autoFocus
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={() => setEditOpen(false)} variant="outlined" sx={{ borderRadius: "8px", px: 3 }}>Cancel</Button>
            <Button onClick={handleEditSave} variant="contained" sx={{ borderRadius: "8px", px: 3, fontWeight: 700 }}>Update</Button>
          </DialogActions>
        </Dialog>

        {/* Delete Confirm Dialog */}
        <Dialog open={deleteOpen} onClose={() => setDeleteOpen(false)} maxWidth="xs" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>Confirm Deletion</DialogTitle>
          <DialogContent>
            <Typography>Are you sure you want to remove this study material? This action is permanent.</Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={() => setDeleteOpen(false)} variant="outlined" sx={{ borderRadius: "8px" }}>No, keep it</Button>
            <Button onClick={handleDelete} variant="contained" color="error" sx={{ borderRadius: "8px", fontWeight: 700 }}>Yes, delete</Button>
          </DialogActions>
        </Dialog>
      </Container>
    </>
  );
};

export default MaterialModule;
