import { Star, ThumbsUp, MoreHorizontal } from "lucide-react";
import reviewsData from "@/data/reviews.json";
import usersData from "@/data/users.json";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";

export function ReviewList({ limit }: { limit?: number }) {
  const reviews = limit ? reviewsData.slice(0, limit) : reviewsData;

  return (
    <div className="space-y-4">
      {reviews.map((review) => {
        const user = usersData.find((u) => u.user_id === review.user_id);
        
        return (
          <Card key={review.review_id} className="p-4 border-none shadow-sm bg-white rounded-2xl">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback>{user?.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-foreground">{user?.name}</p>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        size={12} 
                        className={i < review.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"} 
                      />
                    ))}
                  </div>
                </div>
              </div>
              <button className="text-muted-foreground hover:text-foreground">
                <MoreHorizontal size={16} />
              </button>
            </div>
            
            <p className="text-sm text-foreground/80 leading-relaxed mb-4">
              {review.content}
            </p>
            
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{review.date}</span>
              <button className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors">
                <ThumbsUp size={14} />
                {review.likes}
              </button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
