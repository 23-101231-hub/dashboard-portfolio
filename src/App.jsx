import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DataProvider } from "./context/DataContext";
import DashboardLayout from "./components/dashboardLayout/DashboardLayout";
import OverviewPage from "./pages/OverviewPage/OverviewPage";
import ProjectsPage from "./pages/ProjectsPage/ProjectsPage";
import ErrorPage from "./pages/ErrorPage/ErrorPage";

export default function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="*" element={<ErrorPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}
