import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/SideBar/Sidebar";
import { Routes, Route } from "react-router-dom";
import Add from "./pages/Add/Add";
import List from "./pages/List/List";
import Orders from "./pages/Orders/Orders";
import { ToastContainer } from "react-toastify";
const App = () => {
  const path = "http://localhost:7000";
  return (
    <div>
      <ToastContainer />
      <Navbar />
      <hr />
      <div className="app-content">
        <Sidebar />
        <Routes>
          <Route path="/add" element={<Add path={path} />} />
          <Route path="/list" element={<List path={path} />} />
          <Route path="/orders" element={<Orders path={path} />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
