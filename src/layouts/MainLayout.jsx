import { Outlet } from "react-router-dom";

import Navbar from "../components/shared/Navbar";

import Footer from "../components/shared/Footer";
// import Header from "../components/shared/Header";

const MainLayout = () => {
  return (
    <div>
      <Navbar />
      {/* <NavLinks /> */}

      <Outlet />

      <Footer />
    </div>
  );
};

export default MainLayout;
