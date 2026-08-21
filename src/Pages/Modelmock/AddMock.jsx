// import React, { useState, useContext, useEffect } from 'react';
// import { YEARMCQStyle } from '../YearMCQ/style';
// import { Button, Typography } from '@mui/material';
// import CustomBreadCrumbs from '../../components/Common/CustomBreadcrumbs';
// import { PATH } from '../../constants/routeConstants';
// import { NavLink, useNavigate, useParams } from 'react-router-dom';
// import axios from 'axios';
// import { navContext } from '../../context/navContext';

// export default function AddMock() {
//   const navigate = useNavigate();
//   const { mcqname, setMcqname } = useContext(navContext);
//   const { sno, id } = useParams();
//   const [stages, setStages] = useState([]);
//   const [selectedStage, setSelectedStage] = useState('');
//   const { Endpoint } = useContext(navContext);
//   const email = localStorage.getItem("userMail");

//   const BreadcrumbItems = [
//     { label: "Dashboard", path: PATH.DASHBOARD },
//     { label: "TNSET-UGCET", path: PATH.MODELMOCK },
//     { label: "Institution", path: PATH.MODELINSTITUTION },
//     { label: "Add Question", path: PATH.ADDMOCK },
//   ];

//   const fetchData = async () => {
//     try {
//       const res = await axios.post(
//         `${Endpoint}admin/get/A_ViewStage.php`,
//         {
//           adminId: email,
//           institution_id: sno
//         }
//       );
//       console.log("Stages:", res.data);
//       setStages(res.data);
//     } catch (error) {
//       console.error("Error fetching stages:", error);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const handleStageChange = (event) => {
//     setSelectedStage(event.target.value);
//   };

//   const handlechanged = (event) => {
//     setMcqname(event.target.value);
//   };

//   const MainBox = {
//     backgroundColor: "#f3e9dc",
//     width: "50vw",
//     boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
//     margin: "30px",
//   };

//   const bodystyle = {
//     display: "flex",
//     justifyContent: "center",
//   };

//   const second = {
//     backgroundColor: "#707070",
//     height: "50px",
//     width: "50px",
//     borderRadius: "50%",
//     marginLeft: "10px",
//   };

//   const div1 = {
//     display: "flex",
//     justifyContent: "center",
//     marginTop: "30px",
//   };

//   const step = {
//     paddingTop: "3px",
//     width: "210px",
//     display: "flex",
//     justifyContent: "space-between",
//   };

//   const MainText = {
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     flexDirection: "column",
//     paddingTop: "50px",
//   };

//   const TextB = {
//     backgroundColor: "#DEE2DF",
//     border: "none",
//     borderRadius: "5px",
//     outline: "none",
//     paddingLeft: "10px",
//     height: "30px",
//     width: "230px",
//     fontSize: "12px",
//   };

//   const btn1 = {
//     border: "none",
//     backgroundColor: "#183A1D",
//     color: "white",
//     height: "35px",
//     width: "230px",
//     borderRadius: "5px",
//   };

//   const btn2 = {
//     border: "none",
//     backgroundColor: "white",
//     color: "black",
//     height: "35px",
//     width: "230px",
//     borderRadius: "5px",
//     boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
//   };

//   return (
//     <div>
//       <YEARMCQStyle>
//         <div style={{ padding: "20px" }}>
//           <CustomBreadCrumbs items={BreadcrumbItems} />
//         </div>
//         <div style={bodystyle}>
//           <div style={MainBox}>
//             <Typography style={{ fontWeight: 700, paddingTop: "10px", textAlign: "center" }}>Add Question</Typography>
//             <hr style={{ border: "1px solid black" }} />
//             <div style={div1}>
//               <div className='circle'>
//                 <div className='inner-circle'></div>
//               </div>
//               <div className='line'></div>
//               <div style={second}></div>
//             </div>
//             <div style={{ display: 'flex', justifyContent: "center" }}>
//               <div style={step}>
//                 <Typography style={{ fontSize: "12px" }}>Step 1</Typography>
//                 <Typography style={{ fontSize: "12px" }}>Step 2</Typography>
//               </div>
//             </div>
//             <div style={{ display: 'flex', justifyContent: "center" }}>
//               <div style={step}>
//                 <Typography style={{ fontSize: "12px" }}>In Progress</Typography>
//                 <Typography style={{ fontSize: "12px" }}>Pending</Typography>
//               </div>
//             </div>

