import { createBrowserRouter, RouterProvider } from "react-router-dom";
import GlobalLayout from "@/layouts/GlobalLayout";
import Todo from "@/pages/Todo";
import Login from "@/pages/Login";
import Mgr from "@/pages/Mgr";

const router = createBrowserRouter([
  {
    path: "/",
    element: <GlobalLayout />,
    children: [
      { index: true, element: <Todo /> },
      { path: "login", element: <Login /> },
      { path: "mgr", element: <Mgr /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
