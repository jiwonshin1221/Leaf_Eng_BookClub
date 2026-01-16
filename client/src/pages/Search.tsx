import { useState } from "react";
import { Search as SearchIcon, Filter, Book } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import booksData from "@/data/books.json";

export default function Search() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredBooks = booksData.filter(book => {
    const matchesQuery = book.title.toLowerCase().includes(query.toLowerCase()) || 
                         book.author.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = activeFilter === "All" || book.genre === activeFilter || book.level.includes(activeFilter);
    return matchesQuery && matchesFilter;
  });

  const filters = ["All", "Fiction", "Self-help", "Easy", "Medium"];

  return (
    <div className="pb-24 px-4 sm:px-6 pt-8 space-y-6 animate-in fade-in duration-500">
      <header>
        <h1 className="font-serif text-3xl font-bold text-foreground mb-6">Discover</h1>
        
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input 
            placeholder="Search titles, authors..." 
            className="pl-10 h-12 rounded-xl bg-white border-none shadow-sm text-base"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-2">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`
                px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors
                ${activeFilter === filter 
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                  : "bg-white text-muted-foreground border border-transparent hover:bg-white/80"}
              `}
            >
              {filter}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {filteredBooks.map((book) => (
          <Dialog key={book.book_id}>
            <DialogTrigger asChild>
              <div className="bg-white p-4 rounded-2xl flex gap-4 shadow-sm border border-border/50 hover:shadow-md transition-all cursor-pointer">
                <img src={book.cover} alt={book.title} className="w-20 h-28 object-cover rounded-md shadow-sm" />
                <div className="flex-1 py-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-serif font-bold text-lg leading-tight mb-1">{book.title}</h3>
                    <Badge variant="outline" className="text-[10px] h-5 px-1.5">{book.level}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                  <p className="text-xs text-muted-foreground/80 line-clamp-2 italic">"{book.best_review}"</p>
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-[#FDFCF8] border-0 rounded-3xl">
              <div className="flex flex-col items-center text-center p-4">
                <img src={book.cover} alt={book.title} className="w-32 h-48 object-cover rounded-lg shadow-lg mb-6 rotate-1" />
                <h2 className="font-serif text-2xl font-bold mb-1">{book.title}</h2>
                <p className="text-muted-foreground mb-4">{book.author}</p>
                
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                  <Badge variant="secondary">{book.genre}</Badge>
                  <Badge variant="secondary">{book.level}</Badge>
                  <Badge variant="secondary">{book.year}</Badge>
                </div>
                
                <p className="text-sm text-foreground/80 leading-relaxed mb-8 max-w-sm">
                  Perfect for <span className="font-semibold">{book.audience}</span>. 
                  {book.best_review}
                </p>
                
                <Button className="w-full rounded-xl h-12" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    View on Amazon
                  </a>
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        ))}
        
        {filteredBooks.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Book className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p>No books found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
