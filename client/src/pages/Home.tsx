import { useState } from "react";
import { TrendingBooks } from "@/components/TrendingBooks";
import { LeafTree } from "@/components/LeafTree";
import { TodaysLeaf } from "@/components/TodaysLeaf";
import { ReviewList } from "@/components/ReviewList";
import { FloatingPill } from "@/components/FloatingPill";
import { MapPin } from "lucide-react";
import booksData from "@/data/books.json";

export default function Home() {
  const [selectedBook, setSelectedBook] = useState(booksData[0]);

  return (
    <div className="pb-24 space-y-8 animate-in fade-in duration-500">
      {/* Top App Bar */}
      <header className="px-6 pt-8 pb-2 flex justify-between items-end sticky top-0 z-30 bg-background/80 backdrop-blur-md">
        <div>
          <h1 className="font-serif text-3xl font-bold text-primary tracking-tight">Leaf</h1>
          <p className="text-xs text-muted-foreground font-medium tracking-wide">Read slowly. Speak freely.</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-white/50 px-3 py-1.5 rounded-full border border-border/50">
          <MapPin size={12} className="text-primary" />
          <span>Seoul</span>
        </div>
      </header>

      <main className="space-y-8 px-4 sm:px-6">
        {/* Section 1: Trending Books */}
        <section>
          <TrendingBooks 
            onSelectBook={setSelectedBook} 
            selectedBookId={selectedBook.book_id} 
          />
        </section>

        {/* Section 2: Leaf Tree - MUST be directly under trending books */}
        <section>
          <LeafTree />
        </section>

        {/* Section 3: Today's Leaf */}
        <section>
          <TodaysLeaf bookId={selectedBook.book_id} />
        </section>

        {/* Section 4: Trending Reviews */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl text-foreground">Trending Reviews</h2>
            <span className="text-xs font-medium text-primary cursor-pointer hover:underline">View All</span>
          </div>
          <ReviewList limit={3} />
        </section>
      </main>

      <FloatingPill />
    </div>
  );
}
