// import React, { useState } from "react";
// import { Container } from "react-bootstrap";
// import axios from "axios";
// import CustomBreadCrumbs from "../../components/Common/CustomBreadcrumbs";
// import { PATH } from "../../constants/routeConstants";
// import "./style.css";
// import { useNavigate } from "react-router-dom";

// const VideoUpload = () => {
//   const [videoData, setVideoData] = useState({
//     title: "",
//     description: "",
//     video: null,
//   });
//   const Navigate=useNavigate()
//   const [message, setMessage] = useState("");
//   const email = localStorage.getItem("userMail"); // Required for backend

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setVideoData({ ...videoData, [name]: value });
//   };

//   const handleFileChange = (e) => {
//     setVideoData({ ...videoData, video: e.target.files[0] });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!videoData.video) {
//       setMessage("Please select a video file.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("email", email);
//     formData.append("title", videoData.title);
//     formData.append("description", videoData.description);
//     formData.append("category", "PG");
//     formData.append("video", videoData.video); // File goes as `$_FILES['video']`

//     try {
//       const res = await axios.post(
//         "vaagaimayyam.com/vaagaibackend/controllers/api/admin/post/A_UpdateVideo.php",
//         formData
//       );
//       setMessage(res.data.message || "Video uploaded successfully");
//       setVideoData({ title: "", description: "", video: null });
//       setTimeout(() => {
//         Navigate("/pg-request");
//       }, 1500);
//     } catch (error) {
//       setMessage("Upload failed: " + error.message);
//     }
//   };

//   const BreadcrumbItems = [
//     { label: "Dashboard", path: PATH.DASHBOARD },
//     { label: "PG-Videos", path: PATH.PGVIDEOS },
//   ];

//   return (
//     <>
//       <div style={{ padding: "25px" }}>
//         <CustomBreadCrumbs items={BreadcrumbItems} />
//       </div>
//       <Container>
//         <div className="upload-container">
//           <h2 className="upload-title">Upload PG Video</h2>
//           <form onSubmit={handleSubmit} className="upload-form">
//             <input
//               type="text"
//               name="title"
//               placeholder="Video Title"
//               value={videoData.title}
//               onChange={handleChange}
//               required
//             />
//             <textarea
//               name="description"
//               placeholder="Video Description"
//               value={videoData.description}
//               onChange={handleChange}
//               required
//             />
//             <input
//               type="file"
//               accept="video/*"
//               onChange={handleFileChange}
//               required
//             />
//             <button type="submit">Upload</button>
//             {message && <p className="upload-message">{message}</p>}
//           </form>
//         </div>
//       </Container>
//     </>
//   );
// };

// export default VideoUpload;

import React, { useEffect, useState, useContext } from "react";
import { Container } from "react-bootstrap";
import axios from "axios";
import CustomBreadCrumbs from "../../components/Common/CustomBreadcrumbs";
import { PATH } from "../../constants/routeConstants";
import "./style.css";
import { useNavigate } from "react-router-dom";
import { navContext } from "../../context/navContext";

const VideoUpload = () => {
  const [videoData, setVideoData] = useState({
    title: "",
    description: "",
    video: null,
  });
  const [uploadedVideos, setUploadedVideos] = useState([]);
  const [message, setMessage] = useState("");
  const email = localStorage.getItem("userMail");
  const Navigate = useNavigate();
  const category = "KT";
  const { Endpoint } = useContext(navContext);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setVideoData({ ...videoData, [name]: value });
  };

  const handleFileChange = (e) => {
    setVideoData({ ...videoData, video: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!videoData.video) {
      setMessage("Please select a video file.");
      return;
    }

    const formData = new FormData();
    formData.append("email", email);
    formData.append("title", videoData.title);
    formData.append("description", videoData.description);
    formData.append("category", category);
    formData.append("video", videoData.video);

    try {
      const res = await axios.post(
        `${Endpoint}admin/post/A_UpdateVideo.php`,
        formData
      );
      setMessage(res.data.message || "Video uploaded successfully");
      setVideoData({ title: "", description: "", video: null });
      fetchUploadedVideos(); // Refresh list
    } catch (error) {
      setMessage("Upload failed: " + error.message);
    }
  };

  const fetchUploadedVideos = async () => {
    try {
      const res = await axios.get(
        `${Endpoint}admin/get/A_GetUploadedVideos.php?email=${email}`
      );
      console.log("API Response:", res.data);
      setUploadedVideos(Array.isArray(res.data) ? res.data : []); // Ensure it's always an array
    } catch (error) {
      console.error("Failed to fetch uploaded videos", error);
      setUploadedVideos([]); // fallback to empty array
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this video?")) return;

    try {
      const res = await axios.post(
        `${Endpoint}admin/delete/A_DeleteVideo.php`,
        { id }
      );
      setMessage(res.data.message || "Video deleted");
      fetchUploadedVideos(); // Refresh list
    } catch (error) {
      setMessage("Delete failed: " + error.message);
    }
  };

  useEffect(() => {
    fetchUploadedVideos();
  }, []);

  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "kt-Videos", path: PATH.KTVIDEOS },
  ];

  const filteredVideos = uploadedVideos.filter(
    (video) => video.category === category
  );

  return (
    <>
      <div style={{ padding: "25px" }}>
        <CustomBreadCrumbs items={BreadcrumbItems} />
      </div>
      <Container>
        <div className="upload-container">
          <h2 className="upload-title">Upload KT Video</h2>
          <form onSubmit={handleSubmit} className="upload-form">
            <input
              type="text"
              name="title"
              placeholder="Video Title"
              value={videoData.title}
              onChange={handleChange}
              required
            />
            <textarea
              name="description"
              placeholder="Video Description"
              value={videoData.description}
              onChange={handleChange}
              required
            />
            <input
              type="file"
              accept="video/*"
              onChange={handleFileChange}
              required
            />
            <button type="submit">Upload</button>
            {message && <p className="upload-message">{message}</p>}
          </form>

          <hr />

          <h3>Uploaded Videos</h3>
          {filteredVideos.length === 0 ? (
            <p>No videos uploaded yet.</p>
          ) : (
            <table className="video-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Video Link</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredVideos.map((video) => (
                  <tr key={video.id}>
                    <td>{video.title}</td>
                    <td>{video.description}</td>
                    <td>
                      <video
                        width="100%"
                        height="300"
                        src={`${Endpoint.replace("api/", "")}${video.video_path}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        controls
                      ></video>
                    </td>
                    <td>
                      <button
                        onClick={() => handleDelete(video.id)}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </Container>
    </>
  );
};

export default VideoUpload;
