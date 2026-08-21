import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { navContext } from "../../../context/navContext";
import { useParams } from "react-router-dom";

export default function MainsTable({ datas, currentPage }) {
  const Tbhead = { fontWeight: "bold" };
  const [subjectName, setSubjectName] = useState("");
  const email = localStorage.getItem("userMail"); // Replace with dynamic adminId if needed
  const { sno } = useParams();
  const { id } = useParams();
  const { Endpoint } = useContext(navContext);

  useEffect(() => {
    if (!id) return;

    axios
      .post(`${Endpoint}admin/get/A_ViewMainsPaper.php`, {
        adminId: email,
        // id, // sending route param
        id: sno,
      })
      .then((res) => {
        if (Array.isArray(res.data)) {
          // Find the paper where paper.sno === id
          const matched = res.data.find((item) => item.sno == id); // loose equality (string vs number safe)
          if (matched) {
            setSubjectName(matched.paper_name);
          } else {
            console.warn("No paper found matching sno:", id);
          }
        } else {
          console.warn("Response is not an array");
        }
      })
      .catch((err) => {
        console.error("Failed to fetch paper name", err);
      });
  }, [id]); 

  const dataArray = Array.isArray(datas)
    ? [...datas].sort((a, b) => {
        const aAbsent =
          a.status === "Absent" ||
          (a.correct_count === 0 && a.total_count === 0);
        const bAbsent =
          b.status === "Absent" ||
          (b.correct_count === 0 && b.total_count === 0);
        if (aAbsent && !bAbsent) return 1;
        if (!aAbsent && bAbsent) return -1;
        return b.correct_count - a.correct_count;
      })
    : [];
  // const dataArray = Array.isArray(datas)
  //   ? [...datas].sort((a, b) => b.correct_count - a.correct_count)
  //   : [];
  const itemsPerPageFirstPage = 50;
  const itemsPerPageOtherPages = 10;

  let snoo;
  if (currentPage === 1) {
    snoo = 1;
  } else {
    snoo =
      itemsPerPageFirstPage + (currentPage - 2) * itemsPerPageOtherPages + 1;
  }

  const firstTaker = dataArray.find((d) => Number(d.total_count) > 0);
  const totalScoreVal = firstTaker ? firstTaker.total_count : (dataArray[0] ? dataArray[0].total_count : "");

  // ✅ Function to Download PDF
  const downloadPDF = () => {
        const doc = new jsPDF();
    
        
        doc.text("கட்டாயத் தமிழ் தகுதி தேர்வு", 15, 15); // Tamil will show now
        if (totalScoreVal) {
          doc.text(`Total Score: ${totalScoreVal}`, 15, 21);
        }
    
        // Add the table
        autoTable(doc, {
          margin: { top: totalScoreVal ? 27 : 25 },
          head: [["Rank", "Name", "Score", "District", "Status"]],
          body: dataArray.map((row, i) => [
            i + 1,
            row.student_name,
            row.correct_count,
            row.district,
            row.status === "Absent" ? "Absent" : "Present",
          ]),
          styles: {
            font: "NirmalaUI", // Set Tamil font in table too
            fontSize: 10,
          },
        });
    
        doc.save(`${subjectName}.pdf`);
      };

  return (
    <>
      <div
        style={{
          padding: "15px",
          backgroundColor: "#f1f1f1",
          borderRadius: "10px",
        }}
      >
        <div
          className="table-head"
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingBottom: "10px",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <Typography variant="subtitle1" style={{ fontWeight: "bold" }}>
              Subject: {subjectName || "N/A"}
            </Typography>
            {totalScoreVal && (
              <span style={{ fontSize: "14px", backgroundColor: "#E1EEDE", color: "#2E5B29", padding: "4px 12px", borderRadius: "20px", fontWeight: "bold" }}>
                Total Score: {totalScoreVal}
              </span>
            )}
          </div>
          {/* <Typography variant="h6">கட்டாயத் தமிழ் தகுதி தேர்வு</Typography> */}
          <Button variant="contained" color="primary" onClick={downloadPDF}>
            Download PDF
          </Button>
        </div>

        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow style={{ backgroundColor: "#E1EEDE" }}>
                <TableCell style={Tbhead}>Rank</TableCell>
                <TableCell style={Tbhead} align="left">
                  Name
                </TableCell>
                <TableCell style={Tbhead} align="left">
                  Score
                </TableCell>
                <TableCell style={Tbhead} align="left">
                  District
                </TableCell>
                <TableCell style={Tbhead} align="left">
                  Status
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {dataArray.length > 0 ? (
                dataArray.map((row, i) => {
                  const isAbsent =
                    row.status === "Absent" ||
                    (row.correct_count === 0 && row.total_count === 0);
                  return (
                    <TableRow key={i}>
                      <TableCell>{i + 1}</TableCell>
                      <TableCell>{row.student_name}</TableCell>
                      <TableCell>
                        {isAbsent ? "0" : row.correct_count}
                      </TableCell>
                      <TableCell>{row.district}</TableCell>
                      <TableCell
                        style={{
                          color: isAbsent ? "#cc0000" : "green",
                          fontWeight: "bold",
                        }}
                      >
                        {isAbsent ? "Absent" : "Present"}
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    <Typography>No data available</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </>
  );
}
