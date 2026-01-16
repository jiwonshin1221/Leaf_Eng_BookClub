import { Users, Calendar, ArrowRight } from "lucide-react";
import clubsData from "@/data/clubs.json";
import booksData from "@/data/books.json";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useApp } from "@/lib/store";
import { formatDistanceToNow } from "date-fns";

export default function BookClubs() {
  const { joinClub, isClubJoined } = useApp();

  return (
    <div className="pb-24 px-4 sm:px-6 pt-8 space-y-6 animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-foreground">Book Clubs</h1>
        <p className="text-muted-foreground mt-1">Join a community of readers.</p>
      </header>

      <div className="space-y-4">
        {clubsData.map((club) => {
          const book = booksData.find(b => b.book_id === club.book_id);
          const isJoined = isClubJoined(club.club_id);
          
          if (!book) return null;

          return (
            <Card key={club.club_id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all bg-white rounded-3xl">
              <div className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <Badge variant="secondary" className="mb-2 bg-leaf-50 text-leaf-700 hover:bg-leaf-100">{club.level}</Badge>
                    <h3 className="font-serif text-xl font-bold">{club.name}</h3>
                  </div>
                  <div className="w-12 h-16 rounded overflow-hidden shadow-sm">
                    <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-secondary/30 rounded-xl p-3">
                    <div className="flex items-center gap-2 text-primary mb-1">
                      <Calendar size={14} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Next</span>
                    </div>
                    <p className="text-sm font-medium">
                      {formatDistanceToNow(new Date(club.next_session_date), { addSuffix: true })}
                    </p>
                  </div>
                  <div className="bg-secondary/30 rounded-xl p-3">
                    <div className="flex items-center gap-2 text-primary mb-1">
                      <Users size={14} />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Members</span>
                    </div>
                    <p className="text-sm font-medium">
                      {club.members} / {club.capacity}
                    </p>
                  </div>
                </div>

                <Button 
                  className={`w-full h-11 rounded-xl font-medium ${isJoined ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' : ''}`}
                  onClick={() => joinClub(club.club_id)}
                  disabled={isJoined}
                >
                  {isJoined ? "Joined" : "Join Club"}
                  {!isJoined && <ArrowRight className="ml-2 w-4 h-4" />}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
