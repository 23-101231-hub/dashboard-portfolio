import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DataProvider } from "./context/DataContext";
import DashboardLayout from "./components/dashboardLayout/DashboardLayout";
import ErrorPage from "./pages/ErrorPage/ErrorPage";

export default function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="*" element={<ErrorPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}
