import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, ChevronRight } from 'lucide-react';
import { Subject } from '@/data/subjects';

interface SubjectCardProps {
  subject: Subject;
  index?: number;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ subject, index = 0 }) => {
  return (
    <Link 
      to={`/subjects/${subject.id}`}
      className="group block"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="relative bg-card rounded-2xl p-6 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1 border border-border/50 overflow-hidden">
        {/* Gradient overlay on hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${subject.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
        
        {/* Icon */}
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${subject.color} flex items-center justify-center text-2xl mb-4 shadow-soft group-hover:scale-110 transition-transform duration-300`}>
          {subject.icon}
        </div>

        {/* Content */}
        <div className="relative">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-muted-foreground">{subject.code}</span>
            <span className="text-xs bg-secondary px-2 py-0.5 rounded-full">Sem {subject.semester}</span>
          </div>
          
          <h3 className="font-display font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
            {subject.name}
          </h3>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-muted-foreground">
              <FileText className="w-4 h-4" />
              <span className="text-sm">{subject.notesCount} Notes</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default SubjectCard;
