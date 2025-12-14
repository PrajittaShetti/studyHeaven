import React, { useState, useMemo } from 'react';
import { TrendingUp, Sparkles, BookOpen } from 'lucide-react';
import Navbar from '@/components/Navbar';
import SearchBar from '@/components/SearchBar';
import SubjectCard from '@/components/SubjectCard';
import NoteCard from '@/components/NoteCard';
import { subjects, notes } from '@/data/subjects';
import heroBg from '@/assets/hero-bg.jpg';

const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const trendingNotes = useMemo(() => 
    notes.filter(note => note.isTrending).slice(0, 4),
    []
  );

  const filteredSubjects = useMemo(() => {
    if (!searchQuery) return subjects.slice(0, 6);
    return subjects.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.code.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const filteredNotes = useMemo(() => {
    if (!searchQuery) return trendingNotes;
    return notes.filter(n =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.subjectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery, trendingNotes]);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <Navbar />
      
      {/* Hero Section */}
      <section 
        className="relative pt-24 pb-16 px-4 overflow-hidden"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
        
        {/* Floating elements */}
        <div className="absolute top-32 left-10 w-16 h-16 bg-primary/20 rounded-2xl animate-float hidden lg:block" />
        <div className="absolute top-40 right-20 w-12 h-12 bg-accent/20 rounded-full animate-float-delayed hidden lg:block" />
        
        <div className="relative container mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-slide-up">
            <Sparkles className="w-4 h-4" />
            CS Department Notes Hub
          </div>
          
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
            Your One-Stop Destination for
            <span className="block gradient-text">Quality Study Notes</span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '200ms' }}>
            Access comprehensive notes, study materials, and resources curated by top students for Computer Science courses.
          </p>
          
          <div className="animate-slide-up" style={{ animationDelay: '300ms' }}>
            <SearchBar onSearch={setSearchQuery} />
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-12 animate-slide-up" style={{ animationDelay: '400ms' }}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground">Study Notes</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-foreground">10K+</div>
                <div className="text-sm text-muted-foreground">Downloads</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Browse by Subject
              </h2>
              <p className="text-muted-foreground mt-1">
                Explore notes from your CS courses
              </p>
            </div>
            <a href="/subjects" className="text-primary font-medium hover:underline">
              View all →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSubjects.map((subject, index) => (
              <SubjectCard key={subject.id} subject={subject} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Notes */}
      <section className="py-12 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Trending Now
              </h2>
              <p className="text-muted-foreground">
                Most downloaded notes this week
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredNotes.map((note, index) => (
              <NoteCard key={note.id} note={note} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
