import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Sparkles, Loader2, Lightbulb } from "lucide-react";

interface AITaskModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddTask: (title: string, description: string) => void;
}

export function AITaskModal({
  open,
  onOpenChange,
  onAddTask,
}: AITaskModalProps) {
  const [description, setDescription] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateTasks = async () => {
    if (!description.trim()) return;

    setIsGenerating(true);

    // Simulate AI task generation
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Generate sample tasks based on description
    const sampleTasks = [
      {
        title: "Research and Planning",
        description: `Research requirements and create a detailed plan for: ${description}`,
      },
      {
        title: "Implementation Phase 1",
        description: `Begin initial implementation of core features for: ${description}`,
      },
      {
        title: "Testing and Validation",
        description: `Test and validate the implementation of: ${description}`,
      },
    ];

    // Add generated tasks
    sampleTasks.forEach((task) => {
      onAddTask(task.title, task.description);
    });

    setIsGenerating(false);
    setDescription("");
    onOpenChange(false);
  };

  const handleCancel = () => {
    setDescription("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-card text-card-foreground border border-border shadow-xl backdrop-blur-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            Generate Tasks with AI
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-secondary p-4 rounded-lg border border-border">
            <div className="flex items-start gap-3">
              <Lightbulb className="h-5 w-5 text-accent mt-0.5" />
              <div>
                <h3 className="font-medium text-secondary-foreground">
                  How it works
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Describe your project or feature, and our AI will break it
                  down into actionable tasks.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium">Project Description</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Example: Create a user authentication system..."
              className="min-h-32 bg-background border border-border focus:ring-2 focus:ring-primary/50"
              disabled={isGenerating}
            />
            <p className="text-xs text-muted-foreground">
              Be as detailed as possible for better task generation
            </p>
          </div>

          <div className="flex gap-3 justify-end">
            <Button
              variant="outline"
              onClick={handleCancel}
              disabled={isGenerating}
              className="border border-border"
            >
              Cancel
            </Button>
            <Button
              onClick={handleGenerateTasks}
              disabled={!description.trim() || isGenerating}
              className="bg-primary text-primary-foreground hover:opacity-90 transition"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Tasks
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
