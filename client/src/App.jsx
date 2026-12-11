
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css"
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import EditEvent from "./pages/EditEvent";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateEvent from "./pages/CreateEvent";
import PublicEvent from "./pages/PublicEvent";
import RegistrationFormBuilder from "./pages/RegistrationFormBuilder";
import EventRegistration from "./pages/EventRegistration";
import RegistrationSuccess from "./pages/RegistrationSuccess";
import Participants from "./pages/Participants";
import { Toaster } from "react-hot-toast";

function App() {

  return (
    <BrowserRouter>

      <Toaster position="top-right" />

      <Routes>

        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
<Route
  path="/create-event"
  element={
    <ProtectedRoute>
      <CreateEvent />
    </ProtectedRoute>
  }
/>
<Route
  path="/edit-event/:id"
  element={
    <ProtectedRoute>
      <EditEvent />
    </ProtectedRoute>
  }
/>
<Route
  path="/events/:slug"
  element={<PublicEvent />}
/>
<Route
  path="/events/:id/registration-form"
  element={
    <ProtectedRoute>
      <RegistrationFormBuilder />
    </ProtectedRoute>
  }
/>
<Route
  path="/events/:slug/register"
  element={<EventRegistration />}
/>

<Route
  path="/registration-success"
  element={<RegistrationSuccess />}
/>
<Route
  path="/participants"
  element={
    <ProtectedRoute>
      <Participants />
    </ProtectedRoute>
  }
/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;
