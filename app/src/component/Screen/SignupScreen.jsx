import { object } from "prop-types";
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
  const [formErrors, setFormValues] = useState({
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
  const handleChage = (e) => {
    const { name, value, type, checked } = e.terget;
    const newValue = type == "checkbox" ? checked : value;

    setFormValues({
      ...formValues,
      [name]: newValue,
    });
    setFormValues(name,value)
  };

  const isFormvalid = () => {
    return (
      object.values(formErrors).every((error) => error === null) &&
      Object.values(formErrors).every(
        (value) => value !== "" && value !== false,
      )
    );
  };

  const validateField = (name, value) => {
    let errormassage = null;
    switch (name) {
      case "firstname":
      case "lastname":
        if (!value) {
          errormassage = "this value is required ...";
        }

        break;
      case "email":
        if (!value) {
          errormassage = "this value is required ...";
        }
        break;
      case "password":
        if (!value.length < 6) {
          errormassage = "this value is required ...";
        }
        break;
      case "comfirmPassword":
        if (value !== formValues.password) {
          errormassage = "this value is required ...";
        }
        break;
        case "phonenumber":
          if(!value || value.length<10){
          errormassage="this value is required ..."
        }
        break
        case "gender" :
          if(!value){
          errormassage="this value is required ..."
        }
        break
        case "usertype":
          if(!value){
          errormassage="this value is required ..."
        }
        break
        case "termAccepted" :
          if(!value){
          errormassage="this value is required ..."
        }
        break
        default:
          break

    }
    formErrors({
      ...formErrors,
      [name]:errormassage
    })
  };

  return (
    <>
      <Container>
        <Row>
          <Col md="3"></Col>
          <Col md="6">
            <Form>
              <br />
              <h3 className="text-center">Signup Here</h3>
              <Form.Group controlId="firstname" classname="mt-3">
                <Form.Label>FirstName :</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your First name"
                  name="firstname"
                  value={formValues.firstname}
                  onChange={handleChage}
                  isInvalid={!!formErrors.firstname}
                  ></Form.Control>
                  <Form.Control.Feedback type="invaild">{formErrors.firstname}</Form.Control.Feedback>
                
              </Form.Group>
              <Form.Group controlId="lastname" classname="mt-3">
                <Form.Label>LastName :</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your Last name"
                  name="lastname"
                  value={formValues.lastname}
                  onChange={handleChage}
                  isInvalid={!!formErrors.lastname}
                ></Form.Control>
              </Form.Group>
              <Form.Group controlId="email" classname="mt-3">
                <Form.Label>E-mail :</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your E-mail"
                  name="email"
                  value={formValues.email}
                  onChange={handleChage}
                  isInvalid={!!formErrors.email}
                ></Form.Control>
              </Form.Group>
              <Form.Group controlId="password" classname="mt-3">
                <Form.Label>Password :</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your Password"
                  name="password"
                  value={formValues.password}
                  onChange={handleChage}
                  isInvalid={!!formErrors.password}
                ></Form.Control>
              </Form.Group>
              <Form.Group controlId="comfirmPassword" classname="mt-3">
                <Form.Label>Confirm Password :</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Comfirm Password"
                  name="comfirmPassword"
                  value={formValues.comfirmPassword}
                  onChange={handleChage}
                  isInvalid={!!formErrors.comfirmPassword}
                ></Form.Control>
              </Form.Group>
              <Form.Group controlId="phoneNumber" classname="mt-3">
                <Form.Label>Phone number :</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your Phone Number classname="
                  name="phoneNumber"
                  value={formValues.phoneNumber}
                  onChange={handleChage}
                  isInvalid={!!formErrors.phoneNumber}
                ></Form.Control>
              </Form.Group>

              <Form.Select
                className="mt-3"
                aria-label="select gender"
                name="gender"
                value={formValues.gender}
                onChange={handleChage}
              >
                <option>Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </Form.Select>

              <div key={`inline-radio`} className="mt-3">
                <Form.Check
                  inline
                  label="Student"
                  name="usertype"
                  type="radio"
                  id={`inline-radio-1`}
                  value={formValues.usertype}
                  onChange={handleChage}
                />
                <Form.Check
                  inline
                  label="professional"
                  name="usertype"
                  type="radio"
                  id={`inline-radio-2`}
                  value={formValues.usertype}
                  onChange={handleChage}
                />
              </div>
              <Form.Group className="mb-3">
                <Form.Check
                  required
                  type="checkbox"
                  label="You must agree to the Condition"
                  name="termAccepted"
                  value={formValues.termAccepted}
                  onChange={handleChage}
                />
              </Form.Group>
              <Button
                className="mt-3"
                variant="success"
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