//             <div style={MainText}>
//               <div style={{ marginTop: "15px", display: "flex", justifyContent: "space-between", width: "380px" }}>
//                 <div><label>Choose Stages</label></div>
//                 <div>
//                   <select style={TextB} value={selectedStage} onChange={handleStageChange}>
//                     <option value="">Select a stage</option>
//                     {stages.map((stage) => (
//                       <option key={stage.sno} value={stage.sno}>{stage.stage_name}</option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//               <div style={{ marginTop: "15px", display: "flex", justifyContent: "space-between", width: "380px" }}>
//                 <div><label>Model MCQ</label></div>
//                 <div><input type='text' style={TextB} value={mcqname} onChange={handlechanged} required /></div>
//               </div>
//             </div>
//             <div>
//               <div style={{ display: "flex", justifyContent: "center" }}>
//                 <NavLink to={`/addmock1/${sno}/${selectedStage}`}>
//                   <div style={{ marginTop: "30px", display: "flex", justifyContent: "center", width: "530px" }}>
//                     <button style={btn1}>NEXT</button>
//                   </div>
//                 </NavLink>
//               </div>
//               <div style={{ display: "flex", justifyContent: "center", marginBottom: "40px" }}>
//                 <div style={{ marginTop: "10px", display: "flex", justifyContent: "center", width: "530px" }}>
//                   <NavLink to="/modelinstitution">
//                     <button style={btn2}>CANCEL</button>
//                   </NavLink>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </YEARMCQStyle>
//     </div>
//   );
// }

import React, { useEffect, useState,useContext } from 'react'
import BreadcrumbsComp from '../../components/Common/BreadCrumbs'
import '../SubjectMcq/style.css'
import { InputLabel, MenuItem, Select, Typography } from '@mui/material'
import { Container,Row,Col} from 'react-bootstrap'
import { NavLink, useParams } from 'react-router-dom'
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { PATH } from '../../constants/routeConstants'
import CustomBreadCrumbs from '../../components/Common/CustomBreadcrumbs'
import FormControl from "@mui/material/FormControl";
import axios from 'axios'
import * as XLSX from "xlsx";
import { navContext } from '../../context/navContext'

export default function AddMock() {
  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "PG-TRB TEST BATCH", path: PATH.MODELMOCK },
    { label: "Institution", path: PATH.MODELINSTITUTION },
    { label: "Add Question", path: PATH.ADDMOCK },
  ];
  const [openBtn, setOpenBtn] = React.useState(false);
  const [category, setcategory] = useState("");
  const [mcq,setMcq]=useState('');
const email=localStorage.getItem("userMail");
const {Endpoint}=useContext(navContext);
const {sno}=useParams();
const [time, setTime] = useState('');
   const {mcqid, setMcqid} = useContext(navContext);

const timechange = (event) => {
  setTime(event.target.value);
  console.log("Selected time:", event.target.value); // Logs the current value of the event
};

