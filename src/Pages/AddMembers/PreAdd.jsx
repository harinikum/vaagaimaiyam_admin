import React, { useState, useEffect } from "react";
import { AlertBoxStyle } from "./style";
import { Typography } from "@mui/material";
import { PATH } from "../../constants/routeConstants";
import CustomBreadCrumbs from "../../components/Common/CustomBreadcrumbs";
import { NavLink } from "react-router-dom";
import axios from "axios";
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { useContext } from "react";
import { navContext } from "../../context/navContext";

function PreAdd() {
  const BreadcrumbItems = [
    { label: "Dashboard", path: PATH.DASHBOARD },
    { label: "Premium", path: PATH.PREMIUM },
    { label: "Add Members", path: PATH.PREADD },
  ];

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [registerNo, setRegisterNo] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const emailId = localStorage.getItem("userMail");
  const { Endpoint } = useContext(navContext);

  const validateForm = () => {
    let errors = {};
    let formIsValid = true;

    if (!name) {
      formIsValid = false;
      errors["name"] = "Please enter your name.";
    }

    if (!email) {
      formIsValid = false;
      errors["email"] = "Please enter your email address.";
    }

    if (!password) {
      formIsValid = false;
      errors["password"] = "Please enter your password.";
    }

    if (!registerNo) {
      formIsValid = false;
      errors["category"] = "Please enter your registration number.";
    }

    setFormErrors(errors);
    return formIsValid;
  };

  const Btn = {
    padding: "10px 20px",
    backgroundColor: "rgb(240, 160, 75)",
    border: "none",
    borderRadius: "5px",
    marginTop: "20px",
    color: "white",
    fontWeight: "550",
    marginBottom: "10px",
    width: "500px",
  };

  const Btn1 = {
    padding: "10px 20px",
    backgroundColor: "green",
    border: "none",
    borderRadius: "5px",
    marginTop: "20px",
    color: "white",
    fontWeight: "550",
    marginBottom: "10px",
    width: "100px",
  };

  const handleClickOpen = async () => {
    if (validateForm()) {
      setOpen(true);
      try {
        const userData = {
          username: name,
          email: email,
          password: password,
          category: registerNo,
        };

        const response = await axios.post(
          `${Endpoint}admin/post/A_InsertStudentPre.php`,
          userData
        );

        console.log("Success:", response.data);

        setOpen(true);
        setName("");
        setEmail("");
        setPassword("");
        setRegisterNo("");
        setFormErrors({});
      } catch (error) {
        console.error("Error:", error);
      }
    }
  };

  const handleInputChange = (field, value) => {
    const updatedFormErrors = { ...formErrors, [field]: "" };
    if (field === "name") setName(value);
    if (field === "email") setEmail(value);
    if (field === "password") setPassword(value);
    if (field === "category") setRegisterNo(value);
    setFormErrors(updatedFormErrors);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <AlertBoxStyle>
      <div style={{ padding: "25px" }}>
        <CustomBreadCrumbs items={BreadcrumbItems} />
      </div>

      <Typography style={{ textAlign: "center", paddingBottom: "10px" }}>
        ADD MEMBERS
      </Typography>
      <div className="TotalBox">
        <div className="alt-box">
          {formErrors["name"] && (
            <div style={{ color: "red", marginBottom: "10px" }}>
              {formErrors["name"]}
            </div>
          )}
          <div>
            <label htmlFor="name">Name</label>
            <br />
            <input
              type="text"
              className="textB"
              value={name}
              onChange={(e) => handleInputChange("name", e.target.value)}
            />
          </div>

          {formErrors["email"] && (
            <div style={{ color: "red", marginBottom: "10px" }}>
              {formErrors["email"]}
            </div>
          )}
          <div>
            <label htmlFor="email">Email</label>
            <br />
            <input
              type="email"
              className="textB"
              value={email}
              onChange={(e) => handleInputChange("email", e.target.value)}
            />
          </div>

          {formErrors["password"] && (
            <div style={{ color: "red", marginBottom: "10px" }}>
              {formErrors["password"]}
            </div>
          )}
          <div>
            <label htmlFor="password">Password</label>
            <br />
            <input
              type="password"
              className="textB"
              value={password}
              onChange={(e) => handleInputChange("password", e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="category">Select Category</label>
            <br />
            <select
              className="textB"
              value={registerNo}
              onChange={(e) => handleInputChange("category", e.target.value)}
            >
              <option value="">Select Category</option>
              <option value="PG">PG</option>
              <option value="UG">UG</option>
              <option value="KT">KT</option>
              <option value="TNSET">PG-TRB TEST BATCH</option>
              <option value="TNTET">TNTET</option>
              {/* <option value="admin2025">Admin2025</option>
    <option value="secure@456">Secure@456</option> */}
              {/* Add more options as needed */}
            </select>
          </div>

          <button onClick={handleClickOpen} style={Btn}>
            Submit
          </button>
        </div>
      </div>
      <Dialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        style={{ display: "flex", justifyContent: "center" }}
      >
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent
          dividers
          style={{
            height: "200px",
            width: "400px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          <Typography style={{ paddingBottom: "20px" }}>
            Successfully Completed
          </Typography>
          <button style={Btn1} onClick={handleClose}>
            Done
          </button>
        </DialogContent>
      </Dialog>
    </AlertBoxStyle>
  );
}

export default PreAdd;
