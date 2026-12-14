import { Routes, Route, useLocation } from "react-router-dom";

import DisclaimerBanner from "./components/DisclaimerBanner";
import Navbar from "./components/Navbar";
import ChatBot from "./components/ChatBot";
import AppLayout from "./components/AppLayout";

import Hero from "./sections/Hero";
import Features from "./sections/Features";
import Security from "./sections/Security";
import Cards from "./sections/Cards";
import BrandStory from "./sections/BrandStory";
import HowItWorks from "./sections/HowItWorks";
import FinalCta from "./sections/FinalCta";
import Footer from "./sections/Footer";

import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/admin/AdminDashboard";

import Dashboard from "./pages/app/Dashboard";
import AppCards from "./pages/app/Cards";
import AppTransactions from "./pages/app/Transactions";
import AppSavings from "./pages/app/Savings";
import AppProfile from "./pages/app/Profile";

import SendMoney from "./pages/app/SendMoney";
import SendSuccess from "./pages/app/SendSuccess";
import Transfer from "./pages/app/Transfer";

function LandingPage() {
  return (
    <>
      <Hero />
      <Features />
      <Security />
      <Cards />
      <BrandStory />
      <HowItWorks />
      <FinalCta />
    </>
  );
}

function App() {
  const location = useLocation();
  const hideChrome =
    location.pathname.startsWith("/app") ||
    location.pathname.startsWith("/admin");

  return (
    <div className="app">
      {!hideChrome && <DisclaimerBanner />}
      {!hideChrome && <Navbar />}

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="cards" element={<AppCards />} />
          <Route path="transactions" element={<AppTransactions />} />
          <Route path="savings" element={<AppSavings />} />
          <Route path="profile" element={<AppProfile />} />
          <Route index element={<Dashboard />} />
          <Route path="send" element={<SendMoney />} />
          <Route path="send/transfer" element={<Transfer />} />
          <Route path="send/success" element={<SendSuccess />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>

      {!hideChrome && <Footer />}
      {!hideChrome && <ChatBot />}
    </div>
  );
}

export default App;
