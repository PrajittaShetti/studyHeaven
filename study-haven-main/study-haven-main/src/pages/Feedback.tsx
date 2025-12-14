import React, { useState } from 'react';
import { Send, Star, MessageSquare } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';

const feedbackData = [
  {
    id: 1,
    name: 'Rahul Sharma',
    message: 'This platform has been a lifesaver for my exam prep! The notes are well-organized and easy to understand.',
    rating: 5,
    date: '2024-01-15',
  },
  {
    id: 2,
    name: 'Priya Patel',
    message: 'Love the variety of subjects covered. The DSA notes helped me crack my interview!',
    rating: 5,
    date: '2024-01-12',
  },
  {
    id: 3,
    name: 'Amit Kumar',
    message: 'Great initiative! Would love to see more notes on advanced topics like distributed systems.',
    rating: 4,
    date: '2024-01-10',
  },
];

const Feedback: React.FC = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message || rating === 0) {
      toast({
        title: "Error",
        description: "Please fill all fields and give a rating",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Thank you! 🎉",
      description: "Your feedback has been submitted successfully.",
    });
    setName('');
    setMessage('');
    setRating(0);
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      <Navbar />
      
      <main className="pt-24 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <MessageSquare className="w-4 h-4" />
              Student Feedback
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Share Your Experience
            </h1>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Your feedback helps us improve and serve you better!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Feedback Form */}
            <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
              <h2 className="font-display text-xl font-semibold text-foreground mb-6">
                Submit Feedback
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Rating</Label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(0)}
                        className="p-1 transition-transform hover:scale-110"
                      >
                        <Star
                          className={`w-8 h-8 transition-colors ${
                            star <= (hoveredRating || rating)
                              ? 'text-accent fill-accent'
                              : 'text-muted-foreground'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Your Feedback</Label>
                  <Textarea
                    id="message"
                    placeholder="Share your experience with NotesHub..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                  />
                </div>

                <Button type="submit" variant="gradient" className="w-full">
                  <Send className="w-4 h-4" />
                  Submit Feedback
                </Button>
              </form>
            </div>

            {/* Recent Feedback */}
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-6">
                What Students Say
              </h2>
              
              <div className="space-y-4">
                {feedbackData.map((feedback) => (
                  <div 
                    key={feedback.id} 
                    className="bg-card rounded-xl p-5 shadow-card border border-border"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-white font-bold">
                          {feedback.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground">{feedback.name}</h4>
                          <p className="text-xs text-muted-foreground">
                            {new Date(feedback.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex">
                        {[...Array(feedback.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                        ))}
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm">{feedback.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Feedback;
