import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Browse from "./pages/Browse";
import ItemDetails from "./pages/ItemDetails";
import ReportItem from "./pages/ReportItem";
import ReportPosted from "./pages/ReportPosted";
import ClaimRequest from "./pages/ClaimRequest";
import ClaimSent from "./pages/ClaimSent";
import MyAccount from "./pages/MyAccount";
import Notifications from "./pages/Notifications";
import AdminDashboard from "./pages/AdminDashboard";
import AdminPickup from "./pages/AdminPickup";
import NotFound from "./pages/NotFound";

const student = (el) => <ProtectedRoute>{el}</ProtectedRoute>;
const admin = (el) => <ProtectedRoute admin>{el}</ProtectedRoute>;

export default function App() {
  return (
    <Routes>
      {/* public */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/browse" element={<Browse />} />
      <Route path="/items/:id" element={<ItemDetails />} />
      {/* students */}
      <Route path="/report" element={student(<ReportItem />)} />
      <Route path="/report/posted" element={student(<ReportPosted />)} />
      <Route path="/items/:id/claim" element={student(<ClaimRequest />)} />
      <Route path="/claim/sent" element={student(<ClaimSent />)} />
      <Route path="/account" element={student(<MyAccount />)} />
      <Route path="/notifications" element={student(<Notifications />)} />
      {/* admin */}
      <Route path="/admin" element={admin(<AdminDashboard />)} />
      <Route path="/admin/pickup" element={admin(<AdminPickup />)} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
