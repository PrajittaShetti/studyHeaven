export interface Subject {
  id: string;
  name: string;
  code: string;
  icon: string;
  color: string;
  notesCount: number;
  semester: number;
}

export const subjects: Subject[] = [
  { id: '1', name: 'Data Structures', code: 'CS201', icon: '🔗', color: 'from-cyan-500 to-blue-500', notesCount: 24, semester: 3 },
  { id: '2', name: 'Algorithms', code: 'CS301', icon: '⚡', color: 'from-purple-500 to-pink-500', notesCount: 18, semester: 4 },
  { id: '3', name: 'Database Management', code: 'CS302', icon: '🗄️', color: 'from-green-500 to-emerald-500', notesCount: 32, semester: 4 },
  { id: '4', name: 'Operating Systems', code: 'CS303', icon: '💻', color: 'from-orange-500 to-red-500', notesCount: 21, semester: 5 },
  { id: '5', name: 'Computer Networks', code: 'CS401', icon: '🌐', color: 'from-blue-500 to-indigo-500', notesCount: 28, semester: 5 },
  { id: '6', name: 'Web Development', code: 'CS402', icon: '🌍', color: 'from-teal-500 to-cyan-500', notesCount: 45, semester: 4 },
  { id: '7', name: 'Machine Learning', code: 'CS501', icon: '🤖', color: 'from-violet-500 to-purple-500', notesCount: 19, semester: 6 },
  { id: '8', name: 'Artificial Intelligence', code: 'CS502', icon: '🧠', color: 'from-pink-500 to-rose-500', notesCount: 16, semester: 6 },
  { id: '9', name: 'Software Engineering', code: 'CS304', icon: '🛠️', color: 'from-amber-500 to-orange-500', notesCount: 22, semester: 5 },
  { id: '10', name: 'Cybersecurity', code: 'CS601', icon: '🔒', color: 'from-red-500 to-pink-500', notesCount: 14, semester: 7 },
  { id: '11', name: 'Cloud Computing', code: 'CS602', icon: '☁️', color: 'from-sky-500 to-blue-500', notesCount: 12, semester: 7 },
  { id: '12', name: 'Mobile App Development', code: 'CS403', icon: '📱', color: 'from-lime-500 to-green-500', notesCount: 26, semester: 6 },
];

export interface Note {
  id: string;
  title: string;
  description: string;
  subjectId: string;
  subjectName: string;
  uploadedBy: string;
  uploadDate: string;
  downloads: number;
  rating: number;
  fileSize: string;
  pages: number;
  tags: string[];
  isTrending: boolean;
}

export const notes: Note[] = [
  {
    id: '1',
    title: 'Complete DSA Notes - Arrays & Linked Lists',
    description: 'Comprehensive notes covering arrays, linked lists, stacks, and queues with solved examples and practice problems.',
    subjectId: '1',
    subjectName: 'Data Structures',
    uploadedBy: 'Rahul Sharma',
    uploadDate: '2024-01-15',
    downloads: 1250,
    rating: 4.8,
    fileSize: '2.5 MB',
    pages: 45,
    tags: ['Arrays', 'Linked Lists', 'Stacks', 'Queues'],
    isTrending: true,
  },
  {
    id: '2',
    title: 'SQL Masterclass - Complete Guide',
    description: 'From basics to advanced SQL queries, joins, subqueries, and database optimization techniques.',
    subjectId: '3',
    subjectName: 'Database Management',
    uploadedBy: 'Priya Patel',
    uploadDate: '2024-01-20',
    downloads: 980,
    rating: 4.9,
    fileSize: '3.2 MB',
    pages: 62,
    tags: ['SQL', 'Joins', 'Normalization'],
    isTrending: true,
  },
  {
    id: '3',
    title: 'React.js Complete Tutorial Notes',
    description: 'Learn React from scratch - components, hooks, state management, and building real projects.',
    subjectId: '6',
    subjectName: 'Web Development',
    uploadedBy: 'Amit Kumar',
    uploadDate: '2024-01-25',
    downloads: 2100,
    rating: 4.7,
    fileSize: '4.1 MB',
    pages: 78,
    tags: ['React', 'Hooks', 'Components'],
    isTrending: true,
  },
  {
    id: '4',
    title: 'Operating Systems - Process Management',
    description: 'Detailed notes on process scheduling, deadlocks, memory management, and file systems.',
    subjectId: '4',
    subjectName: 'Operating Systems',
    uploadedBy: 'Sneha Gupta',
    uploadDate: '2024-02-01',
    downloads: 756,
    rating: 4.6,
    fileSize: '2.8 MB',
    pages: 55,
    tags: ['Process', 'Scheduling', 'Deadlocks'],
    isTrending: false,
  },
  {
    id: '5',
    title: 'Machine Learning Algorithms Explained',
    description: 'Complete guide to ML algorithms - regression, classification, clustering with Python examples.',
    subjectId: '7',
    subjectName: 'Machine Learning',
    uploadedBy: 'Vikram Singh',
    uploadDate: '2024-02-05',
    downloads: 1890,
    rating: 4.9,
    fileSize: '5.5 MB',
    pages: 95,
    tags: ['ML', 'Python', 'Algorithms'],
    isTrending: true,
  },
  {
    id: '6',
    title: 'Computer Networks - TCP/IP Protocol',
    description: 'In-depth coverage of networking protocols, OSI model, and network security fundamentals.',
    subjectId: '5',
    subjectName: 'Computer Networks',
    uploadedBy: 'Ananya Reddy',
    uploadDate: '2024-02-10',
    downloads: 645,
    rating: 4.5,
    fileSize: '2.1 MB',
    pages: 42,
    tags: ['TCP/IP', 'OSI', 'Protocols'],
    isTrending: false,
  },
];
