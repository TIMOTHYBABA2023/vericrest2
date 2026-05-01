import { Routes, Route } from "react-router-dom";
import Onboarding from "./pages/Onboarding";
import Marketplace from "./pages/Marketplace";
import TrustPassport from "./pages/TrustPassport";
import Dashboard from "./pages/Dashboard";
import Escrow from "./pages/Escrow";
import LivenessCheck from "./pages/LivenessCheck";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Onboarding />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/passport" element={<TrustPassport />} />
      <Route path="/passport/:id" element={<TrustPassport />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/escrow" element={<Escrow />} />
      <Route path="/liveness" element={<LivenessCheck />} />
    </Routes>
  );
}
