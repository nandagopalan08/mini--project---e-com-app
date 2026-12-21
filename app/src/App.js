import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import { Container } from "react-bootstrap";
import Home from "./component/Home";
import Footer from "./component/Footer";
import SignupScreen from "./component/Screen/SignupScreen";
import LoginScreen from "./component/Screen/LoginScreen";
export default function App() {
  return (
    <>
      <BrowserRouter>
        <Header />

        <main>
          <Container>
            <Routes>
              <Routes>
                <Route path="/" element={<Home />} />
              </Routes>
              <Routes>
                <Route path="/product/:id" element={< home />} />
              </Routes>
              <Routes>
                <Route path="/Signup" element={<SignupScreen />} />
              </Routes>
              <Routes>
                <Route path="/Login" element={<LoginScreen />} />
              </Routes>
            </Routes>
          </Container>
        </main>

        <Footer />
      </BrowserRouter>
    </>
  );
}
