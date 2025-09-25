import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import { store, persistor } from "./App/store.js";
import { PersistGate } from "redux-persist/integration/react";
import Layout from "./Layout/Layout.jsx";
import DashboardLayout from './Layout/dashboardLayout.jsx'
import Home from "./pages/Home.jsx";
import Contact from "./pages/Contact.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import VehicleOwnerRegister from "./pages/VehicleOwnerRegister.jsx"
import SignUp from "./pages/AdminSignUp.jsx";
import SignIn from "./pages/AdminSignIn.jsx";
import StickerPage from "./pages/Admin/StickerPage.jsx"
import QrScanner from "./pages/Admin/QrScanner.jsx";
import Dashboard from "./pages/Admin/Dashboard.jsx";
import Profile from "./pages/Admin/Profile.jsx";
import ApprovedVehicleOwners from "./pages/Admin/ApprovedVehicleOwners.jsx";
import PrivateRoute from "./components/Dashboard/PrivateRoute.jsx";


const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="vehicle-owner/register" element={<VehicleOwnerRegister />} />
        <Route path="admin/sign-up" element={<SignUp />} />
        <Route path="admin/sign-in" element={<SignIn />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        
      </Route>

      <Route
        path="admin-panel"
        element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<QrScanner />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="vehicle-owners" element={<ApprovedVehicleOwners />} />
        <Route path="profile" element={<Profile />} />
        <Route path="sticker/:vehicleOwnerId" element={<StickerPage />} />
      </Route>
    </>
  )
);

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <RouterProvider router={router} />
    </PersistGate>
  </Provider>
);
