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

// export default function PrelimsTable({ datas, currentPage }) {
//   const Tbhead = { fontWeight: "bold" };
//   const dataArray = Array.isArray(datas)
//     ? [...datas].sort((a, b) => b.correct_count - a.correct_count)
//     : [];
//   const itemsPerPageFirstPage = 50;
//   const itemsPerPageOtherPages = 10;


//   let sno;
//   if (currentPage === 1) {
//     sno = 1;
//   } else {
//     sno = itemsPerPageFirstPage + (currentPage - 2) * itemsPerPageOtherPages + 1;
//   }

//   // ✅ Function to Download PDF
//   const downloadPDF = () => {
//     const doc = new jsPDF();
//     doc.text("Prelims Table Report", 14, 10);

//     const tableColumn = ["Sno", "Sname", "Total Score", "Score", "District"];
//     const tableRows = [];

//     dataArray.forEach((row, i) => {
//       const rowData = [
//         i + 1,
//         row.student_name,
//         row.total_count,
//         row.correct_count,
//         row.district,
//       ];
//       tableRows.push(rowData);
//     });

//     autoTable(doc, {
//       head: [tableColumn],
//       body: tableRows,
//       startY: 20,
//     });

//     doc.save("TNTET_Table_Report.pdf");
//   };

//   return (
//     <>
//       <div
//         style={{
//           padding: "15px",
//           backgroundColor: "#f1f1f1",
//           borderRadius: "10px",
//         }}
//       >
//        <div
//           className="table-head"
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             paddingBottom: "10px",
//           }}
//         >
//           <Typography variant="h6">TNTET Table</Typography>
//           <Button variant="contained" color="primary" onClick={downloadPDF}>
//             Download PDF
//           </Button>
//         </div>

//         <TableContainer component={Paper}>
//           <Table sx={{ minWidth: 650 }} aria-label="simple table">
//             <TableHead>
//               <TableRow style={{ backgroundColor: "#E1EEDE" }}>
//                 <TableCell style={Tbhead}>Rank</TableCell>
//                 <TableCell style={Tbhead} align="left">Name</TableCell>
//                 <TableCell style={Tbhead} align="left">Total Score</TableCell>
//                 <TableCell style={Tbhead} align="left">Score</TableCell>
//                 <TableCell style={Tbhead} align="left">District</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {dataArray.length > 0 ? (
//                 dataArray.map((row, i) => (
//                   <TableRow key={sno + i} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
//                     <TableCell align="left">{i + 1}</TableCell>
//                     <TableCell component="th" scope="row">{row.student_name}</TableCell>
//                     <TableCell align="left">{row.total_count}</TableCell>
//                     <TableCell align="left">{row.correct_count}</TableCell>
//                     <TableCell align="left">{row.district}</TableCell>
//                   </TableRow>
//                 ))
//               ) : (
//                 <TableRow>
//                   <TableCell colSpan={5} align="center">
//                     <Typography>No data available</Typography>
//                   </TableCell>
//                 </TableRow>
//               )}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       </div>
//     </>
//   );
// }
export default function PrelimsTable({ datas, currentPage }) {
  const Tbhead = {
    fontWeight: "bold",
  };
  const dataArray = Array.isArray(datas)
    ? [...datas].sort((a, b) => b.correct_count - a.correct_count)
    : [];
  const itemsPerPageFirstPage = 50;
  const itemsPerPageOtherPages = 10;

  let sno;
  if (currentPage === 1) {
    sno = 1;
  } else {
    sno =
      itemsPerPageFirstPage + (currentPage - 2) * itemsPerPageOtherPages + 1;
  }

  const firstTaker = dataArray.find((d) => !(d.status === "Absent" || (d.correct_count === 0 && d.total_count === 0)));
  const totalScoreVal = firstTaker ? firstTaker.total_count : (dataArray[0] ? dataArray[0].total_count : "");

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Prelims Table Data", 14, 10);
    if (totalScoreVal) {
      doc.text(`Total Score: ${totalScoreVal}`, 14, 16);
    }

    const tableColumn = ["Sno", "Sname", "Score", "District"];
    const tableRows = dataArray.map((row, i) => [
      i + 1,
      row.student_name,
      row.correct_count,
      row.district,
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 22,
    });

    doc.save("Prelims_Table_Data.pdf");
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
            <Typography variant="h6">Prelims Table</Typography>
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
                  <TableRow
                    key={sno + i}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell align="left">{sno + i}</TableCell>
                    <TableCell component="th" scope="row">{row.student_name}</TableCell>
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
