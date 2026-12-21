import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { isConfigured } from "./utils/supabase";
import Loader from "./components/loader/Loader";
import ProtectedRoute from "./components/protectedRoute/ProtectedRoute";
import DashboardLayout from "./components/dashboardLayout/DashboardLayout";
import LoginPage from "./pages/LoginPage/LoginPage";
import OverviewPage from "./pages/OverviewPage/OverviewPage";
import ProjectsPage from "./pages/ProjectsPage/ProjectsPage";
import ProjectFormPage from "./pages/ProjectFormPage/ProjectFormPage";
import CategoriesPage from "./pages/CategoriesPage/CategoriesPage";
import CaseStudiesPage from "./pages/CaseStudiesPage/CaseStudiesPage";
import CaseStudyPage from "./pages/CaseStudyPage/CaseStudyPage";
import MediaPage from "./pages/MediaPage/MediaPage";
import SitePage from "./pages/SitePage/SitePage";
import ToolsPage from "./pages/ToolsPage/ToolsPage";
import MessagesPage from "./pages/MessagesPage/MessagesPage";
import SettingsPage from "./pages/SettingsPage/SettingsPage";
import ErrorPage from "./pages/ErrorPage/ErrorPage";

export default function App() {
  if (!isConfigured)
    return (
      <Loader text="Supabase isn't connected">
        <p className="loader__note">
          Copy <code>.env.example</code> to <code>.env</code>, paste your project&apos;s anon public key, then restart{" "}
          <code>npm start</code>.
        </p>
      </Loader>
    );

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/" element={<OverviewPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/new" element={<ProjectFormPage />} />
              <Route path="/projects/:id/edit" element={<ProjectFormPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/case-studies" element={<CaseStudiesPage />} />
              <Route path="/case-studies/:slug" element={<CaseStudyPage />} />
              <Route path="/media" element={<MediaPage />} />
              <Route path="/pages/:slug" element={<SitePage />} />
              <Route path="/tools" element={<ToolsPage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<ErrorPage />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
