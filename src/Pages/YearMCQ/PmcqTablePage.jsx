import { Typography } from "@mui/material";
import React, { useState, useEffect, useContext } from "react";
import { PremiumStyle } from "../Student/Premium/style";
import { Container, Row, Col } from "react-bootstrap";
import { useParams } from "react-router-dom";
import Pagination from "@mui/material/Pagination";
import { PATH } from "../../constants/routeConstants";
import CustomBreadCrumbs from "../../components/Common/CustomBreadcrumbs";
import PmcqTable from "./PmcqTable";
import axios from "axios";
import { navContext } from "../../context/navContext";

export default function PmcqTablePage() {
  const { sno } = useParams();
  const { id } = useParams();
  const { Endpoint } = useContext(navContext);
  const email = localStorage.getItem("userMail");

  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "Free Mock Test", path: PATH.YEARMCQ },
    { label: "Institution", path: `/yearinstitution/${sno}` },
    { label: "Test Reports", path: PATH.PMCQTABLEPAGE },
  ];

  const MainCol = {
    display: "flex",
    justifyContent: "space-between",
  };

  const [datas, setdata] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchTestDetails(currentPage);
  }, [currentPage, loaded]);

  const handleChange1 = (event, value) => {
    setCurrentPage(value);
  };

  const fetchTestDetails = async (page) => {
    try {
      if (page !== 1) {
        setdata([]);
        return;
      }

      // Fetch test details
      const testRes = await axios.post(
        `${Endpoint}admin/get/A_Pmcq_testDetails.php?page=${page}`,
        {
          adminId: email,
          institutionId: sno,
          paperId: id,
        }
      );

      const testData = testRes.data || [];

      // Fetch district info for category "FREE"
      const districtRes = await axios.post(
        `${Endpoint}admin/get/A_ViewUnblockPremium.php?page=${page}`,
        {
          adminId: email,
          category: "FREE",
        }
      );

      const districtData = districtRes.data || [];

      // Find the actual total score of the test from testData
      const firstTestTaker = Array.isArray(testData) ? testData.find((t) => Number(t.total_count) > 0) : null;
      const testTotalCount = firstTestTaker ? Number(firstTestTaker.total_count) : 0;

      const mergedData = Array.isArray(districtData)
        ? districtData.map((student) => {
            const testMatch = testData.find(
              (test) =>
                test.student_name &&
                student.username &&
                test.student_name.trim().toLowerCase() ===
                  student.username.trim().toLowerCase()
            );

            if (testMatch) {
              return {
                ...testMatch,
                district: student.district || "-",
              };
            } else {
              return {
                student_name: student.username || "-",
                district: student.district || "-",
                test_name: "-",
                test_date: "-",
                correct_count: 0,
                total_count: testTotalCount,
                status: "Absent",
              };
            }
          })
        : [];

      const uniqueMergedData = mergedData.filter(
        (item, index, self) =>
          index ===
          self.findIndex(
            (t) =>
              t.student_name &&
              t.student_name.trim().toLowerCase() ===
                item.student_name.trim().toLowerCase()
          )
      );

      setdata(uniqueMergedData);
    } catch (error) {
      console.error("Error fetching or merging data:", error);
    }
  };

  const pagination = async () => {
    try {
      const response = await axios.post(
        `${Endpoint}admin/get/A_PmcqTestDetailsPagination.php`,
        {
          adminId: email,
        }
      );

      setLoaded(true);
      setTotalPages(response.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    pagination();
  }, []);

  return (
    <PremiumStyle>
      <div className="bodystyle">
        <div style={{ padding: "25px" }}>
          <CustomBreadCrumbs items={BreadcrumbItems} />
        </div>

        <Container fluid>
          <Row>
            <Col xs={12} sm={12} md={12} lg={12} xl={12} style={MainCol}>
              <div className="title">
                <Typography
                  sx={{
                    fontWeight: "bold",
                    fontSize: "18px",
                    paddingTop: "20px",
                  }}
                >
                  Test Details & Reports
                </Typography>
              </div>
            </Col>
          </Row>
        </Container>
        <div style={{ marginTop: "20px", padding: "10px" }}>
          <PmcqTable datas={datas} currentPage={currentPage} />
        </div>
        <div>
          {loaded && totalPages.pages > 1 && (
            <Pagination
              count={totalPages.pages}
              page={currentPage}
              onChange={handleChange1}
              shape="rounded"
            />
          )}
        </div>
      </div>
    </PremiumStyle>
  );
}
