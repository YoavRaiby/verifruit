
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Scan from "./pages/Scan";
import ProduceGuides from "./pages/ProduceGuides";
import AboutUs from "./pages/AboutUs";
import NotFound from "./pages/NotFound";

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
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/scan" element={<Scan />} />
          <Route path="/guides" element={<ProduceGuides />} />
          <Route path="/about" element={<AboutUs />} />
          
          {/* Fruit routes */}
          <Route path="/fruits/avocado" element={<Avocado />} />
          <Route path="/fruits/apple" element={<Apple />} />
          <Route path="/fruits/banana" element={<Banana />} />
          <Route path="/fruits/strawberry" element={<Strawberry />} />
          <Route path="/fruits/mango" element={<Mango />} />
          <Route path="/fruits/pineapple" element={<Pineapple />} />
          <Route path="/fruits/kiwi" element={<Kiwi />} />
          <Route path="/fruits/grape" element={<Grape />} />
          
          {/* Vegetable routes */}
          <Route path="/vegetables/tomato" element={<Tomato />} />
          <Route path="/vegetables/carrot" element={<Carrot />} />
          <Route path="/vegetables/broccoli" element={<Broccoli />} />
          <Route path="/vegetables/bell-pepper" element={<BellPepper />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
