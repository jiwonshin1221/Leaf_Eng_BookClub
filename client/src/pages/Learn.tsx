import { useState } from "react";
import { Coffee, Bookmark, ChevronRight, Check, X } from "lucide-react";
import learnData from "@/data/learn.json";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useApp } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function Learn() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  
  const { saveWord, isWordSaved } = useApp();
  const { toast } = useToast();

  const currentItem = learnData[currentIndex];
  const isSaved = isWordSaved(currentItem.id);

  const handleNext = () => {
    setShowQuiz(false);
    setSelectedOption(null);
    setIsCorrect(null);
    setCurrentIndex((prev) => (prev + 1) % learnData.length);
  };

  const handleOptionSelect = (index: number) => {
    if (selectedOption !== null) return; // Prevent changing answer
    setSelectedOption(index);
    const correct = index === currentItem.correct_option_index;
    setIsCorrect(correct);
    
    if (correct) {
      toast({
        title: "Correct! 🎉",
        description: "Great job keeping up.",
        duration: 1500,
        className: "bg-leaf-50 border-leaf-200 text-leaf-900"
      });
    } else {
      toast({
        title: "Not quite...",
        description: "Try to remember this for next time.",
        variant: "destructive",
        duration: 1500,
      });
    }
  };

  const handleSave = () => {
    saveWord(currentItem.id);
    toast({
      title: "Word Saved",
      description: "Added to your collection.",
    });
  };

  return (
    <div className="h-[calc(100vh-64px)] pb-16 flex flex-col px-6 pt-8 animate-in fade-in duration-500">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground flex items-center gap-3">
            English Break <Coffee className="text-primary" />
          </h1>
          <p className="text-muted-foreground mt-1">One phrase at a time.</p>
        </div>
        <div className="text-sm font-medium text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
          {currentIndex + 1} / {learnData.length}
        </div>
      </header>

      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
        {!showQuiz ? (
          <Card className="border-none shadow-xl shadow-leaf-900/5 bg-white rounded-3xl p-8 relative overflow-hidden group min-h-[400px] flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-40 h-40 bg-matcha-100 rounded-full translate-x-12 -translate-y-12 opacity-50" />
            
            <div className="relative z-10">
              <div className="mb-8">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
                  Phrasal Verb
                </span>
                <h2 className="font-serif text-4xl font-bold text-foreground mb-4 leading-tight">
                  {currentItem.verb}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {currentItem.meaning}
                </p>
              </div>

              <div className="bg-secondary/30 p-6 rounded-2xl border border-secondary mb-8">
                <p className="font-serif text-xl italic text-foreground/80">
                  "{currentItem.example}"
                </p>
              </div>
            </div>

            <div className="flex gap-3 relative z-10">
              <Button 
                variant="outline" 
                className={cn(
                  "flex-1 h-12 rounded-xl border-2 hover:bg-transparent", 
                  isSaved ? "border-primary text-primary" : "border-border"
                )}
                onClick={handleSave}
                disabled={isSaved}
              >
                <Bookmark className={cn("mr-2 h-4 w-4", isSaved && "fill-current")} />
                {isSaved ? "Saved" : "Save"}
              </Button>
              <Button 
                className="flex-1 h-12 rounded-xl bg-primary hover:bg-primary/90 text-white"
                onClick={() => setShowQuiz(true)}
              >
                Quiz Me
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="border-none shadow-xl shadow-leaf-900/5 bg-white rounded-3xl p-8 relative overflow-hidden min-h-[400px] flex flex-col">
             <div className="mb-8">
                <span className="inline-block px-3 py-1 rounded-full bg-sand-200 text-sand-700 text-xs font-bold uppercase tracking-wider mb-4">
                  Quick Quiz
                </span>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-6 leading-tight">
                  {currentItem.quiz_question}
                </h3>
                
                <div className="space-y-3">
                  {currentItem.quiz_options.map((option, idx) => {
                    let stateStyles = "bg-white border-border hover:border-primary/50";
                    if (selectedOption !== null) {
                      if (idx === currentItem.correct_option_index) {
                         stateStyles = "bg-green-50 border-green-500 text-green-700";
                      } else if (idx === selectedOption) {
                         stateStyles = "bg-red-50 border-red-200 text-red-700 opacity-60";
                      } else {
                         stateStyles = "opacity-40";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleOptionSelect(idx)}
                        disabled={selectedOption !== null}
                        className={cn(
                          "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group",
                          stateStyles
                        )}
                      >
                        <span className="font-medium text-base">{option}</span>
                        {selectedOption !== null && idx === currentItem.correct_option_index && (
                          <Check className="text-green-600" size={20} />
                        )}
                        {selectedOption !== null && idx === selectedOption && idx !== currentItem.correct_option_index && (
                          <X className="text-red-500" size={20} />
                        )}
                      </button>
                    );
                  })}
                </div>
             </div>

             <div className="mt-auto">
               <Button 
                 className="w-full h-12 rounded-xl"
                 onClick={handleNext}
                 variant={selectedOption !== null ? "default" : "secondary"}
               >
                 {selectedOption !== null ? "Next Word" : "Skip"}
                 <ChevronRight className="ml-2 h-4 w-4" />
               </Button>
             </div>
          </Card>
        )}
      </div>
    </div>
  );
}
