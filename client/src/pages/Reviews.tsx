import { useState } from "react";
import { ReviewList } from "@/components/ReviewList";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Star, PenLine } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export default function Reviews() {
  const [activeTab, setActiveTab] = useState("Latest");
  const { toast } = useToast();
  const [isWriting, setIsWriting] = useState(false);

  const handleSubmitReview = () => {
    setIsWriting(false);
    toast({
      title: "Review submitted!",
      description: "Your review has been posted successfully.",
    });
  };

  return (
    <div className="pb-24 px-4 sm:px-6 pt-8 space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-end mb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">Reviews</h1>
          <p className="text-muted-foreground mt-1">See what others are thinking.</p>
        </div>
        
        <Dialog open={isWriting} onOpenChange={setIsWriting}>
          <DialogTrigger asChild>
            <Button size="icon" className="rounded-full h-10 w-10 shadow-lg bg-primary hover:bg-primary/90">
              <PenLine size={18} />
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md bg-[#FDFCF8] rounded-3xl">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl">Write a Review</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="flex justify-center gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={28} className="text-gray-300 hover:text-amber-400 cursor-pointer transition-colors" />
                ))}
              </div>
              <Textarea placeholder="Share your thoughts..." className="min-h-[150px] bg-white border-border/50 rounded-xl resize-none p-4" />
            </div>
            <DialogFooter>
              <Button className="w-full rounded-xl h-12" onClick={handleSubmitReview}>Post Review</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      <div className="flex gap-4 border-b border-border/40 pb-0 overflow-x-auto no-scrollbar">
        {["Latest", "Top Rated", "Friends"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              pb-3 px-2 text-sm font-medium transition-all relative
              ${activeTab === tab ? "text-primary" : "text-muted-foreground hover:text-foreground"}
            `}
          >
            {tab}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />
            )}
          </button>
        ))}
      </div>

      <ReviewList />
    </div>
  );
}
