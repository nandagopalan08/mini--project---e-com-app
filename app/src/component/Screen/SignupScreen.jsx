import React, { useState } from "react";
import { Form, Container, Button, Row, Col } from "react-bootstrap";

function SignupScreen() {
  const [formValues, setFormValues] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    comfirmPassword: "",
    phoneNumber: "",
    gender: "",
    usertype: "",
    termAccepted: false,
  });
  
  const [formErrors, setFormErrors] = useState({
    firstname: null,
    lastname: null,
    email: null,
    password: null,
    comfirmPassword: null,
    phoneNumber: null,
    gender: null,
    usertype: null,
    termAccepted: null,
  });

  const validateField = (name, value, password = formValues.password) => {
    let errormassage = null;
    switch (name) {
      case "firstname":
      case "lastname":
        if (!value.trim()) {
          errormassage = "This value is required";
        }
        break;
      case "email":
        if (!value) {
          errormassage = "Email is required";
        } else if (!/^\S+@\S+\.\S+$/.test(value)) {
          errormassage = "Enter a valid email";
        }
        break;
      case "password":
        if (value.length < 6) {
          errormassage = "Password must be at least 6 characters";
        }
        break;
      case "comfirmPassword":
        if (value !== password) {
          errormassage = "Passwords do not match";
        }
        break;
      case "phoneNumber":
        if (!/^\d{10}$/.test(value)) {
          errormassage = "Phone number must be 10 digits";
        }
        break;
      case "gender":
        if (!value) {
          errormassage = "Select your gender";
        }
        break;
      case "usertype":
        if (!value) {
          errormassage = "Select a user type";
        }
        break;
      case "termAccepted":
        if (!value) {
          errormassage = "You must accept the condition";
        }
        break;
      default:
        break;
    }
    setFormErrors((prev) => ({ ...prev, [name]: errormassage }));
  };

  const handleChage = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;

    setFormValues({
      ...formValues,
      [name]: newValue,
    });
    validateField(name, newValue);

    // if the password changes, check the confirm password again
    if (name === "password" && formValues.comfirmPassword) {
      validateField("comfirmPassword", formValues.comfirmPassword, newValue);
    }
  };

  // valid = no error messages AND every field is filled
  const isFormvalid = () => {
    return (
      Object.values(formErrors).every((error) => error === null) &&
      Object.values(formValues).every((value) => value !== "" && value !== false)
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormvalid()) {
      console.log("Signup data:", formValues);
    }
  };
  const getValidationClass = (name) => {
    if (formValues[name] === "") return "";
    return formErrors[name] ? "is-invalid" : "is-valid";
  };
  return (
    <>
      <Container>
        <Row>
          <Col md="3"></Col>
          <Col md="6">
            <Form onSubmit={handleSubmit}>
              <br />
              <h3 className="text-center">Signup Here</h3>

              <Form.Group controlId="firstname" className="mt-3">
                <Form.Label>FirstName :</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your First name"
                  name="firstname"
                  value={formValues.firstname}
                  onChange={handleChage}
                  isInvalid={!!formErrors.firstname}
                  className={getValidationClass("firstname")}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.firstname}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="lastname" className="mt-3">
                <Form.Label>LastName :</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your Last name"
                  name="lastname"
                  value={formValues.lastname}
                  onChange={handleChage}
                  isInvalid={!!formErrors.lastname}
                  className={getValidationClass("lastname")}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.lastname}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="email" className="mt-3">
                <Form.Label>E-mail :</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your E-mail"
                  name="email"
                  value={formValues.email}
                  onChange={handleChage}
                  isInvalid={!!formErrors.email}
                  className={getValidationClass("email")}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.email}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="password" className="mt-3">
                <Form.Label>Password :</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter your Password"
                  name="password"
                  value={formValues.password}
                  onChange={handleChage}
                  isInvalid={!!formErrors.password}
                  className={getValidationClass("password")}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.password}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="comfirmPassword" className="mt-3">
                <Form.Label>Confirm Password :</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Comfirm Password"
                  name="comfirmPassword"
                  value={formValues.comfirmPassword}
                  onChange={handleChage}
                  isInvalid={!!formErrors.comfirmPassword}
                  className={getValidationClass("comfirmPassword")}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.comfirmPassword}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group controlId="phoneNumber" className="mt-3">
                <Form.Label>Phone number :</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your Phone Number"
                  name="phoneNumber"
                  value={formValues.phoneNumber}
                  onChange={handleChage}
                  isInvalid={!!formErrors.phoneNumber}
                  className={getValidationClass("phoneNumber")}
                />
                <Form.Control.Feedback type="invalid">
                  {formErrors.phoneNumber}
                </Form.Control.Feedback>
              </Form.Group>

<br />
              <Form.Group controlId="gender">
                <Form.Select
                  aria-label="select gender"
                  name="gender"
                  value={formValues.gender}
                  onChange={handleChage}
                  isInvalid={!!formErrors.gender}
                   className={getValidationClass("gender")}
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {formErrors.gender}
                </Form.Control.Feedback>
              </Form.Group>

              <div key={`inline-radio`} className="mt-3">
                <Form.Check
                  inline
                  label="Student"
                  name="usertype"
                  type="radio"
                  id={`inline-radio-1`}
                  value="student"
                  checked={formValues.usertype === "student"}
                  onChange={handleChage}
                  isInvalid={!!formErrors.usertype}
                  className={getValidationClass("usertype")}
                />
                <Form.Check
                  inline
                  label="professional"
                  name="usertype"
                  type="radio"
                  id={`inline-radio-2`}
                  value="professional"
                  checked={formValues.usertype === "professional"}
                  onChange={handleChage}
                  isInvalid={!!formErrors.usertype}
                  className={getValidationClass("usertype")}
                />
              </div>

              <Form.Group className="mb-3">
                <Form.Check
                  type="checkbox"
                  id="termAccepted"
                  label="You must agree to the Condition"
                  name="termAccepted"
                  checked={formValues.termAccepted}
                  onChange={handleChage}
                  isInvalid={!!formErrors.termAccepted}
                  feedback={formErrors.termAccepted}
                  className={getValidationClass("termAccepted")}
                  feedbackType="invalid"
                />
              </Form.Group>

              <Button
                className="mt-3"
                variant="success"
                type="submit"
                disabled={!isFormvalid()}
              >
                Register
              </Button>
            </Form>
          </Col>
          <Col md="3"></Col>
        </Row>
      </Container>
    </>
  );
}

export default SignupScreen;
