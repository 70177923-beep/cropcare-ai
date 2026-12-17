import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { PublicOnlyRoute } from "./components/auth/PublicOnlyRoute";
import { PageLayout } from "./components/layout/PageLayout";
import { AuthProvider } from "./contexts/AuthContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { CropGuidesIndexPage } from "./pages/CropGuidesIndexPage";
import { DashboardPage } from "./pages/DashboardPage";
import { DetectDiseasePage } from "./pages/DetectDiseasePage";
import { LandingPage } from "./pages/LandingPage";
import { LoginPage } from "./pages/LoginPage";
import { ScanHistoryPage } from "./pages/ScanHistoryPage";
import { ScanResultPage } from "./pages/ScanResultPage";
import { SignupPage } from "./pages/SignupPage";
import { CottonGuidePage } from "./pages/guides/CottonGuidePage";
import { RiceGuidePage } from "./pages/guides/RiceGuidePage";
import { TomatoGuidePage } from "./pages/guides/TomatoGuidePage";
import { WheatGuidePage } from "./pages/guides/WheatGuidePage";

export function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <PageLayout>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/guides" element={<CropGuidesIndexPage />} />
              <Route path="/guides/wheat" element={<WheatGuidePage />} />
              <Route path="/guides/rice" element={<RiceGuidePage />} />
              <Route path="/guides/cotton" element={<CottonGuidePage />} />
              <Route path="/guides/tomato" element={<TomatoGuidePage />} />
              <Route
                path="/login"
                element={
                  <PublicOnlyRoute>
                    <LoginPage />
                  </PublicOnlyRoute>
                }
              />
              <Route
                path="/signup"
                element={
                  <PublicOnlyRoute>
                    <SignupPage />
                  </PublicOnlyRoute>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/detect"
                element={
                  <ProtectedRoute>
                    <DetectDiseasePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/scans"
                element={
                  <ProtectedRoute>
                    <ScanHistoryPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/scans/:scanId"
                element={
                  <ProtectedRoute>
                    <ScanResultPage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PageLayout>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
