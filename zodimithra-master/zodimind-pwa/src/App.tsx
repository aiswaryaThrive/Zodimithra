import React, { Suspense, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { appRoutes } from "@/routes/appRoutes";
import "react-toastify/dist/ReactToastify.css";
import { Loader2 } from "lucide-react";

const renderRoutes = (routes: any[]) =>
  routes.map((route) => {
    if (route.children) {
      return (
        <Route
          key={route.path || Math.random()}
          element={route.element}
          path={route.path}
        >
          {renderRoutes(route.children)}
        </Route>
      );
    }
    return (
      <Route
        key={route.path || Math.random()}
        path={route.path}
        element={route.element}
      />
    );
  });

const App: React.FC = () => {
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("dark");
    root.classList.add("light");
  }, []);
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        draggable
        pauseOnHover
        theme="colored"
        style={{ right: "1em" }}
      />
      
      <Router>
        <Suspense
          fallback={
            <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center p-10 animate-spin">
                <Loader2 className="h-8 w-8 text-primary" />
              </div>
            </div>
          }
        >
          <Routes>{renderRoutes(appRoutes)}</Routes>
        </Suspense>
      </Router>
    </>
  );
};

export default App;
