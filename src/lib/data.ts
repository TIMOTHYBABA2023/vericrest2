export type Worker = {
  id: string;
  name: string;
  role: string;
  area: string;
  rating: number;
  reputation: number;
  ninVerified: boolean;
  healthCleared: boolean;
  languages: string[];
  photo: string;
  bio: string;
  reviews: { madam: string; stars: number; text: string; date: string }[];
};

export const WORKERS: Worker[] = [
  {
    id: "kaltume",
    name: "Kaltume Y.",
    role: "Specialist Chef",
    area: "Jos North",
    rating: 4.9,
    reputation: 850,
    ninVerified: true,
    healthCleared: true,
    languages: ["Hausa", "English"],
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=faces",
    bio: "Specialized in Northern Nigerian cuisine and continental dishes. 8+ years cooking for top families across Plateau State.",
    reviews: [
      { madam: "Mrs. Adeyemi (Rayfield)", stars: 5, text: "Punctual, clean kitchen, exceptional jollof. Worth every naira.", date: "Mar 2026" },
      { madam: "Mrs. Okafor (Bukuru)", stars: 5, text: "Trusted her with weekend events for 6 months. Flawless.", date: "Feb 2026" },
      { madam: "Dr. Pam (State Low Cost)", stars: 5, text: "Health-cleared and incredibly professional. Highly recommend.", date: "Jan 2026" },
      { madam: "Mrs. Bello (Tudun Wada)", stars: 5, text: "Very honest and skilled. Our Christmas event was perfect.", date: "Dec 2025" },
      { madam: "Mrs. Dung (Rayfield)", stars: 5, text: "Brought references that all checked out. A true professional.", date: "Nov 2025" },
    ],
  },
  {
    id: "istifanus",
    name: "Istifanus G.",
    role: "Specialist Driver",
    area: "Bukuru",
    rating: 4.8,
    reputation: 812,
    ninVerified: true,
    healthCleared: true,
    languages: ["Berom", "Hausa", "English"],
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces",
    bio: "Defensive driving certified. School runs, executive transport, knows every Jos backroad.",
    reviews: [
      { madam: "Mrs. Audu (Rayfield)", stars: 5, text: "School runs always on time. My kids love him.", date: "Apr 2026" },
      { madam: "Engr. Lar (Bukuru)", stars: 5, text: "Excellent night driver, very alert.", date: "Mar 2026" },
      { madam: "Mrs. Dachung (Jos North)", stars: 5, text: "Never late, never an excuse.", date: "Feb 2026" },
    ],
  },
  {
    id: "amina",
    name: "Amina S.",
    role: "Verified Nanny",
    area: "Rayfield",
    rating: 4.7,
    reputation: 780,
    ninVerified: true,
    healthCleared: true,
    languages: ["Hausa", "Angas"],
    photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=faces",
    bio: "Certified childcare. CPR trained. 5 years with families in Rayfield and State Low Cost.",
    reviews: [
      { madam: "Mrs. Goyit (Rayfield)", stars: 5, text: "Loving and patient with the twins.", date: "Apr 2026" },
      { madam: "Mrs. Dakup (Jos South)", stars: 5, text: "Trustworthy beyond words.", date: "Mar 2026" },
    ],
  },
  {
    id: "joseph",
    name: "Joseph T.",
    role: "Estate Gardener",
    area: "Tudun Wada",
    rating: 4.6,
    reputation: 740,
    ninVerified: true,
    healthCleared: false,
    languages: ["Berom", "English"],
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces",
    bio: "Landscape design and weekly estate maintenance.",
    reviews: [{ madam: "Mr. Bature (Rayfield Estate)", stars: 5, text: "Transformed our compound.", date: "Mar 2026" }],
  },
];
