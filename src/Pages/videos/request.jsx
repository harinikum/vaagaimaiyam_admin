import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Button,
  CircularProgress,
  Box,
} from "@mui/material";
import { navContext } from "../../context/navContext";

const AdminAccessRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { Endpoint } = useContext(navContext);

  const fetchRequests = () => {
    setLoading(true);
    axios
      .get(
        `${Endpoint}admin/get/A_GetAllRequest.php`
      )
      .then((res) => {
        const data = res.data;
        if (Array.isArray(data)) {
          setRequests(data);
        } else if (data && Array.isArray(data.data)) {
          setRequests(data.data);
        } else {
          console.error("Unexpected response structure:", data);
          setRequests([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching requests:", err);
        setRequests([]);
        setLoading(false);
      });
  };

  const approveRequest = async (request) => {
    try {
      await axios.post(
        `${Endpoint}admin/post/A_ApproveAccessRequest.php`,
        {
          request_id: request.id,
          email: request.email,
          video_id: request.video_id,
        }
      );
      fetchRequests();
    } catch (err) {
      console.error("Approval failed:", err);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" gutterBottom>
        User Access Requests
      </Typography>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table aria-label="access requests table">
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell>
                  <strong>User ID</strong>
                </TableCell>
                <TableCell>
                  <strong>Video ID</strong>
                </TableCell>
                <TableCell>
                  <strong>Status</strong>
                </TableCell>
                <TableCell>
                  <strong>Action</strong>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {requests.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    No Requests Found
                  </TableCell>
                </TableRow>
              ) : (
                requests.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell>{req.email}</TableCell>
                    <TableCell>{req.video_id}</TableCell>
                    <TableCell>{req.status}</TableCell>
                    <TableCell>
                      {req.status === "pending" ? (
                        <Button
                          variant="contained"
                          color="primary"
                          size="small"
                          onClick={() => approveRequest(req)}
                        >
                          Approve
                        </Button>
                      ) : (
                        <Typography color="success.main">Approved</Typography>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default AdminAccessRequests;
