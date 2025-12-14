import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Star, FileText, TrendingUp, Clock } from 'lucide-react';
import { Note } from '@/data/subjects';
import { Badge } from '@/components/ui/badge';

interface NoteCardProps {
  note: Note;
  index?: number;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, index = 0 }) => {
  return (
    <Link 
      to={`/notes/${note.id}`}
      className="group block animate-slide-up"
      style={{ animationDelay: `${index * 75}ms` }}
    >
      <div className="relative bg-card rounded-2xl p-5 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1 border border-border/50 h-full">
        {/* Trending Badge */}
        {note.isTrending && (
          <div className="absolute -top-2 -right-2 z-10">
            <div className="gradient-accent text-primary-foreground text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-soft">
              <TrendingUp className="w-3 h-3" />
              Trending
            </div>
          </div>
        )}

        {/* Subject Tag */}
        <Badge variant="secondary" className="mb-3">
          {note.subjectName}
        </Badge>

        {/* Title */}
        <h3 className="font-display font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {note.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {note.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {note.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-border/50">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-accent fill-accent" />
              <span>{note.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Download className="w-4 h-4" />
              <span>{note.downloads}</span>
            </div>
            <div className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              <span>{note.pages}p</span>
            </div>
          </div>
        </div>

        {/* Upload Info */}
        <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>by {note.uploadedBy}</span>
        </div>
      </div>
    </Link>
  );
};

export default NoteCard;
