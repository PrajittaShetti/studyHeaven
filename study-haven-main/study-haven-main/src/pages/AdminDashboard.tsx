import React, { useState } from 'react';
import { Upload, Plus, FileText, Trash2, Edit, Download, Search } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { subjects, notes as initialNotes } from '@/data/subjects';
import { toast } from '@/hooks/use-toast';

const AdminDashboard: React.FC = () => {
  const [notesList, setNotesList] = useState(initialNotes);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [tags, setTags] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !description || !subjectId) {
      toast({
        title: "Error",
        description: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }

    const subject = subjects.find(s => s.id === subjectId);
    const newNote = {
      id: Date.now().toString(),
      title,
      description,
      subjectId,
      subjectName: subject?.name || '',
      uploadedBy: 'Admin',
      uploadDate: new Date().toISOString().split('T')[0],
      downloads: 0,
      rating: 0,
      fileSize: file ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : '0 MB',
      pages: 0,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      isTrending: false,
    };

    setNotesList([newNote, ...notesList]);
    
    toast({
      title: "Note Added! ✅",
      description: "The note has been added successfully.",
    });

    // Reset form
    setTitle('');
    setDescription('');
    setSubjectId('');
    setTags('');
    setFile(null);
  };

  const handleDelete = (id: string) => {
    setNotesList(notesList.filter(n => n.id !== id));
    toast({
      title: "Note Deleted",
      description: "The note has been removed.",
    });
  };

  const filteredNotes = notesList.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.subjectName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-8">
      <Navbar isAdmin />
      
      <main className="pt-24 px-4">
        <div className="container mx-auto">
          {/* Header */}
          <div className="mb-10">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground">
              Manage notes, upload new content, and monitor downloads
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <div className="bg-card rounded-xl p-5 shadow-card border border-border">
              <div className="text-3xl font-bold text-foreground">{notesList.length}</div>
              <div className="text-muted-foreground text-sm">Total Notes</div>
            </div>
            <div className="bg-card rounded-xl p-5 shadow-card border border-border">
              <div className="text-3xl font-bold text-foreground">{subjects.length}</div>
              <div className="text-muted-foreground text-sm">Subjects</div>
            </div>
            <div className="bg-card rounded-xl p-5 shadow-card border border-border">
              <div className="text-3xl font-bold text-foreground">
                {notesList.reduce((acc, n) => acc + n.downloads, 0).toLocaleString()}
              </div>
              <div className="text-muted-foreground text-sm">Total Downloads</div>
            </div>
            <div className="bg-card rounded-xl p-5 shadow-card border border-border">
              <div className="text-3xl font-bold text-foreground">
                {notesList.filter(n => n.isTrending).length}
              </div>
              <div className="text-muted-foreground text-sm">Trending</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Add Note Form */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-2xl p-6 shadow-card border border-border sticky top-24">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                    <Plus className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    Add New Note
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Note Title *</Label>
                    <Input
                      id="title"
                      placeholder="Enter note title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Select value={subjectId} onValueChange={setSubjectId}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.map(subject => (
                          <SelectItem key={subject.id} value={subject.id}>
                            {subject.icon} {subject.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      placeholder="Brief description of the notes"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tags">Tags (comma separated)</Label>
                    <Input
                      id="tags"
                      placeholder="e.g., Arrays, Sorting, Algorithms"
                      value={tags}
                      onChange={(e) => setTags(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Upload PDF</Label>
                    <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                        className="hidden"
                        id="file-upload"
                      />
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                        {file ? (
                          <p className="text-sm text-foreground font-medium">{file.name}</p>
                        ) : (
                          <>
                            <p className="text-sm text-muted-foreground">Click to upload PDF</p>
                            <p className="text-xs text-muted-foreground mt-1">Max size: 10MB</p>
                          </>
                        )}
                      </label>
                    </div>
                  </div>

                  <Button type="submit" variant="gradient" className="w-full">
                    <Plus className="w-4 h-4" />
                    Add Note
                  </Button>
                </form>
              </div>
            </div>

            {/* Notes List */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  All Notes ({filteredNotes.length})
                </h2>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search notes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {filteredNotes.map((note) => (
                  <div
                    key={note.id}
                    className="bg-card rounded-xl p-5 shadow-card border border-border flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground truncate">{note.title}</h3>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span>{note.subjectName}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Download className="w-3 h-3" />
                          {note.downloads}
                        </span>
                        <span>•</span>
                        <span>{note.fileSize}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDelete(note.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}

                {filteredNotes.length === 0 && (
                  <div className="text-center py-12 bg-card rounded-xl border border-border">
                    <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                    <p className="text-muted-foreground">No notes found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
