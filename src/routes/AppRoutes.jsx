// import "./App.css";
import { Route, Routes } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import EmailInstructions from "../pages/auth/EmailInstructions";
import VerifyEmail from "../pages/auth/VerifyEmail";
import ResetPassword from "../pages/auth/ResetPassword";
import Author from "../pages/dashboard/author/Author";
import Editor from "../pages/dashboard/editor/Editor";
import ChiefEditor from "../pages/dashboard/chief-editor/ChiefEditor";
import Reviewer from "../pages/dashboard/reviewer/Reviewer";
import AssociateEditor from "../pages/dashboard/associate-editor/AssociateEditor";
import AdminDashboardSystem from "../pages/dashboard/admin/AdminDashboardSystem";
import ContactUs from "../pages/contact/ContactUs";
import VerifyOTP from "../pages/auth/VerifyOTP";
import RoleGuard from "../components/auth/RoleGuard";
import PublicGuard from "../components/auth/PublicGuard";
import Messages from "../pages/dashboard/common/Messages";
import Home from "../pages/Home/Home";
import Archives from "../pages/Archives/Archives";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ViewPublishedPapers from "../pages/Public/ViewPublishedPapers";
import NotFound from "../pages/error/NotFound";

function PageRoute() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/viewpublishedpapers" element={<ViewPublishedPapers />} />
        <Route path="/archives" element={<><Archives /><Footer /></>} />

        <Route path="/auth/register" element={<PublicGuard><Register /></PublicGuard>} />
        <Route path="/auth/email-verify" element={<VerifyEmail />} />
        <Route path="/auth/login" element={<PublicGuard><Login /></PublicGuard>} />
        <Route path="/auth/forgot-password" element={<PublicGuard><ForgotPassword /></PublicGuard>} />
        <Route path="/auth/verify-otp" element={<PublicGuard><VerifyOTP /></PublicGuard>} />
        <Route path="/auth/reset-password" element={<PublicGuard><ResetPassword /></PublicGuard>} />
        <Route path="/contact" element={<><div className="pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen"><ContactUs /></div><Footer /></>} />
        <Route
          path="/auth/email-instructions"
          element={<PublicGuard><EmailInstructions /></PublicGuard>}
        />

        <Route
          path="/author"
          element={
            <RoleGuard allowedRoles={["Author"]}>
              <Author />
            </RoleGuard>
          }
        />
        <Route
          path="/editor"
          element={
            <RoleGuard allowedRoles={["Editor", "Associate Editor"]}>
              <Editor />
            </RoleGuard>
          }
        />
        <Route
          path="/chief-editor"
          element={
            <RoleGuard allowedRoles={["Editor in Chief"]}>
              <ChiefEditor />
            </RoleGuard>
          }
        />
        <Route
          path="/reviewer"
          element={
            <RoleGuard allowedRoles={["Reviewer"]}>
              <Reviewer />
            </RoleGuard>
          }
        />
        <Route
          path="/associate-editor"
          element={
            <RoleGuard allowedRoles={["Associate Editor"]}>
              <AssociateEditor />
            </RoleGuard>
          }
        />
        <Route path="/admin-system" element={<AdminDashboardSystem />} />
        <Route path="/messages" element={<Messages />} />

        {/* Wildcard Route for 404 */}
        <Route path="*" element={<NotFound />} />

        {/* <Route path="/user/forget-password" element={<ForgotPassword />} />
        <Route path="/user/reset-password" element={<ResetPassword />} />
        <Route path="/user/Verify-email" element={<VerifyCode />} />
        <Route path="/author-dashboard" element={<AuthorDashboard />} />
        <Route path="/user/email-instruction" element={<EmailInstructions />} />

        <Route
          path="/editor-in-chief-dashboard"
          element={<ChiefEditorDashboard />}
        />
        <Route path="/editor-dashboard" element={<EditorDashboard />} />
        <Route path="/reviewer-dashboard" element={<ReviewerDashboard />} /> */}
      </Routes>
    </>
  );
}

export default PageRoute;
