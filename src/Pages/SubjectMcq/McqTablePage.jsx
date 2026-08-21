import { Button, Typography } from '@mui/material'
import React, { useState,useEffect } from 'react'
import { PremiumStyle } from '../Student/Premium/style';
import SearchIcon from '@mui/icons-material/Search';
import { styled} from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import { Container,Row,Col } from 'react-bootstrap';
import UpdateIcon from '@mui/icons-material/Update';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { NavLink, useParams } from 'react-router-dom';
// import PremiumTb from './premiumTable';
import Dialog from '@mui/material/Dialog';
// import BreadcrumbsComp from '../../../components/Common/BreadCrumbs';
import Pagination from '@mui/material/Pagination';
import Block from '../../assets/icons/block.png'
import { PATH } from '../../constants/routeConstants';
import CustomBreadCrumbs from '../../components/Common/CustomBreadcrumbs';
import { getLocalStorage } from '../../utils/helperFunc';
import McqTable from './McqTable';
import SearchAppBar from '../../components/Common/Searchinput/Search';
import axios from 'axios';
import { useContext } from 'react';
import { navContext } from '../../context/navContext';

export default function McqTablePage() {
  const {id} =useParams();
  const { sno } = useParams();
  const languageName = getLocalStorage("languageName");
  const {Endpoint}=useContext(navContext);
  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    
    { label: "PG-TRB", path: PATH.SUBJECTMCQ },
    { label: "Institution", path: PATH.SUBINSTITUTION },
    // { label: "2022 Model MCQ ", path: PATH.MCQTABLEPAGE },

  ];
  const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: "white",
    boxShadow:" rgba(0, 0, 0.15, 0.15) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 3px -3px",
    width:"250px",
    '&:hover': {
      backgroundColor: "white",
    },
   
    
  }));
  const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 1),
    height: '100%',
    width:"250px",
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
  }));
  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
      padding: theme.spacing(1, 1, 1, 3),
      paddingLeft: `calc(1em + ${theme.spacing(1)})`,
      transition: theme.transitions.create('width'),
     
    },
  }));
  const MainCol={
    display:"flex",
    justifyContent:'space-between',
//    backgroundColor:"green"
    
}
 
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [datas,setdata]=useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
const email=localStorage.getItem("userMail");

useEffect(() => {
  fetchTestDetails(currentPage);
}, [currentPage, loaded]);

const handleChange1 = (event, value) => {
  setCurrentPage(value);
};
const fetchTestDetails = async (page) => {
  try {
    if (page !== 1) {
      setdata([]); // Show "No details found" on other pages
      return;
    }

    // Fetch test details
    const testRes = await axios.post(
      `${Endpoint}admin/get/A_Subject_testDetails.php?page=${page}`,
      {
        adminId: email,
        institutionId: sno,
        paperId: id,
      }
    );

    const testData = testRes.data || [];

    // Fetch district info
    const districtRes = await axios.post(
      `${Endpoint}admin/get/A_ViewUnblockPremium.php?page=${page}`,
      {
        adminId: email,
        category: "PG", // As per your instruction
      }
    );

    const districtData = districtRes.data || [];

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
              total_count: 0,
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
  // const fetchTestDetails = async (page) => {
  //   try {
  //     const res = await axios.post(
  //       `${Endpoint}admin/get/A_Subject_testDetails.php?page=${page}`,
  //       {
  //         adminId:email,
  //         institutionId:sno,
  //         paperId:id 
  //       }
  //     );   
  //     setdata(res.data);
  //   } catch (error) {
  //     console.error("Error adding new item:", error);
  //   }
  // };

  const pagination = async () => {
    try {
      const response = await axios.post(
        `${Endpoint}admin/get/A_SubTestDetailsPagination.php`, {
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
  

  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const handleChange = (event) => {
    const { value } = event.target;
    setSearch(value);
    console.log("Search input:", value); // Log the search input value
  };
  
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
                  Test Details
                </Typography>
              </div>
              {/* <div className="search">
                <SearchAppBar value={search} onChange={handleChange} />
              </div> */}
            </Col>
          </Row>
        </Container>
        <div style={{ marginTop: "20px", padding: "10px" }}>
          <McqTable datas={datas} currentPage={currentPage}/>
        </div>
        <div>
        {loaded && (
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
