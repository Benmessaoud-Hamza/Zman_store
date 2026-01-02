import React from "react";
import { HashRouter, Routes, Route, BrowserRouter } from "react-router-dom";
import { AppProvider } from "@/context/AppContext";
import { Layout } from "@/components/Layout";
import { ProductListingPage } from "@/pages/ProductListingPage";
import { AuthPage } from "@/pages/AuthPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { ProductDetailsPage } from "./pages/ProductDetailsPage";

const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<ProductListingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/products/:id" element={<ProductDetailsPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
