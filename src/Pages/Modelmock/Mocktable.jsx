import React, { useContext, useEffect, useState } from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";
import { navContext } from "../../context/navContext";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function Mocktable({ datas = [], currentPage }) {
  const { sno, id } = useParams();
  const { Endpoint } = useContext(navContext);
  const [subjectName, setSubjectName] = useState("");

  const email = localStorage.getItem("userMail");

  // Fetch subject name
  useEffect(() => {
    if (!id || !sno) return;

    axios
      .post(`${Endpoint}admin/get/A_ViewModelMockStagePaper.php`, {
        adminId: email,
        id: sno,
      })
      .then((res) => {
        if (Array.isArray(res.data)) {
          const matched = res.data.find((item) => item.sno == id);
          if (matched) setSubjectName(matched.mcq_name);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch paper name", err);
      });
  }, [id, sno, Endpoint, email]);

  // Sort and prepare data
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

  // Starting serial number based on page
  const itemsPerPageFirstPage = 50;
  const itemsPerPageOtherPages = 10;
  const snoStart =
    currentPage === 1
      ? 1
      : itemsPerPageFirstPage + (currentPage - 2) * itemsPerPageOtherPages + 1;

  const firstTaker = dataArray.find((d) => !(d.status === "Absent" || (d.correct_count === 0 && d.total_count === 0)));
  const totalScoreVal = firstTaker ? firstTaker.total_count : (dataArray[0] ? dataArray[0].total_count : "");

  // Download PDF
  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.text("PG_TRB test", 15, 15);
    if (totalScoreVal) {
      doc.text(`Total Score: ${totalScoreVal}`, 15, 21);
    }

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
        font: "NirmalaUI",
        fontSize: 10,
      },
    });

    doc.save(`${subjectName || "Report"}.pdf`);
  };

  return (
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
          <Typography variant="h6" style={{ margin: 0 }}>Subject: {subjectName || "N/A"}</Typography>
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
        <Table sx={{ minWidth: 650 }} aria-label="mock results table">
          <TableHead>
            <TableRow style={{ backgroundColor: "#E1EEDE" }}>
              <TableCell style={{ fontWeight: "bold" }}>Rank</TableCell>
              <TableCell style={{ fontWeight: "bold" }} align="left">
                Name
              </TableCell>
              <TableCell style={{ fontWeight: "bold" }} align="left">
                Score
              </TableCell>
              <TableCell style={{ fontWeight: "bold" }} align="left">
                District
              </TableCell>
              <TableCell style={{ fontWeight: "bold" }} align="left">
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
                    <TableCell>{i + snoStart}</TableCell>
                    <TableCell align="left">{row.student_name}</TableCell>
                    <TableCell>{isAbsent ? "0" : row.correct_count}</TableCell>
                    <TableCell align="left">{row.district}</TableCell>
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
  );
}
