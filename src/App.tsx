import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import PrivateRoute from "@/components/auth/PrivateRoute";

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

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <LanguageProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/about" element={<AboutUs />} />
              
              {/* Protected routes */}
              <Route 
                path="/scan" 
                element={
                  <PrivateRoute>
                    <Scan />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/guides" 
                element={
                  <PrivateRoute>
                    <ProduceGuides />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/profile" 
                element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                } 
              />
              
              {/* Fruit routes */}
              <Route 
                path="/fruits/avocado" 
                element={
                  <PrivateRoute>
                    <Avocado />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/fruits/apple" 
                element={
                  <PrivateRoute>
                    <Apple />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/fruits/banana" 
                element={
                  <PrivateRoute>
                    <Banana />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/fruits/strawberry" 
                element={
                  <PrivateRoute>
                    <Strawberry />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/fruits/mango" 
                element={
                  <PrivateRoute>
                    <Mango />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/fruits/pineapple" 
                element={
                  <PrivateRoute>
                    <Pineapple />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/fruits/kiwi" 
                element={
                  <PrivateRoute>
                    <Kiwi />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/fruits/grape" 
                element={
                  <PrivateRoute>
                    <Grape />
                  </PrivateRoute>
                } 
              />
              
              {/* Vegetable routes */}
              <Route 
                path="/vegetables/tomato" 
                element={
                  <PrivateRoute>
                    <Tomato />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/vegetables/carrot" 
                element={
                  <PrivateRoute>
                    <Carrot />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/vegetables/broccoli" 
                element={
                  <PrivateRoute>
                    <Broccoli />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/vegetables/bell-pepper" 
                element={
                  <PrivateRoute>
                    <BellPepper />
                  </PrivateRoute>
                } 
              />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </LanguageProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
