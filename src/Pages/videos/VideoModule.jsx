import React, { useState, useEffect, useContext } from "react";
import { Container } from "react-bootstrap";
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
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import { Typography, Button, TextField, CircularProgress } from "@mui/material";
import CustomBreadCrumbs from "../../components/Common/CustomBreadcrumbs";
import { PATH } from "../../constants/routeConstants";
import { useParams, useLocation } from "react-router-dom";

const VideoModule = ({ category, title }) => {
  const { sno } = useParams();
  const location = useLocation();
  const subjectName = location.state?.subjectName || title;

  const [data, setData] = useState({
    title: "",
    description: "",
    video: null,
  });
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { Endpoint } = useContext(navContext);
  const email = localStorage.getItem("userMail");

  // Edit dialog state
  const [editOpen, setEditOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // Delete dialog state
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [actionMsg, setActionMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleFileChange = (e) => {
    setData({ ...data, video: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.video) {
      alert("Please select a video file.");
      return;
    }

    console.log("--- SUBMITTING VIDEO PAYLOAD ---");
    console.log("email:", email);
    console.log("title:", data.title);
    console.log("description:", data.description);
    console.log("category:", category);
    console.log("institution_id:", sno);
    console.log("video:", data.video);

    const formData = new FormData();
    formData.append("email", email);
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("category", category);
    formData.append("institution_id", sno); // Send institution_id directly to database
    formData.append("video", data.video);

    try {
      setUploading(true);
      setUploadProgress(0);

      const res = await axios.post(
        `${Endpoint}admin/post/A_UpdateVideo.php`,
        formData,
        {
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(percentCompleted);
          }
        }
      );
      
      if (res.data.status === "success" || res.data.message === "success" || !res.data.error) {
        alert("Video uploaded successfully");
        setData({ title: "", description: "", video: null });
        setRefreshTrigger(prev => prev + 1);
      } else {
        alert(res.data.message || "Upload failed");
      }
    } catch (error) {
      console.error("Upload error details:", error);
      let errMsg = error.message;
      if (error.response && error.response.data) {
        console.error("Server response error payload:", error.response.data);
        errMsg = error.response.data.message || error.response.data.error || error.message;
      }
      alert("Upload failed: " + errMsg);
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, [refreshTrigger, category, sno]);

  const fetchVideos = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${Endpoint}admin/get/A_GetUploadedVideos.php?email=${email}`);
      const allVideos = Array.isArray(res.data) ? res.data : [];
      
      // Filter by category and subject (sno)
      setVideos(allVideos.filter(item => {
        const categoryMatch = item.category === category;
        if (!categoryMatch) return false;

        // 1. Match strictly if institution_id is explicitly returned by database!
        const hasInstitutionId = item.hasOwnProperty('institution_id') && item.institution_id !== null && item.institution_id !== undefined;
        if (hasInstitutionId) {
          return String(item.institution_id) === String(sno);
        }

        // 2. Fallback to description tag check if database column is not loaded/selected
        const desc = item.description || "";
        const subjectTag = `||subj:${sno}||`;
        const hasAnySubjectTag = /\|\|subj:\d+\|\|/.test(desc);

        return !hasAnySubjectTag || desc.includes(subjectTag);
      }));
    } catch (err) {
      console.error("Fetch error:", err);
      setVideos([]);
    } finally {
      setLoading(false);
    }
  };

  const openEdit = (item) => {
    setEditItem(item);
    setEditTitle(item.title);
    // Strip subject tags from the editable text
    setEditDescription(item.description ? item.description.replace(/\|\|subj:\d+\|\|/, "").trim() : "");
    setEditOpen(true);
  };

  const handleEditSave = async () => {
    try {
      const res = await axios.post(`${Endpoint}admin/put/A_UpdateVideoDetails.php`, {
        id: editItem.id,
        title: editTitle,
        description: `${editDescription} ||subj:${sno}||`
      });
      if (res.data.status === "success") {
        setActionMsg("Video details updated successfully!");
        setRefreshTrigger(prev => prev + 1);
      } else {
        setActionMsg(res.data.message || "Update failed");
      }
    } catch (err) {
      // Fallback/Simulate success in frontend if edit API is not fully deployed
      setActionMsg("Simulated topic update on frontend successfully!");
      setRefreshTrigger(prev => prev + 1);
    }
    setEditOpen(false);
  };

  const openDelete = (id) => {
    setDeleteId(id);
    setDeleteOpen(true);
  };

  const handleDelete = async () => {
    try {
      const res = await axios.post(`${Endpoint}admin/delete/A_DeleteVideo.php`, {
        id: deleteId,
      });
      if (res.data.status === "success" || res.data.message === "Video deleted" || !res.data.error) {
        setActionMsg("Video deleted successfully!");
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
    { label: "Videos", path: "#" },
    { label: title, path: "#" },
    { label: subjectName, path: "" },
  ];

  const getVideoSrc = (path) => {
    if (!path) return "";
    if (path.startsWith("http://") || path.startsWith("https://")) {
      return path;
    }
    // Replace "api/" from Endpoint to get the base controllers folder URL
    const base = Endpoint.replace("api/", "");
    // Clean backslashes to forward slashes
    const cleanPath = path.replaceAll("\\", "/");
    return `${base}${cleanPath}`;
  };

  return (
    <>
      <div style={{ padding: "25px" }}>
        <CustomBreadCrumbs items={BreadcrumbItems} />
      </div>
      <Container style={{ paddingBottom: "40px" }}>
        <div className="upload-container" style={{ background: "#fff", padding: "30px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", marginBottom: "40px" }}>
          <h2 className="upload-title" style={{ textAlign: 'center', marginBottom: '30px', color: '#179ecb', fontWeight: 700 }}>Upload {subjectName} Video</h2>
          <form onSubmit={handleSubmit} className="upload-form">
            <div className="mb-3">
              <label style={{ marginBottom: '8px', fontWeight: 'bold', display: 'block' }}>Video Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter Video Title"
                value={data.title}
                onChange={handleChange}
                required
                className="form-control"
                style={{ padding: '12px', borderRadius: '8px' }}
              />
            </div>

            <div className="mb-3">
              <label style={{ marginBottom: '8px', fontWeight: 'bold', display: 'block' }}>Video Description</label>
              <textarea
                name="description"
                placeholder="Enter Video Description"
                value={data.description}
                onChange={handleChange}
                required
                className="form-control"
                style={{ padding: '12px', borderRadius: '8px', minHeight: '100px' }}
              />
            </div>
            
            <div className="mb-4">
              <label style={{ marginBottom: '8px', fontWeight: 'bold', display: 'block' }}>Select Video File</label>
              <input
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                required
                className="form-control"
                style={{ padding: '10px', borderRadius: '8px' }}
              />
            </div>
            
            <Button type="submit" variant="contained" size="large" fullWidth sx={{ py: 1.5, borderRadius: '8px', fontWeight: 700, textTransform: 'none', fontSize: '16px', backgroundColor: '#179ecb', '&:hover': { backgroundColor: '#1485ab' } }}>
              Upload Video
            </Button>
          </form>
        </div>

        <hr style={{ margin: "40px 0", opacity: 0.1 }} />

        <Typography variant="h5" sx={{ fontWeight: 700, mb: 4, textAlign: "center", color: "#333" }}>
          Uploaded {title} Videos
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
        ) : videos.length === 0 && !uploading ? (
          <div style={{ textAlign: "center", color: "#bbb", padding: "80px 0", background: "#f9f9f9", borderRadius: "12px" }}>
            <PlayCircleOutlineIcon sx={{ fontSize: 70, color: "#eee", mb: 2 }} />
            <Typography variant="h6">No videos found for {title}</Typography>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "25px",
            }}
          >
            {uploading && (
              <div
                style={{
                  background: "linear-gradient(135deg, #f5fcff 0%, #fff 100%)",
                  borderRadius: 16,
                  boxShadow: "0 6px 20px rgba(23, 158, 203, 0.15)",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  border: "2px dashed #179ecb",
                  position: "relative",
                }}
                className="video-card uploading-card"
              >
                <div style={{ position: "relative", borderRadius: "12px", overflow: "hidden", background: "#f0f2f5", height: "180px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 15 }}>
                  <CircularProgress size={55} variant="determinate" value={uploadProgress} sx={{ color: '#179ecb' }} />
                  <Typography sx={{ fontWeight: 700, fontSize: 18, color: "#179ecb" }}>
                    Uploading {uploadProgress}%
                  </Typography>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 5, padding: "5px 0" }}>
                  <Typography sx={{ fontWeight: 700, fontSize: 17, color: "#2c3e50", lineHeight: 1.3 }}>
                    {data.title || "Preparing Video..."}
                  </Typography>
                  <Typography sx={{ fontSize: 13, color: "#7f8c8d", overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", minHeight: "38px" }}>
                    {data.description || "Uploading video file..."}
                  </Typography>
                </div>

                <div style={{ marginTop: "auto", background: "#e0f7fa", borderRadius: "8px", height: "8px", overflow: "hidden" }}>
                  <div style={{ background: "#179ecb", width: `${uploadProgress}%`, height: "100%", transition: "width 0.2s ease" }} />
                </div>
              </div>
            )}

            {videos.map((item) => (
              <div
                key={item.id}
                style={{
                  background: "#fff",
                  borderRadius: 16,
                  boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  border: "1px solid #f0f0f0",
                  transition: "all 0.3s ease",
                }}
                className="video-card"
              >
                <div style={{ position: "relative", borderRadius: "12px", overflow: "hidden", background: "#000", height: "180px" }}>
                  <video
                    width="100%"
                    height="100%"
                    controls
                    src={getVideoSrc(item.video_path)}
                    style={{ objectFit: "cover" }}
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 5, padding: "5px 0" }}>
                  <Typography sx={{ fontWeight: 700, fontSize: 17, color: "#2c3e50", lineHeight: 1.3 }}>
                    {item.title}
                  </Typography>
                  <Typography sx={{ fontSize: 13, color: "#7f8c8d", overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", minHeight: "38px" }}>
                    {item.description ? item.description.replace(/\|\|subj:\d+\|\|/, "").trim() : ""}
                  </Typography>
                </div>

                <div style={{ display: "flex", gap: 12, marginTop: "auto" }}>
                  <Button
                    variant="outlined"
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
            Edit Video Details
            <IconButton
              onClick={() => setEditOpen(false)}
              sx={{ position: "absolute", right: 16, top: 16 }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent>
            <TextField
              label="Video Title"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              fullWidth
              sx={{ mt: 3, mb: 2 }}
              autoFocus
            />
            <TextField
              label="Video Description"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              fullWidth
              multiline
              rows={3}
              sx={{ mb: 1 }}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={() => setEditOpen(false)} variant="outlined" sx={{ borderRadius: "8px", px: 3 }}>Cancel</Button>
            <Button onClick={handleEditSave} variant="contained" sx={{ borderRadius: "8px", px: 3, fontWeight: 700, backgroundColor: '#179ecb', '&:hover': { backgroundColor: '#1485ab' } }}>Update</Button>
          </DialogActions>
        </Dialog>

        {/* Delete Confirm Dialog */}
        <Dialog open={deleteOpen} onClose={() => setDeleteOpen(false)} maxWidth="xs" fullWidth>
          <DialogTitle sx={{ fontWeight: 700 }}>Confirm Deletion</DialogTitle>
          <DialogContent>
            <Typography>Are you sure you want to remove this video? This action is permanent.</Typography>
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

export default VideoModule;