useEffect(() => {
  console.log("Updated time state:", time); // Logs when the time state is updated
}, [time]);
const handleDownloadTemplate = () => {
  // Create a new workbook
  const wb = XLSX.utils.book_new();
  
  // Define headers and data
  const headers = ["questionText", "image", "option1", "option2", "option3", "option4", "answer"];
  const data = [headers]; // Start with headers row
  
  // Create worksheet
  const ws = XLSX.utils.aoa_to_sheet(data);
  
  // Add the worksheet to the workbook
  XLSX.utils.book_append_sheet(wb, ws, "Template");
  
  // Generate an XLSX file and initiate download
  XLSX.writeFile(wb, "template.xlsx");
};
  const modelchange=(event)=>
  {
    setMcq(event.target.value)
  }
 const handleChange = (event) => {
   setcategory(event.target.value);
 };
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
       mcqName: mcq,
       duration:time,
       mcqId:mcqid,
       category:category,
       questions: excelData,
     });
     console.log(excelData);
   };

   reader.readAsArrayBuffer(file);
 }
  const handleClickOpenBtn = () => {
    setOpenBtn(true);
  };

  const handleClickcloseBtn=()=>{
    setOpenBtn(false);
  }
  const fetchmcqid = async () => {
    try {
      const res = await axios.post(
        `${Endpoint}admin/get/A_ViewMCQId.php`,
        {
          adminId: email,
          mcqname: mcq,
        }
      );
  
      console.log(res.data);
      setMcqid(res.data);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  

  const handleClickOpen =async () => {
      
    try{
       const currentDate = new Date().toISOString().split("T")[0];
      const res = await axios.post(
        `${Endpoint}admin/post/A_InsertModelMockMeta.php`,
        {
          adminId: email,
          institutionId: sno,
          mcqName: mcq,
          date: currentDate,
          duration:time,
        }
      );
      fetchmcqid();
      setOpenBtn(true);
       console.log("New item added:", res.data);
    }
    catch (error) {
console.error("Error fetching data:", error);
  }
};
 
  
  const [Data, setData] = useState(() => {
    const storedData = localStorage.getItem("selectedFileData");
    return {
      adminId:email,
      institutionId: sno,
          mcqName: mcq,
          duration:time,
          mcqId:mcqid,
      questions: storedData ? JSON.parse(storedData) : [],
    };
  }); 
 
  const SendApi = async () => {
    const updatedData = { ...Data, duration: time };
    try {
      const response = await axios.post(
        `${Endpoint}admin/post/A_InsertModelMockQuestion.php`,
        updatedData
      );
      window.location.href = `/modelinstitution/${sno}`;
    } catch (error) {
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
  useEffect(() => {
    if (Data.questions.length > 0) {
      SendApi();
    }
  }, [Data.questions]);
  return (
    <div style={{ backgroundColor: "white", height: "90vh" }}>
      <div style={{ padding: "25px" }}>
        <CustomBreadCrumbs items={BreadcrumbItems} />
      </div>
      <Container className="Main">
        <Row>
          <Col>
            <div className="Sub">
              <Typography
                style={{
                  fontWeight: 600,
                  textAlign: "center",
                  paddingTop: "10px",
                }}
              >
                Add Questions
              </Typography>
              <hr style={{ border: "1px solid black" }} />
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  // height: "100px",
                }}
              >
                <Typography>Model MCQ</Typography>
                <input
                  type='text' 
                  className="Number"
                  value={mcq}
                  onChange={modelchange}
                />
              </div>
              {/* <FormControl
                style={{
                  display: "flex",
                  flexDirection: "column",
                  marginLeft: "200px",
                  width: "220px",
                  marginBottom: "10px", 
                  marginTop:"10px"
                }}
              >
                <InputLabel id="demo-simple-select-label">Category</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={category}
                  label="Category"
                  onChange={handleChange}
                >
                  <MenuItem value="standard">Standard</MenuItem>
                  <MenuItem value="premium">Premium</MenuItem>
                </Select>
              </FormControl> */}
              <FormControl  style={{
                  display: "flex",
                  flexDirection: "column",
                  marginLeft: "200px",
                  width: "220px",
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
                  flexDirection: "column",
                  marginLeft: "200px",
                }}
              >
                <button className="SubBtn" onClick={handleClickOpen}>
                  SUBMIT
                </button>
                <NavLink to="/subinstitution">
                  <button className="SubBtn1">CANCEL</button>
                </NavLink>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      <Dialog
       
        aria-labelledby="customized-dialog-title"
        open={openBtn}
      >
        <IconButton
          aria-label="close"
          onClick={handleClickcloseBtn}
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
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <button className="Submit1" onClick={handleDownloadTemplate}>Download Template</button>

          <label
            htmlFor="fileInput"
            style={{
             
              textAlign: "center",
              alignContent: "center",
            }}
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
    </div>
  );
}

