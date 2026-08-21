import React, { useEffect, useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import institution from "../../assets/images/vadakk.png";
import { Typography } from "@mui/material";
import "./CardStyle.css";
import { NavLink, useParams } from "react-router-dom";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { PATH } from "../../constants/routeConstants";
import CustomBreadCrumbs from "../../components/Common/CustomBreadcrumbs";
import { useContext } from "react";
import { navContext } from "../../context/navContext";
import axios from "axios";
import * as XLSX from "xlsx";
import DeleteIcon from "@mui/icons-material/Delete";
import TextField from '@mui/material/TextField';
import { useLocation } from "react-router-dom";
import ImageIcon from '@mui/icons-material/Image';
import { useNavigate } from "react-router-dom";

export default function YearInstitution() {
  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "Free Mock Test", path: PATH.YEARMCQ },
    { label: "Institution", path: PATH.YEARINSTITUTION },
  ];
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [openFirstDialog, setOpenFirstDialog] = useState(false);
  const [openSecondDialog, setOpenSecondDialog] = useState(false);
   const[paper,setPaper]=useState([]);
  const [open, setOpen] = useState(false);
  const {Endpoint}=useContext(navContext);
  const [files,setFiles]=useState([]);
  const [time,setTime]=useState('');
const email=localStorage.getItem("userMail");
const location = useLocation();
const institutionName = location.state?.institutionName;
const Navigate=useNavigate();
  const { sno} = useParams();

  const handleDownloadTemplate = () => {
    // Create a new workbook
    const wb = XLSX.utils.book_new();
    
    // Define headers and data
    const headers = ["questionText","image", "option1", "option2", "option3", "option4", "answer"];
    const data = [headers]; // Start with headers row
    
    // Create worksheet
    const ws = XLSX.utils.aoa_to_sheet(data);
    
    // Add the worksheet to the workbook
    XLSX.utils.book_append_sheet(wb, ws, "Template");
    
    // Generate an XLSX file and initiate download
    XLSX.writeFile(wb, "template.xlsx");
  };

  const handleChange = (event) => {
    setYear(event.target.value);
  };

  const handleChanged = (event) => {
    setMonth(event.target.value);
  };

  const handleCloseFirstDialog = () => {
    setOpenFirstDialog(false);
  };

  const handleCloseSecondDialog = () => {
    setOpenSecondDialog(false);
  };

  const handleOpenSecondDialog = () => {
    setOpenFirstDialog(false);
    setOpenSecondDialog(true);
  };

  const handleOpenFirstDialog = () => {
    setOpenFirstDialog(true);
  };
  const handleOpen = () => {
    setOpen(true);
  };
  const timechange = (event) => {
    setTime(event.target.value);
    console.log("Selected time:", event.target.value); // Logs the current value of the event
  };

  useEffect(() => {
    console.log("Updated time state:", time); // Logs when the time state is updated
  }, [time]);

  const handleClose = () =>{
  setOpen(false)
    
  }

  const handleFileChange = (event) => {
    setFiles(event.target.files);
    console.log(files);
  };

  const handleImage =() =>{
    Navigate('/image');
  }


  const [Data, setData] = useState(() => {
    const storedData = localStorage.getItem("selectedFileData");
    return {
      adminId: email,
      institutionId: "",
      year: "",
      month: "",
      duration:'',
      questions: storedData ? JSON.parse(storedData) : [],
    };
  });

  function handleFile(e) {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = (event) => {
      const data = new Uint8Array(event.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      let excelData = XLSX.utils.sheet_to_json(sheet);

      // Modify each row
      excelData = excelData.map((row) => {
        const modifiedRow = {};

        for (const key in row) {
          let value = row[key];

          // Trim all string values
          if (typeof value === "string") {
            value = value.trim();

            // Prepend two spaces if value starts with "../upload"
            if (value.startsWith("../upload")) {
              value = "  " + value;
            }
          }

          modifiedRow[key] = value;
        }

        return modifiedRow;
      });

      setData({
        ...Data,
        institutionId: sno,
        year: year,
        month: month,
        duration:time,
        questions: excelData,
      });
    };

    reader.readAsArrayBuffer(file);
  }

  useEffect(() => {
    if (Data.questions.length > 0) {
      SendApi();
    }
    response()
  }, [Data.questions]);

  const SendApi = async () => {
    try {
      const response = await axios.post(
        `${Endpoint}admin/post/A_InsertPmcqQuestion.php`,
        Data
      );
      setMonth("");
      setYear("");
     if(response.data.message){
       console.log(response.data.message);
     }else{
      console.log(response.error);
      
     }
     
      window.location.href = `/yearinstitution/${sno}`;
    }catch (error) {
      let errorMessage = "An unexpected error occurred.";
  
      if (error.response && error.response.data) {
        // Parse the JSON error data if it's a string
        try {
          const errorData = typeof error.response.data === 'string'
            ? JSON.parse(error.response.data)
            : error.response.data;
  
          if (typeof errorData === 'object' && errorData.error) {
            errorMessage = errorData.error; // Extract the 'error' field from the JSON
          } else {
            errorMessage = JSON.stringify(errorData); // Fallback if the 'error' field is not present
          }
        } catch (parseError) {
          // Handle JSON parsing errors
          errorMessage = "Failed to parse error response.";
        }
      } else {
        errorMessage = error.message;
      }
  
      alert("Error posting questions: " + errorMessage);
    }
  };

 const response =async()=>
 {
  try 
  {
    const res = await axios.post(
      `${Endpoint}admin/get/A_ViewPmcqPaper.php`,
      {
        adminId:email,
        id: sno,
      }
      
    );
     setPaper(res.data);
  }
  catch(error)
  {
      console.error("Error adding new item:", error);
  }
 }
 const CardDelete = async (sno) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this subject?"
  );
  if (!confirmDelete) return;
  // setclick(true);
  try {
    const res = await axios.delete(
      `${Endpoint}admin/delete/A_deletePMCQPaper.php`,
      {
        data: {
          adminId:email,
          paperId: sno,
        },
      }
    );
    response();
  } catch (error) {
    console.error("Error fetching course data:", error);
  }
};

