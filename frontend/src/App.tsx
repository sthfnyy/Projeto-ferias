import { Navigate, Route, Routes } from "react-router-dom";

import { HealthStatus } from "./components/HealthStatus";
import { RegisterPage } from "./pages/RegisterPage";

function StatusPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 p-6">
      <div className="w-full max-w-lg">
        <HealthStatus />
      </div>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/cadastro" replace />}
      />

      <Route path="/cadastro" element={<RegisterPage />} />

      <Route path="/status" element={<StatusPage />} />

      <Route
        path="*"
        element={<Navigate to="/cadastro" replace />}
      />
    </Routes>
  );
}

export default App;