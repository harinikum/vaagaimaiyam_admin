import React, { useContext, useEffect,useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import FilterListIcon from "@mui/icons-material/FilterList";
import DropDown from "./DropDown";
import axios from "axios";
import Pagination from "@mui/material/Pagination";
import Button from "@mui/material/Button";
import * as XLSX from "xlsx";
import { navContext } from "../../../context/navContext";

export default function TestTable() {
  const { Endpoint } = useContext(navContext);

  const [rows, setRows] = React.useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const email=localStorage.getItem("userMail");

  useEffect(() => {
    table(currentPage);
  }, [currentPage, loaded]);
  
  const handleChange1 = (event, value) => {
    setCurrentPage(value);
  };
  // let sno=1;
  let itemsPerPage;
  totalPages ==1?itemsPerPage=50:itemsPerPage=10;
  const formatBatchName = (val) => {
    if (!val) return "Regular";
    const lower = val.toString().toLowerCase().trim();
    if (lower === "regular") return "Regular";
    if (lower === "test batch" || lower === "testbatch") return "Test Batch";
    return val.toString().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const table = async (page) => {
    try {
      const response = await axios.post(
        `${Endpoint}admin/get/A_ViewStudentreportDetails.php?page=${page}`,
         {
           adminId:email,
         }
      );
      
      const data = Array.isArray(response.data) ? response.data : [];
      
      const newData = data.map((item, i) => ({
        id: i + 1,
        name: item.username || "N/A",
        email: item.email || "N/A",
        district: item.district || "N/A",
        mobileno: item.mobileno || "N/A",
        dob: item.dob || "N/A",
        gender: item.gender || "N/A",
        batch_name: formatBatchName(item.plan_category || item.batch_name),
        plan_join_date: item.plan_join_date || "N/A",
        pstm: item.pstm || "N/A",
        plan: item.plan_category || "N/A",
        course: item.course || "N/A",
        qualification: item.qualification || "N/A",
        profile_image: item.profile_image || null
      }));

      setRows(newData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // ─── Download ALL student records as Excel ──────────────────────────────────
  const handleDownloadExcel = async () => {
    setDownloading(true);
    try {
      const pagesCount = totalPages.pages || 1;
      let allStudents = [];

      // Fetch every page from the backend sequentially
      for (let p = 1; p <= pagesCount; p++) {
        const response = await axios.post(
          `${Endpoint}admin/get/A_ViewStudentreportDetails.php?page=${p}`,
          { adminId: email }
        );
        const pageData = Array.isArray(response.data) ? response.data : [];
        allStudents = [...allStudents, ...pageData];
      }

      // Define column headers matching the table
      const headings = [
        "Sno", "Name", "District", "Mobile No", "DOB", "Gender",
        "Batch Name", "Plan Join Date", "PSTM", "Plan", "Course", "Qualification"
      ];

      // Map raw API fields to worksheet rows (Image column skipped for Excel)
      const dataRows = allStudents.map((item, i) => [
        i + 1,
        item.username || "N/A",
        item.district || "N/A",
        item.mobileno || "N/A",
        item.dob || "N/A",
        item.gender || "N/A",
        formatBatchName(item.plan_category || item.batch_name),
        item.plan_join_date || "N/A",
        item.pstm || "N/A",
        item.plan_category || "N/A",
        item.course || "N/A",
        item.qualification || "N/A"
      ]);

      const wb = XLSX.utils.book_new();
      const ws = XLSX.utils.aoa_to_sheet([headings, ...dataRows]);
      XLSX.utils.book_append_sheet(wb, ws, "All Student Reports");
      XLSX.writeFile(wb, "All_Student_Reports.xlsx");
    } catch (error) {
      console.error("Failed to download excel reports:", error);
      alert("Error generating Excel file. Please try again.");
    } finally {
      setDownloading(false);
    }
  };
  // ────────────────────────────────────────────────────────────────────────────
  const pagination = async () => {
    try {
      const response = await axios.post(
        `${Endpoint}admin/get/A_StudentReportPagination.php`, {
          adminId: email
        }
      );

      setLoaded(true);

      // const { totalPages } = response.data;
      setTotalPages(response.data || []);
      console.log(totalPages);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    pagination();
  }, []);


  const Tbhead={
    fontWeight:"bold"
  }
  return (
    <>
      <div
        style={{
          padding: "10px",
          backgroundColor: "#f1f1f1",
          borderRadius: "10px",
        }}
      >
        <div
          className="table-head"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: "10px",
          }}
        >
          <div className="d1">
            <h5 style={{ margin: 0 }}>Students Reports</h5>
          </div>
          <Button
            variant="contained"
            disabled={downloading}
            onClick={handleDownloadExcel}
            style={{
              backgroundColor: downloading ? "#999" : "#5e3023",
              color: "#fff",
              textTransform: "none",
              fontWeight: "bold",
              fontSize: "13px",
              padding: "6px 18px",
              borderRadius: "6px",
              boxShadow: "none",
            }}
          >
            {downloading ? "Downloading..." : "⬇ Download Excel"}
          </Button>
        </div>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow 
              style={{ backgroundColor: "#E1EEDE" }}
              >
                <TableCell style={Tbhead}>Sno</TableCell>
                <TableCell style={Tbhead} align="left">Image</TableCell>
                <TableCell style={Tbhead} align="left">name</TableCell>
                <TableCell style={Tbhead} align="left">District</TableCell>
                <TableCell style={Tbhead} align="left">Mobile No</TableCell>
                <TableCell style={Tbhead} align="left">DOB</TableCell>
                <TableCell style={Tbhead} align="left">Gender</TableCell>
                <TableCell style={Tbhead} align="left">Batch Name</TableCell>
                <TableCell style={Tbhead} align="left">Plan Join date</TableCell>
                <TableCell style={Tbhead} align="left">PSTM</TableCell>
                <TableCell style={Tbhead} align="left">Plan</TableCell>
                <TableCell style={Tbhead} align="left">Course</TableCell>
                <TableCell style={Tbhead} align="left">Qualification</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, i) => (
                <TableRow
                  key={i}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {i + 1}
                  </TableCell>
                  <TableCell align="left">
                    {row.profile_image ? (
                      <img
                        src={`${Endpoint.replace("controllers/api/User/", "").replace("controllers/api/", "")}${row.profile_image}`}
                        alt={row.name}
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "1px solid #ddd"
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "50%",
                          backgroundColor: "#ccc",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#fff",
                          fontSize: "14px",
                          fontWeight: "bold",
                        }}
                      >
                        {row.name ? row.name.charAt(0).toUpperCase() : "S"}
                      </div>
                    )}
                  </TableCell>
                  <TableCell align="left">{row.name}</TableCell>
                  <TableCell align="left">{row.district}</TableCell>
                  <TableCell align="left">{row.mobileno}</TableCell>
                  <TableCell align="left">{row.dob}</TableCell>
                  <TableCell align="left">{row.gender}</TableCell>
                  <TableCell align="left">{row.batch_name}</TableCell>
                  <TableCell align="left">{row.plan_join_date}</TableCell>
                  <TableCell align="left">{row.pstm}</TableCell>
                  <TableCell align="left">{row.plan}</TableCell>
                  <TableCell align="left">{row.course}</TableCell>
                  <TableCell align="left">{row.qualification}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        
      </div>
      <div style={{display:"flex",justifyContent:"flex-end",marginTop:"10px"}}>
        {loaded && (
                <Pagination
                  count={totalPages.pages}
                  page={currentPage}
                  onChange={handleChange1}
                  shape="rounded"
                  style={{backgroundColor: "#e1eede",}}
                />
              )}
        </div>
    </>
  );
}
