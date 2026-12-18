import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DataProvider } from "./context/DataContext";
import DashboardLayout from "./components/dashboardLayout/DashboardLayout";
import OverviewPage from "./pages/OverviewPage/OverviewPage";
import ProjectsPage from "./pages/ProjectsPage/ProjectsPage";
import ProjectFormPage from "./pages/ProjectFormPage/ProjectFormPage";
import CategoriesPage from "./pages/CategoriesPage/CategoriesPage";
import ToolsPage from "./pages/ToolsPage/ToolsPage";
import MessagesPage from "./pages/MessagesPage/MessagesPage";
import SettingsPage from "./pages/SettingsPage/SettingsPage";
import ErrorPage from "./pages/ErrorPage/ErrorPage";

export default function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/new" element={<ProjectFormPage />} />
            <Route path="/projects/:id/edit" element={<ProjectFormPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<ErrorPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}
