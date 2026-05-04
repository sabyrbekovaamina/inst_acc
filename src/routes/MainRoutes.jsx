import React from "react";
import Public from "../pages/public/Public";
import Create from "../pages/create/Create";
import { Route, Routes } from "react-router-dom";

const MainRoutes = () => {
  const routes = [
    {
      link: "/public",
      element: <Public />,
    },
    {
      link: "/create",
      element: <Create />,
    },
  ];
  return (
    <div>
      <Routes>
        {routes.map((item, idx) => (
          <Route key={idx} path={item.link} element={item.element} />
        ))}
      </Routes>
    </div>
  );
};

export default MainRoutes;
