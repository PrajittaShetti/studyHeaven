import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Download, Star, FileText, Clock, User, Tag, Share2, Heart } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { notes, subjects } from '@/data/subjects';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';

const NoteDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  const note = useMemo(() => notes.find(n => n.id === id), [id]);
  const subject = useMemo(() => 
    note ? subjects.find(s => s.id === note.subjectId) : null,
    [note]
  );

  const handleDownload = () => {
    toast({
      title: "Download Started! 📥",
      description: "Your notes will be downloaded shortly.",
    });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link Copied! 🔗",
      description: "Share this link with your friends.",
    });
  };

  if (!note || !subject) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Note not found</h2>
          <Link to="/home">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <Navbar />
      
      <main className="pt-24 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Breadcrumb */}
          <Link to={`/subjects/${subject.id}`} className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to {subject.name}
          </Link>

          {/* Note Card */}
          <div className="bg-card rounded-3xl shadow-card border border-border overflow-hidden">
            {/* Header */}
            <div className={`p-8 bg-gradient-to-br ${subject.color}`}>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl">
                  {subject.icon}
                </div>
                <div className="flex-1">
                  <Badge variant="secondary" className="mb-2 bg-white/20 text-white border-0">
                    {subject.name}
                  </Badge>
                  <h1 className="font-display text-2xl md:text-3xl font-bold text-white">
                    {note.title}
                  </h1>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              {/* Stats Row */}
              <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-border">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-accent fill-accent" />
                  <span className="font-semibold text-foreground">{note.rating}</span>
                  <span className="text-muted-foreground">rating</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Download className="w-5 h-5" />
                  <span>{note.downloads.toLocaleString()} downloads</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <FileText className="w-5 h-5" />
                  <span>{note.pages} pages</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span>{note.fileSize}</span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="font-display text-lg font-semibold text-foreground mb-3">
                  About these notes
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {note.description}
                </p>
              </div>

              {/* Tags */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium text-foreground">Topics covered</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {note.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Upload Info */}
              <div className="mb-8 p-4 bg-secondary/50 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold">
                    {note.uploadedBy.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium text-foreground">{note.uploadedBy}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>Uploaded on {new Date(note.uploadDate).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4">
                <Button variant="gradient" size="lg" onClick={handleDownload} className="flex-1 sm:flex-none">
                  <Download className="w-5 h-5" />
                  Download PDF
                </Button>
                <Button variant="outline" size="lg" onClick={handleShare}>
                  <Share2 className="w-5 h-5" />
                  Share
                </Button>
                <Button variant="outline" size="lg">
                  <Heart className="w-5 h-5" />
                  Save
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NoteDetail;
