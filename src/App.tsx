
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClientProvider } from "@tanstack/react-query";
import { createQueryClient } from "@/lib/query-client";
import { BrowserRouter, Routes, Route, RouteProps } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import PrivateRoute from "@/components/auth/PrivateRoute";
import React from "react";

// Pages
import Index from "./pages/Index";
import Scan from "./pages/Scan";
import ProduceGuides from "./pages/ProduceGuides";
import AboutUs from "./pages/AboutUs";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Profile from "./pages/Profile";

// Fruit pages
import Avocado from "./pages/fruits/Avocado";
import Apple from "./pages/fruits/Apple";
import Banana from "./pages/fruits/Banana";
import Strawberry from "./pages/fruits/Strawberry";
import Mango from "./pages/fruits/Mango";
import Pineapple from "./pages/fruits/Pineapple";
import Kiwi from "./pages/fruits/Kiwi";
import Grape from "./pages/fruits/Grape";

// Vegetable pages
import Tomato from "./pages/vegetables/Tomato";
import Carrot from "./pages/vegetables/Carrot";
import Broccoli from "./pages/vegetables/Broccoli";
import BellPepper from "./pages/vegetables/BellPepper";

const queryClient = createQueryClient();

// Helper wrapper component to fix type issues
const SafeRoute = (props: RouteProps & { element: React.ReactNode }) => {
  return <Route {...props} />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <SafeRoute path="/" element={<Index />} />
            <SafeRoute path="/login" element={<Login />} />
            <SafeRoute path="/register" element={<Register />} />
            <SafeRoute path="/forgot-password" element={<ForgotPassword />} />
            <SafeRoute path="/about" element={<AboutUs />} />
            
            {/* Protected routes */}
            <SafeRoute 
              path="/scan" 
              element={
                <PrivateRoute>
                  <Scan />
                </PrivateRoute>
              } 
            />
            <SafeRoute 
              path="/guides" 
              element={
                <PrivateRoute>
                  <ProduceGuides />
                </PrivateRoute>
              } 
            />
            <SafeRoute 
              path="/profile" 
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              } 
            />
            
            {/* Fruit routes */}
            <SafeRoute 
              path="/fruits/avocado" 
              element={
                <PrivateRoute>
                  <Avocado />
                </PrivateRoute>
              } 
            />
            <SafeRoute 
              path="/fruits/apple" 
              element={
                <PrivateRoute>
                  <Apple />
                </PrivateRoute>
              } 
            />
            <SafeRoute 
              path="/fruits/banana" 
              element={
                <PrivateRoute>
                  <Banana />
                </PrivateRoute>
              } 
            />
            <SafeRoute 
              path="/fruits/strawberry" 
              element={
                <PrivateRoute>
                  <Strawberry />
                </PrivateRoute>
              } 
            />
            <SafeRoute 
              path="/fruits/mango" 
              element={
                <PrivateRoute>
                  <Mango />
                </PrivateRoute>
              } 
            />
            <SafeRoute 
              path="/fruits/pineapple" 
              element={
                <PrivateRoute>
                  <Pineapple />
                </PrivateRoute>
              } 
            />
            <SafeRoute 
              path="/fruits/kiwi" 
              element={
                <PrivateRoute>
                  <Kiwi />
                </PrivateRoute>
              } 
            />
            <SafeRoute 
              path="/fruits/grape" 
              element={
                <PrivateRoute>
                  <Grape />
                </PrivateRoute>
              } 
            />
            
            {/* Vegetable routes */}
            <SafeRoute 
              path="/vegetables/tomato" 
              element={
                <PrivateRoute>
                  <Tomato />
                </PrivateRoute>
              } 
            />
            <SafeRoute 
              path="/vegetables/carrot" 
              element={
                <PrivateRoute>
                  <Carrot />
                </PrivateRoute>
              } 
            />
            <SafeRoute 
              path="/vegetables/broccoli" 
              element={
                <PrivateRoute>
                  <Broccoli />
                </PrivateRoute>
              } 
            />
            <SafeRoute 
              path="/vegetables/bell-pepper" 
              element={
                <PrivateRoute>
                  <BellPepper />
                </PrivateRoute>
              } 
            />
            
            <SafeRoute path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
