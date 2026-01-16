import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { Sprout, TreeDeciduous, Flower } from "lucide-react";
import { useApp } from "@/lib/store";

export function LeafTree() {
  const { leafStage, joinedClubs } = useApp();

  const getStageInfo = (stage: number) => {
    if (stage < 2) return { icon: Sprout, label: "Seedling", color: "text-leaf-400", next: "Sprout" };
    if (stage < 5) return { icon: Sprout, label: "Sprout", color: "text-leaf-500", next: "Sapling" };
    if (stage < 10) return { icon: TreeDeciduous, label: "Sapling", color: "text-leaf-600", next: "Tree" };
    return { icon: Flower, label: "Bloom", color: "text-pink-400", next: "Forest" };
  };

  const { icon: Icon, label, color, next } = getStageInfo(leafStage);
  
  // Calculate progress to next stage
  // 0-2 (2 steps), 2-5 (3 steps), 5-10 (5 steps)
  let progress = 0;
  if (leafStage < 2) progress = (leafStage / 2) * 100;
  else if (leafStage < 5) progress = ((leafStage - 2) / 3) * 100;
  else if (leafStage < 10) progress = ((leafStage - 5) / 5) * 100;
  else progress = 100;

  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-sm border border-leaf-100/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-leaf-50 rounded-full translate-x-10 -translate-y-10 mix-blend-multiply" />
      
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div>
          <h3 className="font-serif text-lg font-medium text-foreground">My Leaf Tree</h3>
          <p className="text-xs text-muted-foreground">Keep growing by joining clubs.</p>
        </div>
        <div className={cn("p-3 rounded-2xl bg-leaf-50", color)}>
          <Icon size={28} strokeWidth={1.5} />
        </div>
      </div>

      <div className="space-y-2 relative z-10">
        <div className="flex justify-between text-xs font-medium">
          <span className={color}>{label}</span>
          <span className="text-muted-foreground">Next: {next}</span>
        </div>
        <Progress value={progress} className="h-2 bg-leaf-100 [&>div]:bg-primary" />
        <div className="flex justify-between items-center mt-2">
           <span className="text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded-md">
             {joinedClubs.length} Active Clubs
           </span>
        </div>
      </div>
    </div>
  );
}
