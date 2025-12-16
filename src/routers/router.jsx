import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
// import About from "../components/Home/About";
// import Services from "../components/Home/Services";
// import Portfolio from "../components/Home/Portfolio";
// import Contact from "../components/Home/Contact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [{ index: true, element: <Home /> }],
  },
]);

export default router;
