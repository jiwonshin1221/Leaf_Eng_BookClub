import { Link, useLocation } from "wouter";
import { Home, Search, Users, BookOpen, Coffee } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { label: "Home", icon: Home, path: "/" },
    { label: "Search", icon: Search, path: "/search" },
    { label: "Clubs", icon: Users, path: "/clubs" },
    { label: "Reviews", icon: BookOpen, path: "/reviews" },
    { label: "Learn", icon: Coffee, path: "/learn" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-t border-border/50 pb-safe pt-2 px-4 shadow-lg shadow-leaf-900/5">
      <nav className="flex justify-around items-center max-w-md mx-auto h-16">
        {navItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link 
              key={item.path} 
              href={item.path}
              className="flex flex-col items-center justify-center w-14 h-full gap-1 group transition-all duration-300"
            >
                <div
                  className={cn(
                    "p-1.5 rounded-2xl transition-all duration-300",
                    isActive
                      ? "bg-primary/10 text-primary scale-110"
                      : "text-muted-foreground group-hover:text-primary/70"
                  )}
                >
                  <item.icon
                    size={24}
                    strokeWidth={isActive ? 2.5 : 2}
                    className="transition-all"
                  />
                </div>
                <span
                  className={cn(
                    "text-[10px] font-medium transition-all duration-300",
                    isActive ? "text-primary translate-y-0" : "text-muted-foreground/80 translate-y-0.5"
                  )}
                >
                  {item.label}
                </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
