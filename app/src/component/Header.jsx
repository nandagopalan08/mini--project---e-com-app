import React from "react";
import { Navbar, Container, Nav } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";

function Header() {
  return (
    <Navbar bg="" variant="dark" CollapseOnSelect>
      <Container>
        <LinkContainer to="/">
        <Navbar.Brand>Ecommerce Layout</Navbar.Brand>
         </LinkContainer>
        
          <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
                <LinkContainer to="/">
                    <Nav.Link >Home</Nav.Link>
                </LinkContainer>

                <LinkContainer to="/Signup">
                  <Nav.Link >Sign up</Nav.Link>
                </LinkContainer>

                <LinkContainer to="/Login">
                      <Nav.Link >Login</Nav.Link>
                </LinkContainer>
             

            </Nav>
          </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
