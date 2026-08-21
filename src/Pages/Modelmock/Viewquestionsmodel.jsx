import React, { useEffect, useState, useContext } from "react";
import { saveAs } from "file-saver";
import { Container, Row, Col } from "react-bootstrap";
import CustomBreadCrumbs from "../../components/Common/CustomBreadcrumbs";
import { PATH } from "../../constants/routeConstants";
import { Typography } from "@mui/material";
import Btn from "./Btn";
import axios from "axios";
import { useParams } from "react-router-dom";
import { navContext } from "../../context/navContext";
import { Document, Packer, Paragraph, TextRun } from "docx";

export default function Viewquestionsmodel() {
  const { sno } = useParams();
  const { id } = useParams();
  const { stageno } = useParams();
  const email = localStorage.getItem("userMail");
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [questionsNo, setQuestionsNo] = useState([]);
  const [questionLimit, setQuestionLimit] = useState("");
  const { Endpoint } = useContext(navContext);

  useEffect(() => {
    fetchQuestionSno();
    fetchQuestionLimit();
  }, []);

  const fetchQuestionLimit = async () => {
    try {
      const res = await axios.post(`${Endpoint}admin/get/A_GetQuestionLimit.php`, {
        module: "mock",
        id: sno,
        paperId: id,
      });
      if (res.data && res.data.question_limit) {
        setQuestionLimit(res.data.question_limit);
      }
    } catch (error) {
      console.error("Error fetching limit:", error);
    }
  };

  const handleSetLimit = async () => {
    if (!questionLimit) {
      alert("Please enter a limit");
      return;
    }
    try {
      const res = await axios.post(`${Endpoint}admin/put/A_updateQuestionLimit.php`, {
        paperId: id,
        limit: questionLimit,
        type: "mock",
      });
      if (res.data.message === "success") {
        alert("Question Selected");
      } else {
        alert("Error: " + (res.data.error || "Failed to set limit"));
      }
    } catch (error) {
      console.error("Error setting limit:", error);
    }
  };

  const fetchQuestions = async (questionId) => {
    try {
      const res = await axios.post(
        `${Endpoint}admin/get/A_ViewModelMockQuestions.php`,
        {
          adminId: email,
          institutionId: sno,
          stageId: stageno,
          mcqId: id,
          questionId: questionId,
        }
      );
      setQuestions(res.data);
      setSelectedQuestionIndex(0);
    } catch (error) {
      console.error("Error adding new item:", error);
    }
  };

  const handleQuestionChange = (index) => {
    console.log("Selected question index:", index);
    if (index >= 0 && index < questionsNo.length) {
      const selectedSno = questionsNo[index].sno;
      console.log("Selected question sno:", selectedSno);
      fetchQuestions(selectedSno);
      setSelectedQuestionIndex(index);
    }
  };

  const fetchQuestionSno = async () => {
    try {
      const res = await axios.post(
        `${Endpoint}admin/get/A_ViewModelMockQuestionCount.php`,
        {
          adminId: email,
          institutionId: sno,
          stageId: stageno,
          mcqId: id,
        }
      );
      const shuffledData = res.data.sort(() => Math.random() - 0.5);
      setQuestionsNo(shuffledData);
      console.log(shuffledData);
      setSelectedQuestionIndex(0);
    } catch (error) {
      console.error("Error fetching question numbers:", error);
    }
  };
  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "PG-TRB TEST BATCH", path: PATH.MODELMOCK },
    { label: "Institution", path: PATH.MODELINSTITUTION },
    { label: "View Questions", path: PATH.VIEWQUESTIONSMODEL },
  ];
  const BASE_URL =
    "https://adminvaagaimaiyam.vebbox.in/vaagaibackend/controllers/api/admin/";

  const getImageUrl = (path) => {
    if (!path) return "";
    return BASE_URL + path.replace("../", ""); // Remove "../" if present
  };

  const handleDownloadAllQuestions = async () => {
    try {
      const res = await axios.post(
        `${Endpoint}admin/get/A_ViewAllModelMockQuestions.php`,
        {
          adminId: email,
          institutionId: sno,
          mcqId: id,
        }
      );

      const allQuestions = res.data;

      if (!Array.isArray(allQuestions) || allQuestions.length === 0) {
        alert("No questions available to download.");
        return;
      }

      // Create paragraphs for each question and options
      const paragraphs = [];

      allQuestions.forEach((q, index) => {
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `Q${index + 1}: ${q.questions}`,
                bold: true,
                size: 24,
                font: "Nirmala UI", // Use Nirmala UI for Tamil
                complexScript: true,
                language: "ta-IN",
              }),
            ],
          })
        );

        ["option1", "option2", "option3", "option4"].forEach((opt, i) => {
          paragraphs.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: `   ${String.fromCharCode(65 + i)}. ${q[opt]}`,
                  size: 22,
                  font: "Nirmala UI",
                  complexScript: true,
                  language: "ta-IN",
                }),
              ],
            })
          );
        });

        // Add a blank line between questions
        paragraphs.push(new Paragraph({ text: "" }));
      });

      // Create a new Document with default Tamil font settings
      const doc = new Document({
        styles: {
          default: {
            document: {
              run: {
                font: "Nirmala UI",
                size: 24,
                complexScript: true,
                language: "ta-IN",
              },
            },
          },
        },
        sections: [
          {
            children: paragraphs,
          },
        ],
      });

      const blob = await Packer.toBlob(doc);
      saveAs(blob, "All_PG-TRB TEST BATCH_Questions.docx");
    } catch (error) {
      console.error("Error downloading all questions:", error);
      alert("Failed to download questions. Try again.");
    }
  };

  return (
    <div>
      <div style={{ padding: "25px" }}>
        <CustomBreadCrumbs items={BreadcrumbItems} />
      </div>
      <Container
        style={{
          paddingLeft: "30px",
          paddingRight: "30px",
          paddingBottom: "30px",
        }}
      >
        <Row>
          <Col xs={12} sm={12} md={12} lg={6} xl={6}>
            {/* Content for displaying selected question details */}
            <div
              style={{
                backgroundColor: "#f3e9dc",
                padding: "20px",
                borderRadius: "15px",
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <Typography style={{ fontWeight: 700 }}>
                  Question Details
                </Typography>
                <input
                  type="number"
                  placeholder="Limit"
                  value={questionLimit}
                  onChange={(e) => setQuestionLimit(e.target.value)}
                  style={{
                    width: '80px',
                    padding: '5px',
                    borderRadius: '5px',
                    border: '1px solid #ccc',
                    outline: 'none'
                  }}
                />
                <button
                  onClick={handleSetLimit}
                  style={{
                    padding: '5px 15px',
                    backgroundColor: '#5e3023',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Set Limit
                </button>
                <Typography style={{ fontSize: '14px', color: '#666', fontWeight: 600 }}>
                  (Total: {questionsNo.length})
                </Typography>
              </div>
              <hr />
              {questions[selectedQuestionIndex] ? (
                <div>
                  <p>{questions[selectedQuestionIndex].questions}</p>

                  {/* Display question image if exists */}
                  {questions[selectedQuestionIndex].image && (
                    <img
                      src={getImageUrl(
                        questions[selectedQuestionIndex].image?.trim()
                      )}
                      alt="Question"
                      style={{ maxWidth: "300px" }}
                    />
                  )}

                  {/* Render Options */}
                  {[1, 2, 3, 4].map((option) => {
                    const optionValue =
                      questions[selectedQuestionIndex][
                        `option${option}`
                      ]?.trim();
                    return (
                      <li
                        key={option}
                        style={{ margin: "10px", fontWeight: "normal" }}
                      >
                        {optionValue?.startsWith("../upload/") ? (
                          <img
                            src={getImageUrl(optionValue)}
                            alt={`Option ${option}`}
                            style={{ maxWidth: "130px" }}
                          />
                        ) : (
                          optionValue
                        )}
                      </li>
                    );
                  })}

                  {/* Display Correct Answer */}
                  <p style={{ fontWeight: "normal" }}>
                    <strong>Correct Answer:</strong>{" "}
                    {questions[selectedQuestionIndex].answer
                      .trim()
                      .startsWith("../upload/") ? (
                      <img
                        src={getImageUrl(
                          questions[selectedQuestionIndex].answer?.trim()
                        )}
                        alt="Correct Answer"
                        style={{ maxWidth: "80px", margin: "10px" }}
                      />
                    ) : (
                      questions[selectedQuestionIndex].answer
                    )}
                  </p>
                </div>
              ) : (
                <p>No question selected</p>
              )}
            </div>
          </Col>
          <Col xs={12} sm={12} md={12} lg={6} xl={6}>
            {/* Buttons for selecting questions */}
            <div
              style={{
                backgroundColor: "#f3e9dc",
                padding: "20px",
                borderRadius: "15px",
                overflow: "auto",
                height: "500px",
              }}
            >
              {Array.isArray(questionsNo) && questionsNo.length > 0 ? (
                questionsNo.slice(0, questionLimit && questionLimit > 0 ? parseInt(questionLimit) : questionsNo.length).map((question, index) => (
                  <button
                    key={index}
                    style={{
                      margin: "20px",
                      padding: "10px",
                      borderRadius: "50%",
                      border: "1px solid #ccc",
                      backgroundColor: "#f9f9f9",
                      cursor: "pointer",
                      width: "50px",
                    }}
                    onClick={() => handleQuestionChange(index)}
                  >
                    {index + 1}
                  </button>
                ))
              ) : (
                <p>No questions available</p>
              )}
              <button
                onClick={handleDownloadAllQuestions}
                style={{
                  margin: "20px",
                  padding: "10px 20px",
                  borderRadius: "5px",
                  backgroundColor: "#4CAF50",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Download as word
              </button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
