import React, { useContext, useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Book from "../../../assets/images/book.png";
import { Typography, Button } from "@mui/material";
import Plus from "../../../assets/icons/plus b.png";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import DialogActions from "@mui/material/DialogActions";
import DialogContentText from "@mui/material/DialogContentText";
import axios from "axios";
import { navContext } from "../../../context/navContext";
import DeleteIcon from "@mui/icons-material/Delete";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { styled } from '@mui/material/styles';
import { useNavigate } from "react-router-dom";

export default function MaterialInstitutionCard({ 
    getApi, 
    insertApi, 
    deleteApi, 
    basePath, 
    addLabel,
    categoryTitle
}) {
  const { file, setFile } = useContext(navContext);
  const { Endpoint } = useContext(navContext);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [instruction, setInstruction] = useState("");
  const [obj, setObj] = useState([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const email = localStorage.getItem("userMail");
  const navigate = useNavigate();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
        const newName = file.name.replaceAll(" ", "-");
        const newFile = new File([file], newName, { type: file.type });
        setFile(newFile);
    }
  };

  const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
  });

  const handleCardClick = (d) => {
    if (d.name !== addLabel) {
      navigate(`${basePath}/${d.sno}`, { state: { subjectName: d.name } });
    } else {
      setOpen(true);
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  const getCourses = async () => {
    try {
      const res = await axios.post(`${Endpoint}${getApi}`, { adminId: email });
      if (res.data && res.data.length > 0) {
        const mapped = res.data.map((item) => ({
          img: item.img ? `${Endpoint}admin/upload/${item.img}` : Book,
          name: item.subject_name || item.category_name || item.prelims_name || item.mains_name || item.paper_name || item.year_name || item.test_name || item.institution_name,
          sno: item.sno
        }));
        setObj(mapped);
      } else {
        setObj([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setObj([]);
    }
  };

  const handleDeleteClick = (sno) => {
    setItemToDelete(sno);
    setDeleteDialogOpen(true);
  };

  const handleDeleteClose = () => {
    setDeleteDialogOpen(false);
    setItemToDelete(null);
  };

  const CardDelete = async () => {
    if (!itemToDelete) return;

    try {
      await axios.delete(`${Endpoint}${deleteApi}`, {
        data: { adminId: email, subjectId: itemToDelete, paperId: itemToDelete, institutionId: itemToDelete, mainsId: itemToDelete },
      });
      getCourses();
      handleDeleteClose();
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  useEffect(() => {
    getCourses();
  }, [getApi]);

  return (
    <div>
      <Container fluid>
        <Row style={{ marginTop: "20px", justifyContent: "flex-start" }}>
          {obj.map((d, index) => (
            <Col key={index} xs={12} sm={12} md={6} lg={4} xl={3} style={{ marginBottom: "20px" }}>
              <div className="Div d-flex flex-column p-3 service-div shadow w-100 h-100">
                <div style={{ textAlign: "right" }}>
                  <button onClick={(e) => { e.stopPropagation(); handleDeleteClick(d.sno); }} className="del" style={{ border: "none", backgroundColor: "white" }}>
                    <DeleteIcon />
                  </button>
                </div>
                
                <div style={{ textAlign: "center" }} onClick={() => handleCardClick(d)}>
                  <img src={d.img} alt="subject" height="70px" />
                </div>
                <div style={{ paddingTop: "10px" }} onClick={() => handleCardClick(d)}>
                  <Typography style={{ fontWeight: 600, textAlign: "center" }}>
                    {d.name}
                  </Typography>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteClose}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle id="delete-dialog-title">
          {"Confirm Delete"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            Are you sure you want to delete this material item?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteClose} color="primary">
            Cancel
          </Button>
          <Button onClick={CardDelete} color="error" autoFocus variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
