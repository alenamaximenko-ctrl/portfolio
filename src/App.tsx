import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useNbspFix } from "@/lib/nbsp";
import { LanguageProvider } from "@/i18n/lang";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import NotionPage from "./pages/NotionPage.tsx";
import OtherProjectPage from "./pages/OtherProjectPage.tsx";
import VicvCase from "./pages/VicvCase.tsx";
import OzonCase from "./pages/OzonCase.tsx";
import VicvSubpage from "./pages/VicvSubpage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => {
  useNbspFix();

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
      <TooltipProvider>
        <Toaster />
      <Sonner />
      <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/page/:pageId" element={<NotionPage />} />
            <Route path="/projects/:slug" element={<OtherProjectPage />} />
            <Route path="/projects/:slug/:subSlug" element={<OtherProjectPage />} />
            <Route path="/case/vicv" element={<VicvCase />} />
            <Route path="/case/ozon" element={<OzonCase />} />
            <Route path="/case/vicv/:sub" element={<VicvSubpage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
};

export default App;
