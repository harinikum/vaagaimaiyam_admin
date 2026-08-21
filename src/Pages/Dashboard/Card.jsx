import React, { useContext, useEffect, useState } from "react";
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import ContactPageIcon from '@mui/icons-material/ContactPage';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import DescriptionIcon from '@mui/icons-material/Description';
import VaccinesIcon from '@mui/icons-material/Vaccines';
import ModelTrainingIcon from '@mui/icons-material/ModelTraining';
import { Grid, Typography, Box } from "@mui/material";
import axios from "axios";
import { navContext } from "../../context/navContext";

export default function Card() {
  const [cards, setCards] = useState([]);
  const email = localStorage.getItem("userMail");
  const { Endpoint } = useContext(navContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(
          `${Endpoint}admin/get/A_ViewCount.php`,
          {
            adminId: email,
          }
        );
        const responseData = response.data;
        const transformedData = Object.keys(responseData).map((key) => ({
          text: key,
          numbercard: responseData[key],
        }));
        setCards(transformedData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const iconMapping = {
    Premium: <WorkspacePremiumIcon style={{ fontSize: "40px", color: "#5e3023" }} />,
    Standard: <ContactPageIcon style={{ fontSize: "40px", color: "#5e3023" }} />,
    Course: <AutoStoriesIcon style={{ fontSize: "40px", color: "#5e3023" }} />,
    PMCQ: <LibraryBooksIcon style={{ fontSize: "40px", color: "#5e3023" }} />,
    "PG-TRB": <DescriptionIcon style={{ fontSize: "40px", color: "#5e3023" }} />,
    "UG-TRB": <VaccinesIcon style={{ fontSize: "40px", color: "#5e3023" }} />,
    TNSET: <ModelTrainingIcon style={{ fontSize: "40px", color: "#5e3023" }} />,
  };

  const defaultIcon = <ContactPageIcon style={{ fontSize: "40px", color: "#5e3023" }} />;

  return (
    <Box sx={{ padding: 2 }}>
      {Array.isArray(cards) && cards.length > 0 ? (
        <Grid container spacing={2}>
          {cards.map((data, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <Box
                sx={{
                  backgroundColor: "#f3e9dc",
                  borderRadius: "10px",
                  padding: 2,
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                  boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
                }}
              >
                <div>{iconMapping[data.text] || defaultIcon}</div>
                <Typography
                  sx={{
                    fontSize: "30px",
                    color: "#5e3023",
                    fontWeight: "bold",
                    margin: "10px 0",
                  }}
                >
                  {data.numbercard}
                </Typography>
                <Typography
                  sx={{
                    color: "#5e3023",
                    fontSize: "18px",
                    fontWeight: "medium",
                  }}
                >
                  {data.text}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography>No data available</Typography> // Fallback message or component
      )}
    </Box>
  );
}
