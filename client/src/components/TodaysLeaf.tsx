import { Quote, Bookmark, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import quotesData from "@/data/quotes.json";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface TodaysLeafProps {
  bookId: string;
}

export function TodaysLeaf({ bookId }: TodaysLeafProps) {
  const { toast } = useToast();
  
  // Find a quote for this book, or fallback to the first one
  const quote = quotesData.find((q) => q.book_id === bookId) || quotesData[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(quote.text);
    toast({
      title: "Copied to clipboard",
      description: "Share this wisdom with your friends.",
      duration: 2000,
    });
  };

  return (
    <div className="w-full space-y-4">
      <h2 className="font-serif text-xl text-foreground flex items-center gap-2">
        Today's Leaf <span className="text-xl">🍃</span>
      </h2>
      
      <div className="relative bg-primary/5 rounded-3xl p-8 border border-primary/10 overflow-hidden group">
        <Quote className="absolute top-6 left-6 text-primary/10 w-12 h-12 -scale-x-100" />
        
        <div className="relative z-10 flex flex-col items-center text-center gap-6">
          <p className="font-serif text-xl md:text-2xl leading-relaxed text-foreground/90 italic">
            "{quote.text}"
          </p>
          
          <div className="flex items-center gap-2">
             {!quote.is_public_domain && (
               <span className="text-[10px] uppercase tracking-widest text-muted-foreground/60 font-semibold">
                 Inspired (Demo)
               </span>
             )}
          </div>

          <div className="flex gap-2 w-full justify-center pt-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="rounded-full h-9 px-4 text-xs font-medium border-primary/20 hover:bg-primary/10 hover:text-primary text-muted-foreground"
              onClick={handleCopy}
            >
              Copy
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full h-9 w-9 text-muted-foreground hover:text-primary hover:bg-primary/10"
            >
              <Bookmark size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
