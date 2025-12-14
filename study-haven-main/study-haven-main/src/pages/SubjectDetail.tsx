import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, FileText, BookOpen } from 'lucide-react';
import Navbar from '@/components/Navbar';
import NoteCard from '@/components/NoteCard';
import { subjects, notes } from '@/data/subjects';
import { Button } from '@/components/ui/button';

const SubjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  const subject = useMemo(() => 
    subjects.find(s => s.id === id),
    [id]
  );

  const subjectNotes = useMemo(() =>
    notes.filter(n => n.subjectId === id),
    [id]
  );

  if (!subject) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Subject not found</h2>
          <Link to="/subjects">
            <Button>Back to Subjects</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <Navbar />
      
      <main className="pt-24 px-4">
        <div className="container mx-auto">
          {/* Breadcrumb */}
          <Link to="/subjects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Subjects
          </Link>

          {/* Subject Header */}
          <div className={`relative rounded-3xl p-8 md:p-12 mb-10 overflow-hidden bg-gradient-to-br ${subject.color}`}>
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl">
                {subject.icon}
              </div>
              
              <div className="flex-1">
                <span className="text-white/70 text-sm font-medium">{subject.code} • Semester {subject.semester}</span>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-white mt-1">
                  {subject.name}
                </h1>
                <div className="flex items-center gap-4 mt-4 text-white/80">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    <span>{subject.notesCount} Notes Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    <span>Computer Science</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notes List */}
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">
              Available Notes
            </h2>

            {subjectNotes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {subjectNotes.map((note, index) => (
                  <NoteCard key={note.id} note={note} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-card rounded-2xl border border-border">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  No notes yet
                </h3>
                <p className="text-muted-foreground">
                  Notes for this subject will be available soon!
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SubjectDetail;
