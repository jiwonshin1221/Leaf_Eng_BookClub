import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import booksData from "@/data/books.json";
import { cn } from "@/lib/utils";

interface TrendingBooksProps {
  onSelectBook: (book: any) => void;
  selectedBookId: string;
}

export function TrendingBooks({ onSelectBook, selectedBookId }: TrendingBooksProps) {
  return (
    <div className="w-full py-2">
      <div className="flex items-center justify-between px-1 mb-4">
        <h2 className="font-serif text-xl text-foreground">Trending Books</h2>
        <span className="text-xs font-medium text-primary cursor-pointer hover:underline">View All</span>
      </div>
      
      <Carousel
        opts={{
          align: "start",
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4 pb-4">
          {booksData.map((book) => (
            <CarouselItem key={book.book_id} className="pl-4 basis-[85%] sm:basis-[60%]">
              <div 
                onClick={() => onSelectBook(book)}
                className={cn(
                  "group relative flex flex-col gap-3 rounded-3xl p-4 transition-all duration-300 cursor-pointer border",
                  selectedBookId === book.book_id 
                    ? "bg-white border-primary/50 shadow-lg shadow-leaf-900/5 ring-1 ring-primary/20" 
                    : "bg-white/60 border-transparent hover:bg-white hover:border-leaf-200 hover:shadow-md"
                )}
              >
                <div className="flex gap-4">
                  <div className="relative w-24 h-36 shrink-0 rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-500">
                    <img 
                      src={book.cover} 
                      alt={book.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="flex flex-col justify-between py-1 flex-1">
                    <div>
                      <div className="flex flex-wrap gap-1 mb-2">
                        <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-5 font-normal bg-leaf-50 text-leaf-700 border-leaf-200">
                          {book.level}
                        </Badge>
                        <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-5 font-normal bg-sand-100 text-sand-700 border-sand-200">
                          {book.genre}
                        </Badge>
                      </div>
                      <h3 className="font-serif font-semibold text-lg leading-tight mb-1 line-clamp-2">
                        {book.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                    </div>
                    
                    <div className="mt-2">
                      <p className="text-xs text-muted-foreground/80 italic line-clamp-2">
                        "{book.best_review}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
