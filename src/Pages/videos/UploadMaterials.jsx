import React, { useState, useContext } from "react";
import { Container } from "react-bootstrap";
import axios from "axios";
import "./style.css";
import { navContext } from "../../context/navContext";
import ViewMaterials from "./ViewMaterials";

const Materials = () => {
  const [data, setData] = useState({
    topic: "",
    pdf: null,
  });
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const { Endpoint } = useContext(navContext);
  const email = localStorage.getItem("userMail");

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
    formData.append("pdf", data.pdf);

    try {
      const res = await axios.post(
        `${Endpoint}admin/post/A_UpdateMaterial.php`,
        formData
      );
      
      if (res.data.status === "success" || res.data.message === "success") {
        alert("material uploaded successfully");
        setData({ topic: "", pdf: null });
        // Trigger refresh of the view materials list
        setRefreshTrigger(prev => prev + 1);
      } else {
        alert(res.data.message || "Upload failed");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Upload failed: " + error.message);
    }
  };

  return (
    <Container style={{ paddingTop: "20px" }}>
      <h2 className="upload-title" style={{ textAlign: 'center', marginBottom: '20px' }}>Upload Materials</h2>
      <div className="upload-container">
        <form onSubmit={handleSubmit} className="upload-form">
          <label style={{ marginBottom: '5px', fontWeight: 'bold' }}>Topic</label>
          <input
            type="text"
            placeholder="Enter Topic"
            value={data.topic}
            onChange={handleChange}
            required
            className="form-control mb-3"
          />
          
          <label style={{ marginBottom: '5px', fontWeight: 'bold' }}>PDF File</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            required
            className="form-control mb-3"
          />
          
          <button type="submit" className="btn btn-primary mt-2">Upload</button>
        </form>
      </div>
    </Container>
  );
};

export default Materials;
