// import React from "react";
import { routeConfig } from "./Routes";
import ProtectedRoute from "../components/ProtectedRoute";
import { Route, Routes, Navigate } from "react-router-dom";
import SideNavigationbar from "../components/Common/Sidebar";
import { PATH } from "../constants/routeConstants";

export default function RouterConfig() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={PATH.SIGNIN} replace />} />
      {routeConfig.map((route) => {
        const { route: path, Component: Comp } = route;
        return route?.isPublic ? (
          <Route key={route.key} path={path} element={<Comp />} />
        ) :
        (route.type==1)?(
          <Route key={route.key} path={path} element={<Comp />} />
        ):
        (
          <Route key={route.key} element={<ProtectedRoute><SideNavigationbar /></ProtectedRoute>}>
            <Route path={path} element={<Comp />} />
          </Route>
        );
      })}
    </Routes> 
  ); 
}
