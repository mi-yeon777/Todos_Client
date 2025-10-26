import { createBrowserRouter, RouterProvider } from "react-router-dom";
import GlobalLayout from "@/layouts/GlobalLayout";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Mgr from "@/pages/Mgr";

const router = createBrowserRouter([
  {
    path: "/",
    element: <GlobalLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "mgr", element: <Mgr /> },
      { path: "ping", element: <div>OK</div> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
