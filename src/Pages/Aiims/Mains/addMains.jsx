import React, { useEffect, useState } from 'react'
import './style.css'
import { Typography } from '@mui/material'
import { Container,Row,Col } from 'react-bootstrap'
import { NavLink, useNavigate, useParams } from 'react-router-dom'
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { PATH } from '../../../constants/routeConstants'
import CustomBreadCrumbs from '../../../components/Common/CustomBreadcrumbs'
import { useContext } from 'react'
import { navContext } from '../../../context/navContext'
import axios from 'axios'
import * as XLSX from "xlsx";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';


export default function AddMains() {

  const Navigate = useNavigate()

  const handleDownloadTemplate = () => {
    // Create a new workbook
    const wb = XLSX.utils.book_new();
    
    // Define headers and data
    const headers = ["questionText", "option1", "option2", "option3", "option4", "answer"];
    const data = [headers]; // Start with headers row
    
    // Create worksheet
    const ws = XLSX.utils.aoa_to_sheet(data);
    
    // Add the worksheet to the workbook
    XLSX.utils.book_append_sheet(wb, ws, "Template");
    
    // Generate an XLSX file and initiate download
    XLSX.writeFile(wb, "template.xlsx");
  };
  const {sno , lastId}=useParams();
  const email = localStorage.getItem("userMail");
  const {Endpoint}=useContext(navContext);
  const[input,setInput]=useState('');
  const [category, setcategory] = useState('');
  const [time, setTime] = useState('');
const [index, setIndex] = useState(0);
  const handleChange = (event) => {
    setcategory(event.target.value);
  };
//  const {sno}=useParams()
const timechange = (event) => {
  setTime(event.target.value);
  console.log("Selected time:", event.target.value); // Logs the current value of the event
};

useEffect(() => {
  console.log("Updated time state:", time); // Logs when the time state is updated
}, [time]);

  const { setInput: setNavInput } = useContext(navContext);
  //  const { input, setInput } = useContext(navContext);
  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    
    { label: "கட்டாயத் தமிழ் தகுதி தேர்வு", path: PATH.MAINSCARD},
    { label: "Institution", path: PATH.MAINSINSTITUTION },
    { label: "Add Institution", path: PATH.ADDMAINS},

  ];
  const [openBtn, setOpenBtn] = React.useState(false);
  const handleClickOpenBtn =  () => {
    setOpenBtn(true);
    
  };
   const handleClickcloseBtn = () => {
     setOpenBtn(false);
     console.log(input);
   };
  const handlechange =(event)=>
  {
setInput(event.target.value)
setNavInput(event.target.value)
  console.log(`Input ID: ${event.target.id}`);
  }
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
        mainsId: sno,
        paperName: input,
        questions: excelData,
      });
      console.log(excelData);
    };

    reader.readAsArrayBuffer(file);
  }

  
const [Data, setData] = useState(() => {
  const storedData = localStorage.getItem("selectedFileData");
  return {
    
      adminId:email,
      mainsId: sno,
      paperName :input,
    
    questions: storedData ? JSON.parse(storedData) : [],
  };
});
 
  const SendApi = async () => {
    const updatedData = { ...Data, duration: time };
    try {
      const response = await axios.post(
        `${Endpoint}admin/post/A_InsertMainsQuestion.php`, 
        updatedData
      ); 
      
      Navigate(`/mainsinstitution/${sno}`);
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
    // Send();
    // response();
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
                  // key={index}
                  type="text"
                  className="Number"
                  onChange={handlechange}
                  value={input}
                  // id={`input-${index}`}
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
                <button className="SubBtn" onClick={handleClickOpenBtn}>
                  SUBMIT
                </button>
                <NavLink to={`/subinstitution/${input}`}>
                  <button className="SubBtn1">CANCEL</button>
                </NavLink>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      <Dialog
        // onClose={handleClose}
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
          <button className="Submit1" onClick={handleDownloadTemplate}
          >Download Template</button>

          <label
            htmlFor="fileInput"
           
            style={{ textAlign: "center", alignContent: "center",}}
            className="Submit1"
          >
            Upload Questions
          </label>
          {/* This hidden input is used to select the file */}
          <input
            type="file"
            id="fileInput"
            onChange={handleFile}
            style={{
              display: "none",
            }}
            // className="submit1"
          />
          {/* </NavLink> */}
        </DialogContent>
      </Dialog>
    </div>
  );
}
