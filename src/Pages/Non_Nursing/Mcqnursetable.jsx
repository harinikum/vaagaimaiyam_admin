import React from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable"; // Import autoTable plugin
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

export default function Mcqnursetable({ datas, currentPage }) {
  const Tbhead = {
    fontWeight: "bold",
  };

  const itemsPerPageFirstPage = 50;
  const itemsPerPageOtherPages = 10;

  let sno;
  if (currentPage === 1) {
    sno = 1;
  } else {
    sno = itemsPerPageFirstPage + (currentPage - 2) * itemsPerPageOtherPages + 1;
  }

  const dataArray = Array.isArray(datas)
    ? [...datas].sort((a, b) => b.correct_count - a.correct_count)
    : [];

  const firstTaker = dataArray.find((d) => !(d.status === "Absent" || (d.correct_count === 0 && d.total_count === 0)));
  const totalScoreVal = firstTaker ? firstTaker.total_count : (dataArray[0] ? dataArray[0].total_count : "");

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.text("UG test", 15, 15);
    if (totalScoreVal) {
      doc.text(`Total Score: ${totalScoreVal}`, 15, 21);
    }

    // Add the table
    autoTable(doc, {
      margin: { top: totalScoreVal ? 27 : 25 },
      head: [["Sno", "Sname", "Score", "District", "Status"]],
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

    doc.save(`mock_test_results.pdf`);
  };
  

  return (
    <>
      <div style={{ padding: "15px", backgroundColor: "#f1f1f1", borderRadius: "10px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "10px", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <Typography variant="h6">MCQ Table</Typography>
            {totalScoreVal && (
              <span style={{ fontSize: "14px", backgroundColor: "#E1EEDE", color: "#2E5B29", padding: "4px 12px", borderRadius: "20px", fontWeight: "bold" }}>
                Total Score: {totalScoreVal}
              </span>
            )}
          </div>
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
              </TableRow>
            </TableHead>
            <TableBody>
              {dataArray.length > 0 ? (
                dataArray.map((row, i) => (
                  <TableRow key={i + sno} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                    <TableCell component="th" scope="row">
                      {i + sno}
                    </TableCell>
                    <TableCell align="left">{row.student_name}</TableCell>
                    <TableCell align="left">{row.correct_count}</TableCell>
                    <TableCell align="left">{row.district}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} align="center">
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
