import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Bins from "./pages/Bins";
import Reports from "./pages/Reports";

function App() {

  const token = localStorage.getItem("token");

  return (

    <BrowserRouter>

      <Routes>

        {/* HOME PAGE */}

        <Route
          path="/"
          element={<Home />}
        />

        {/* LOGIN */}

        <Route
          path="/login"
          element={<Login />}
        />

        {/* DASHBOARD */}

        <Route
          path="/dashboard"
          element={
            token
              ? <Dashboard />
              : <Navigate to="/login" />
          }
        />

        {/* BINS */}

        <Route
          path="/bins"
          element={
            token
              ? <Bins />
              : <Navigate to="/login" />
          }
        />

        {/* REPORTS */}

        <Route
          path="/reports"
          element={
            token
              ? <Reports />
              : <Navigate to="/login" />
          }
        />

        {/* INVALID ROUTES */}

        <Route
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;