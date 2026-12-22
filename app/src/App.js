import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import { Container } from "react-bootstrap";
import Home from "./component/Home";
import Footer from "./component/Footer";
import SignupScreen from "./component/Screen/SignupScreen";
import LoginScreen from "./component/Screen/LoginScreen";
import ProductDetails from "./component/Screen/ProductDetails";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Header />

        <main>
          <Container>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/Signup" element={<SignupScreen />} />
              <Route path="/Login" element={<LoginScreen />} />
            </Routes>
          </Container>
        </main>

        <Footer />
      </BrowserRouter>
    </>
  );
}