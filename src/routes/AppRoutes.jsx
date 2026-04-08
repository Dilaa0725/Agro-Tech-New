import { Routes, Route } from "react-router-dom";
import '@fortawesome/fontawesome-free/css/all.min.css';

// Pages
import HomePage from "../pages/HomePage";
import BlogPage from "../pages/BlogPage";
import BlogDetailsPage from "../pages/BlogDetailsPage";
import HomeGardening from "../pages/HomeGardening";
import MarketingPage from "../pages/MarketingPage";
import CommericialCultivation from "../pages/CommericialCultivation";
import ToolsPage from "../pages/ToolsPage";
import ContactUs from "../pages/ContactUs";
import AgryTechPage from "../pages/Agry_Tech";
import AboutUs from "../pages/AboutUs";
import Category from "../pages/Category";
import PrivacyPolicy from "../pages/PrivacyPolicy";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Main Pages */}
      <Route path="/" element={<HomePage />} />
      <Route path="/gardening" element={<HomeGardening />} />
      <Route path="/commercial-cultivation" element={<CommericialCultivation />} />
      <Route path="/commericial-cultivation" element={<CommericialCultivation />} />
      <Route path="/marketing" element={<MarketingPage />} />
      <Route path="/tools" element={<ToolsPage />} />
      <Route path="/category" element={<Category />} />
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/agry-tech" element={<AgryTechPage />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/news" element={<BlogPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog-details" element={<BlogDetailsPage />} />
      <Route path="/news-details" element={<BlogDetailsPage />} />

      {/* 404 Page - Must be last */}
      {/* <Route path="*" element={<ErrorPage />} /> */}
    </Routes>
  );
}