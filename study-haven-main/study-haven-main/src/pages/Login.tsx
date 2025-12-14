import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpen, Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import ThemeToggle from '@/components/ThemeToggle';
import loginBg from '@/assets/login-bg.jpg';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Demo login - replace with Firebase auth
    setTimeout(() => {
      if (email && password) {
        localStorage.setItem('noteshub-user', JSON.stringify({ email }));
        toast({
          title: "Welcome back! 🎉",
          description: "Successfully logged in to NotesHub",
        });
        navigate('/home');
      } else {
        toast({
          title: "Error",
          description: "Please enter your credentials",
          variant: "destructive",
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Image */}
      <div 
        className="hidden lg:flex lg:w-1/2 xl:w-3/5 relative overflow-hidden"
        style={{
          backgroundImage: `url(${loginBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-transparent" />
        
        {/* Floating elements */}
        <div className="absolute top-20 left-20 w-20 h-20 bg-accent/30 rounded-2xl animate-float" />
        <div className="absolute bottom-40 right-40 w-16 h-16 bg-primary-foreground/20 rounded-full animate-float-delayed" />
        <div className="absolute top-1/2 left-1/3 w-12 h-12 bg-accent/20 rounded-xl animate-pulse-slow" />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center p-12 xl:p-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-3xl text-primary-foreground">
              NotesHub
            </span>
          </div>
          
          <h1 className="font-display text-4xl xl:text-5xl font-bold text-primary-foreground mb-6 leading-tight">
            Your Gateway to<br />
            <span className="text-accent">Academic Excellence</span>
          </h1>
          
          <p className="text-lg text-primary-foreground/80 max-w-md">
            Access comprehensive study materials, lecture notes, and resources curated specifically for Computer Science students.
          </p>

          <div className="mt-12 flex items-center gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">500+</div>
              <div className="text-sm text-primary-foreground/70">Study Notes</div>
            </div>
            <div className="w-px h-12 bg-primary-foreground/30" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">12</div>
              <div className="text-sm text-primary-foreground/70">Subjects</div>
            </div>
            <div className="w-px h-12 bg-primary-foreground/30" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">10K+</div>
              <div className="text-sm text-primary-foreground/70">Students</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex flex-col bg-background">
        {/* Header */}
        <div className="flex items-center justify-between p-6">
          <Link to="/" className="lg:hidden flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl gradient-text">NotesHub</span>
          </Link>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </div>

        {/* Form */}
        <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
          <div className="w-full max-w-md animate-slide-up">
            <div className="text-center mb-8">
              <h2 className="font-display text-3xl font-bold text-foreground mb-2">
                Welcome Back!
              </h2>
              <p className="text-muted-foreground">
                Sign in to access your study materials
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="student@university.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12 text-base"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground font-medium">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-12 text-base"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="text-sm text-muted-foreground">Remember me</span>
                </label>
                <a href="#" className="text-sm text-primary hover:underline">Forgot password?</a>
              </div>

              <Button
                type="submit"
                variant="gradient"
                size="xl"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="animate-pulse">Signing in...</span>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground">
                New student?{' '}
                <Link to="/register" className="text-primary font-semibold hover:underline">
                  Create an account
                </Link>
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <Link to="/admin/login" className="block text-center text-sm text-muted-foreground hover:text-primary transition-colors">
                Admin Login →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
