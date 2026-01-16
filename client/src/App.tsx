import { Switch, Route, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { AppProvider } from "@/lib/store";
import { BottomNav } from "@/components/BottomNav";
import Home from "@/pages/Home";
import Search from "@/pages/Search";
import BookClubs from "@/pages/BookClubs";
import Reviews from "@/pages/Reviews";
import Learn from "@/pages/Learn";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";

function Router() {
  const [location] = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/search" component={Search} />
      <Route path="/clubs" component={BookClubs} />
      <Route path="/reviews" component={Reviews} />
      <Route path="/learn" component={Learn} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <div className="min-h-screen bg-background font-sans text-foreground pb-16 md:pb-0 relative overflow-x-hidden selection:bg-primary/20">
          <Router />
          <BottomNav />
          <Toaster />
        </div>
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;
