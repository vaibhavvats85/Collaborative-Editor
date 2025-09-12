import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Save, FileText, Plus } from "lucide-react";

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

interface NotesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function NotesModal({ open, onOpenChange }: NotesModalProps) {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: "1",
      title: "Project Ideas",
      content:
        "• Implement dark mode\n• Add user profiles\n• Create dashboard analytics\n• Mobile app version",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);
  const [selectedNote, setSelectedNote] = useState<Note | null>(
    notes[0] || null
  );
  const [editingContent, setEditingContent] = useState("");

  const handleSelectNote = (note: Note) => {
    setSelectedNote(note);
    setEditingContent(note.content);
  };

  const handleSaveNote = () => {
    if (!selectedNote) return;

    setNotes(
      notes.map((note) =>
        note.id === selectedNote.id
          ? { ...note, content: editingContent, updatedAt: new Date() }
          : note
      )
    );
    setSelectedNote({
      ...selectedNote,
      content: editingContent,
      updatedAt: new Date(),
    });
  };

  const handleCreateNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: "New Note",
      content: "",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setNotes([...notes, newNote]);
    setSelectedNote(newNote);
    setEditingContent("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl h-[80vh] bg-card text-card-foreground border border-border">
        {/* <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            Notes
          </DialogTitle>
        </DialogHeader>

        <div className="flex gap-6 h-full">
          <div className="w-1/3 space-y-3">
            <Button
              onClick={handleCreateNote}
              className="w-full bg-primary text-primary-foreground hover:opacity-90 transition"
            >
              <Plus className="mr-2 h-4 w-4" />
              New Note
            </Button>

            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {notes.map((note) => (
                <Card
                  key={note.id}
                  className={`p-3 cursor-pointer transition border
                ${
                  selectedNote?.id === note.id
                    ? "bg-primary/10 border-primary"
                    : "bg-card border-border hover:shadow-md"
                }`}
                  onClick={() => handleSelectNote(note)}
                >
                  <h3 className="font-medium truncate">{note.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {note.updatedAt.toLocaleDateString()}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            {selectedNote ? (
              <>
                <div className="flex items-center justify-between mb-4">
                  <input
                    value={selectedNote.title}
                    onChange={(e) => {
                      setSelectedNote({
                        ...selectedNote,
                        title: e.target.value,
                      });
                      setNotes(
                        notes.map((note) =>
                          note.id === selectedNote.id
                            ? { ...note, title: e.target.value }
                            : note
                        )
                      );
                    }}
                    className="text-xl font-semibold bg-transparent border-none outline-none focus:ring-0 w-full"
                  />
                  <Button
                    onClick={handleSaveNote}
                    size="sm"
                    className="bg-primary text-primary-foreground hover:opacity-90 transition"
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Save
                  </Button>
                </div>

                <Textarea
                  value={editingContent}
                  onChange={(e) => setEditingContent(e.target.value)}
                  placeholder="Start writing your notes..."
                  className="flex-1 resize-none bg-background border border-border focus:ring-2 focus:ring-primary/50 rounded-md p-3"
                />
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a note to start editing</p>
                </div>
              </div>
            )}
          </div>
        </div> */}
      </DialogContent>
    </Dialog>
  );
}
