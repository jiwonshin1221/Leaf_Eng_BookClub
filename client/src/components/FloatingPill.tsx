import { useState } from "react";
import { Calendar, Users, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import sessionsData from "@/data/club_sessions.json";
import clubsData from "@/data/clubs.json";
import booksData from "@/data/books.json";
import { formatDistanceToNow } from "date-fns";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export function FloatingPill() {
  const [isOpen, setIsOpen] = useState(false);
  const { joinClub, isClubJoined } = useApp();

  // Find the next upcoming session
  const now = new Date();
  const sortedSessions = sessionsData
    .map((s) => ({
      ...s,
      dateObj: new Date(s.date),
    }))
    .filter((s) => s.dateObj > now)
    .sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime());

  const nextSession = sortedSessions[0];

  if (!nextSession) return null;

  const club = clubsData.find((c) => c.club_id === nextSession.club_id);
  const book = booksData.find((b) => b.book_id === club?.book_id);

  if (!club || !book) return null;

  const timeToSession = formatDistanceToNow(nextSession.dateObj, { addSuffix: true });
  const isJoined = isClubJoined(club.club_id);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button className="fixed bottom-24 right-4 z-40 bg-primary text-primary-foreground pl-4 pr-5 py-3 rounded-full shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 animate-in slide-in-from-bottom-10 fade-in duration-700 delay-500 border border-white/20">
          <div className="bg-white/20 p-1.5 rounded-full">
            <Calendar size={16} className="text-white" />
          </div>
          <div className="flex flex-col items-start text-xs">
            <span className="font-serif font-medium text-white/90">Next Club Meeting</span>
            <span className="font-bold text-white">{timeToSession.replace("in ", "")} left</span>
          </div>
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md border-0 rounded-3xl bg-[#FDFCF8] p-0 overflow-hidden gap-0">
        <div className="h-32 bg-primary/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#FDFCF8]" />
          <img 
            src={book.cover} 
            alt={book.title} 
            className="absolute top-4 right-8 w-24 h-36 object-cover rounded-md shadow-lg rotate-6" 
          />
        </div>
        
        <div className="px-6 pb-8 pt-2">
          <Badge variant="outline" className="mb-4 bg-white/50 backdrop-blur border-matcha-200 text-primary-700">
            {club.level}
          </Badge>
          
          <DialogHeader className="mb-4">
            <DialogTitle className="font-serif text-2xl text-foreground">
              {club.name}
            </DialogTitle>
            <p className="text-muted-foreground text-sm mt-1">
              Discussing <span className="font-semibold text-foreground">{book.title}</span>
            </p>
          </DialogHeader>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 border border-secondary">
              <div className="bg-white p-2 rounded-lg text-primary">
                <Calendar size={20} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">When</p>
                <p className="text-sm font-medium">{new Date(nextSession.date).toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 border border-secondary">
              <div className="bg-white p-2 rounded-lg text-primary">
                <Users size={20} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Members</p>
                <p className="text-sm font-medium">{club.members} / {club.capacity} joined</p>
              </div>
            </div>
          </div>

          <Button 
            className={cn(
              "w-full h-12 rounded-xl text-md font-medium transition-all",
              isJoined ? "bg-secondary text-secondary-foreground hover:bg-secondary/80" : "bg-primary text-primary-foreground hover:bg-primary/90"
            )}
            onClick={() => {
              joinClub(club.club_id);
              if (!isJoined) setIsOpen(false);
            }}
            disabled={isJoined}
          >
            {isJoined ? "Already Joined" : "Join Session"}
            {!isJoined && <ArrowRight className="ml-2 w-4 h-4" />}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
