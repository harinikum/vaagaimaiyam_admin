import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import TableViewOrg from "../Report/Table/TableView";
import DailyTestTable from "./dailytesttb";
import "bootstrap/dist/css/bootstrap.min.css";
import RecentStudentTable from "./RecentStudents";
import Card from "./Card";

export default function DashboardPage() {
  return (
    <>
    <div >
      <Container fluid>
        <Card/>
      </Container>
   
       <Container fluid>
       <div style={{ padding: "20px" }}>
       <TableViewOrg />
    </div>
       </Container>
    </div>
    </>
    
  );
}
