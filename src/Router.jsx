import { createBrowserRouter } from "react-router-dom";

import App from "./App";

import Home from "./pages/Home";
import Carrer from "./pages/Carrer";
import Academics from "./pages/Academics";
import Enquiry from "./pages/Enquiry";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,

    children: [
      {
        path: "",
        element: <Home />
      },

      {
        path: "carrer",
        element: <Carrer />
      },

      {
        path: "academics",
        element: <Academics />
      },

      {
        path: "enquiry",
        element: <Enquiry />
      }
    ]
  }
]);

export default router;