useEffect(() => {
  response();
}, []);

const image = async () => {
  const formData = new FormData();
  formData.append("adminId", email);

  // Append each file to FormData
  Array.from(files).forEach((file) => {
    formData.append("files[]", file);
  });

  try {
    const res = await axios.post(
      `${Endpoint}admin/post/A_InsertImages.php`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    setOpen(false);
    console.log("Images uploaded successfully:", res.data);
  } catch (error) {
    console.error("Error uploading images:", error);
  }
};


  return (
    <div style={{ backgroundColor: "white", padding: "10px" }}>
      <div style={{ padding: "25px" }}>
        <CustomBreadCrumbs items={BreadcrumbItems} />
      </div>
      <Container fluid style={{ paddingLeft: "27px", paddingRight: "27px" }}>
        <Row>
          <Col xs={12} sm={12} md={12} lg={12} xl={12} className="title1">
            <div>
              {/* <img src={institution}  /> */}
            </div>
            &nbsp;&nbsp;
            <div>
            <Typography  style={{ fontWeight: 700, paddingTop: "10px" }}>
            {institutionName ? institutionName : "Institution Not Found"}
      </Typography>
           

            </div>
            
          </Col>
        </Row>
      </Container> 
      <div className="TotalBox">
        
            <Container fluid className="MainBox">
              <Row >
                 {Array.isArray(paper) && paper.map((item, index) => {
                  return (
                    <Col  xs={12} sm={12} md={6} lg={4} xl={4}  key={item.sno}  style={{padding:'10px'}} className="MainBox">
                    <div className="box">
                      <NavLink
                        to={`/pmcqtablepage/${item.sno}/${sno}`}
                        style={{ textDecoration: "none" }}
                      >
                        <button
                          style={{
                            backgroundColor: "white",
                            border: "none",
                            paddingTop: "5px",
                          }}
                        >
                          {item.year} {item.month}  Paper
                        </button>
                        &nbsp;&nbsp;&nbsp;&nbsp;
                      </NavLink>
                      <button onClick={() => CardDelete(item.sno)} className="delete" style={{border:"none",backgroundColor:"white",height:"20px"}}><DeleteIcon/></button>
                    </div>
                    <NavLink
                      to={`/uploadtest/${item.institution_id}/${item.sno}`}
                      style={{ textDecoration: "none", marginLeft: "20px" }}
                    >
                      <div style={{ display: "flex", marginLeft: 160 }}>
                        View Questions
                      </div>
                    </NavLink>
                  </Col>
                  )
                })}
              </Row>
            </Container>
          
        <div className="BtnBox" style={{display:"flex",justifyContent:"space-around"}}>
          <button className="Btn" onClick={handleOpenFirstDialog}>
            Upload Questions
          </button>
          <button className="Btn" onClick={handleOpen}>
            Upload Images
          </button>
          <button className="Btn" onClick={handleImage}>
            <ImageIcon/>&nbsp; Image url
          </button>

        </div>
      </div>
      <Dialog
        open={openFirstDialog}
        aria-labelledby="customized-dialog-title"
      >
        <DialogTitle
          sx={{ m: 0, p: 2 }}
          id="customized-dialog-title"
          style={{
            fontWeight: 600,
            textAlign: "center",
            backgroundColor: "#f3e9dc",
          }}
        >
          Add Academic Year
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleCloseFirstDialog}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent
          dividers
          style={{
            backgroundColor: "#f3e9dc",
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <Typography>Choose Year</Typography>
          <div style={{ display: "flex" }}>
            <FormControl
              sx={{ m: 1, minWidth: 150, backgroundColor: "white" }}
              size="small"
            >
              <InputLabel id="demo-select-small-label">Year</InputLabel>
              <Select
                labelId="demo-select-small-label"
                id="demo-select-small"
                value={year}
                label="Year"
                onChange={handleChange}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                <MenuItem value={2010}>2010</MenuItem>
                <MenuItem value={2011}>2011</MenuItem>
                <MenuItem value={2012}>2012</MenuItem>
                <MenuItem value={2013}>2013</MenuItem>
                <MenuItem value={2014}>2014</MenuItem>
                <MenuItem value={2016}>2016</MenuItem>
                <MenuItem value={2017}>2017</MenuItem>
                <MenuItem value={2018}>2018</MenuItem>
                <MenuItem value={2019}>2019</MenuItem>
                <MenuItem value={2020}>2020</MenuItem>
                <MenuItem value={2021}>2021</MenuItem>
                <MenuItem value={2022}>2022</MenuItem>
                <MenuItem value={2023}>2023</MenuItem>
                <MenuItem value={2024}>2024</MenuItem>
                <MenuItem value={2025}>2025</MenuItem>
                <MenuItem value={2026}>2026</MenuItem>
              </Select>
            </FormControl>
            <FormControl
              sx={{ m: 1, minWidth: 150, backgroundColor: "white" }}
              size="small"
            >
              
              <TextField id="outlined-basic" label="Name" variant="outlined" size="small" value={month}  onChange={handleChanged}/>
             
            </FormControl>
          </div>
          <FormControl  style={{
                  display: "flex",
                  flexDirection: "column",
                  backgroundColor:"white",
                  // width: "220px",
                  marginBottom: "10px",
                  marginTop:"10px"
                }}>
              <InputLabel id="demo-simple-select-label">Duration</InputLabel>
              <Select
  labelId="demo-simple-select-label"
  id="demo-simple-select"
  value={time}
  label="Duration"
  onChange={timechange}
>
  <MenuItem value="60">1 hour</MenuItem>
  <MenuItem value="120">2 hour</MenuItem>
  <MenuItem value="180">3 hour</MenuItem>
  <MenuItem value="90">90 mins</MenuItem>
</Select>
</FormControl>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "20px", 
            }}
          >
            <button
              className="Submit"
              autoFocus
              onClick={handleOpenSecondDialog}
            >
              Submit
            </button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        
        open={openSecondDialog}
        aria-labelledby="customized-dialog-title"
      
      >
        <IconButton
          aria-label="close"
          onClick={handleCloseSecondDialog}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent
          dividers
          style={{ display: "flex", justifyContent: "space-between" }}
        >
          <button className="Submit1" onClick={handleDownloadTemplate}
          >Download Template</button>
          
          <label
            htmlFor="fileInput"
            style={{ textAlign: "center", alignContent: "center",}}
            className="Submit1"
          >
            Upload Questions
          </label>
          <input
            type="file"
            id="fileInput"
            onChange={handleFile}
            style={{
              display: "none",
            }}
          />
        
        </DialogContent>
      </Dialog>
      <Dialog
      open={open}
      keepMounted
      onClose={handleClose}
      aria-describedby="alert-dialog-slide-description"
    >
      <DialogTitle>Upload Images</DialogTitle>
      <IconButton
        aria-label="close"
        onClick={handleClose}
        sx={{
          position: "absolute",
          right: 8,
          top: 8,
          color: (theme) => theme.palette.grey[500],
        }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent>
        <label htmlFor="file-upload">Upload Images</label>
        <TextField
          id="file-upload"
          type="file"
          inputProps={{ multiple: true }}
          onChange={handleFileChange}
          fullWidth
          variant="outlined"
        />
      </DialogContent>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Button
          style={{
            width: "200px",
            margin: "10px",
            backgroundColor: "green",
            border: "none",
            color: "white",
          }}
          onClick={image}
        >
          Submit
        </Button>
      </div>
    </Dialog>

    </div>
  );
}
