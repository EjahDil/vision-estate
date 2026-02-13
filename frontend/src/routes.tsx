import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { loadSession } from "./api/session";
import Home from "./pages/Home";
import Catalogue from "./pages/catalogue/Catalogue";
import CompareListings from "./pages/catalogue/CompareListings";
import ListingDetail from "./pages/catalogue/ListingDetail";
import VRGallery from "./pages/vr/VRGallery";
import VRConfigurator from "./pages/vr/VRConfigurator";
import MapSearch from "./pages/catalogue/MapSearch";
import About from "./pages/util/About";
import Contact from "./pages/util/Contact";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import VerifyIdentity from "./pages/auth/VerifyIdentity";
import ClosingChecklist from "./pages/flows/ClosingChecklist";
import PurchaseVerification from "./pages/flows/PurchaseVerification";
import SavedProperties from "./pages/dashboard/SavedProperties";
import FeedbackHistory from "./pages/dashboard/FeedbackHistory";
import PostViewingFeedback from "./pages/flows/PostViewingFeedback";
import OfferDetails from "./pages/flows/OfferDetails";
import FinalOfferReview from "./pages/flows/FinalOfferReview";
import OfferSubmitted from "./pages/flows/OfferSubmitted";
import CounterOfferReceived from "./pages/flows/CounterOfferReceived";
import CounterOfferNegotiation from "./pages/flows/CounterOfferNegotiation";
import ScheduleViewing from "./pages/flows/ScheduleViewing";
import Messages from "./pages/dashboard/Messages";
import ListingManagement from "./pages/dashboard/ListingManagement";
import ListingAnalytics from "./pages/dashboard/ListingAnalytics";
import OfferManagement from "./pages/dashboard/OfferManagement";
import OfferReview from "./pages/dashboard/OfferReview";
import AgentPerformance from "./pages/dashboard/AgentPerformance";
import AdminAgentPerformance from "./pages/dashboard/AdminAgentPerformance";
import NewListingMedia from "./pages/dashboard/NewListingMedia";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import AdminListingApprovals from "./pages/dashboard/AdminListingApprovals";
import AdminFeedbackHistory from "./pages/dashboard/AdminFeedbackHistory";
import SecurityVerifier from "./pages/settings/security";
import AdminListingManagement from "./pages/dashboard/AdminListingManagement";
import AdminListingAnalytics from "./pages/dashboard/AdminListingAnalytics";
import AdminNewListingMedia from "./pages/dashboard/AdminNewListingMedia";
import AdminTransactionRequests from "./pages/dashboard/AdminTransactionRequest";

const RequireAuth = () => {
  const location = useLocation();
  const session = loadSession();

  if (!session?.accessToken) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

interface RequireRoleProps {
  allowedRoles: string[];
}

const RequireRole = ({ allowedRoles }: RequireRoleProps) => {
  const location = useLocation();
  const session = loadSession();

  if (!session?.accessToken) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!allowedRoles.includes(session.user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/catalogue" element={<Catalogue />} />
      <Route path="/catalogue/compare" element={<CompareListings />} />
      <Route path="/map-search" element={<MapSearch />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify" element={<VerifyIdentity />} />
      <Route element={<RequireAuth />}>
        <Route path="/closing-checklist" element={<ClosingChecklist />} />
        <Route path="/purchase-verification" element={<PurchaseVerification />} />
        <Route path="/e-2fa-verify" element={<SecurityVerifier/>} />
        <Route path="/saved" element={<SavedProperties />} />
        <Route path="/catalogue/:id" element={<ListingDetail />} />
        <Route path="/vr-gallery" element={<VRGallery />} />
        <Route path="/feedback-history" element={<FeedbackHistory />} />
        <Route path="/post-viewing-feedback" element={<PostViewingFeedback />} />
        <Route path="/offer-details" element={<OfferDetails />} />
        <Route path="/final-offer-review" element={<FinalOfferReview />} />
        <Route path="/offer-submitted" element={<OfferSubmitted />} />
        <Route path="/counter-offer-received" element={<CounterOfferReceived />} />
        <Route path="/counter-offer-negotiation" element={<CounterOfferNegotiation />} />
        <Route path="/schedule-viewing" element={<ScheduleViewing />} />
        <Route path="/messages" element={<Messages />} />
        <Route element={<RequireRole allowedRoles={["agent"]} />}>
          {/* <Route path="/listing-management" element={<ListingManagement />} /> */}
          {/* <Route path="/listing-analytics" element={<ListingAnalytics />} /> */}
          <Route path="/offer-management" element={<OfferManagement />} />
          <Route path="/offer-review/:offerId?" element={<OfferReview />} />
          {/* <Route path="/agent-performance" element={<AgentPerformance />} /> */}
          <Route path="/new-listing-media" element={<NewListingMedia />} />
          <Route path="/feedback-history" element={<FeedbackHistory />} />
        </Route>
        <Route element={<RequireRole allowedRoles={["admin"]} />}>
          <Route path="/admin/listing-management" element={<AdminListingManagement />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/listing-approvals" element={<AdminListingApprovals />} />
          <Route path="/admin/agent-performance" element={<AdminAgentPerformance />} />
          <Route path="/admin/feedback-history" element={<AdminFeedbackHistory />} />
          <Route path="/vr-configurator" element={<VRConfigurator />} />
          <Route path="/admin/listing-analytics" element={<AdminListingAnalytics />} />
          <Route path="/admin/new-listing-media" element={<AdminNewListingMedia />} />
          <Route path="/admin/purchase-listings" element={<AdminTransactionRequests/>} />
        </Route>
      </Route>
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
