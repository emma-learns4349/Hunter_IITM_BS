require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Club = require('./models/Club');
const Event = require('./models/Event');

const clubs = [
  {
    id: 'coding-club',
    name: 'Coding Club',
    tagline: 'Code. Build. Innovate.',
    category: 'Technical',
    baseMemberCount: 642,
    facultyMentor: 'Prof. Arvind Sharma',
    description: 'The Coding Club at IITM BS is a space for coders, builders and innovators to come together, build open-source software, and prepare for hackathons.',
    banner: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80',
    iconType: 'code',
  },
  {
    id: 'astronomy-club',
    name: 'Astronomy Club',
    tagline: 'Reach for the Stars',
    category: 'Technical',
    baseMemberCount: 613,
    facultyMentor: 'Dr. Meera Krishnan',
    description: 'Explore deep-sky objects, astrophotography, and astrophysics discussions with fellow stargazers across IITM BS.',
    banner: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1000&q=80',
    iconType: 'telescope',
  },
  {
    id: 'robotics-club',
    name: 'Robotics Club',
    tagline: 'Build. Automate. Innovate.',
    category: 'Technical',
    baseMemberCount: 611,
    facultyMentor: 'Prof. R. Venkatesh',
    description: 'Hands-on embedded systems, autonomous bots, and hardware prototyping for national robotics challenges.',
    banner: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80',
    iconType: 'bot',
  },
  {
    id: 'drama-society',
    name: 'Drama Society',
    tagline: 'Act. Express. Inspire.',
    category: 'Cultural',
    baseMemberCount: 530,
    facultyMentor: 'Prof. Kavita Nair',
    description: 'Stage plays, street theatre, scriptwriting, and improvisational acting workshops.',
    banner: 'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1000&q=80',
    iconType: 'drama',
  },
  {
    id: 'music-club',
    name: 'Music Club',
    tagline: 'Strum. Create. Connect.',
    category: 'Cultural',
    baseMemberCount: 498,
    facultyMentor: 'Dr. S. Subramanian',
    description: 'Jam sessions, classical and contemporary vocal ensembles, and live campus performances.',
    banner: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1000&q=80',
    iconType: 'music',
  },
  {
    id: 'sports-club',
    name: 'Sports Club',
    tagline: 'Play. Compete. Excel.',
    category: 'Sports',
    baseMemberCount: 707,
    facultyMentor: 'Coach Vikram Rathore',
    description: 'Organizing inter-house tournaments, fitness challenges, and Paradox athletic events.',
    banner: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80',
    iconType: 'sports',
  },
];

const events = [
  {
    id: 'astronomy-workshop',
    title: 'Astronomy Workshop',
    category: 'Technical',
    eligibility: 'Open to All',
    date: 'Apr 26, 2025 • 5:00 PM',
    venue: 'Lecture Hall C',
    seats: 200,
    club: 'Astronomy Club',
    deadline: 'Apr 25, 2025',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
    description: 'Explore the wonders of the universe with our astronomy workshop, featuring expert talks and sky observation.',
  },
  {
    id: 'spring-fest-2025',
    title: 'Spring Fest 2025',
    category: 'Cultural',
    eligibility: 'All BS Students',
    date: 'Apr 28, 2025 • 6:00 PM',
    venue: 'Open Grounds',
    seats: 500,
    club: 'Music Club',
    deadline: 'Apr 27, 2025',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=900&q=80',
    description: 'An evening of live bands, acoustic performances, and cultural showcases celebrating the IITM BS community.',
  },
  {
    id: 'robotics-workshop',
    title: 'Robotics Workshop',
    category: 'Technical',
    eligibility: 'Foundation & Diploma',
    date: 'May 1, 2025 • 4:00 PM',
    venue: 'Lab 1',
    seats: 120,
    club: 'Robotics Club',
    deadline: 'Apr 30, 2025',
    image: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&w=900&q=80',
    description: 'Build and program your first microcontroller-based line-following robot from scratch.',
  },
  {
    id: 'house-sports',
    title: 'House Sports Meet',
    category: 'Sports',
    eligibility: 'House Members',
    date: 'May 3, 2025 • 8:00 AM',
    venue: 'Sports Complex',
    seats: 300,
    club: 'Sports Club',
    deadline: 'May 1, 2025',
    image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=80',
    description: 'Inter-house athletics, badminton, and relay races for the annual championship trophy.',
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Club.deleteMany();
    await Event.deleteMany();

    const hashedPassword = await bcrypt.hash('password123', 10);

    await User.create([
      {
        name: 'Ananya Sharma',
        rollNo: '24BS0101',
        email: '24bs0101@ds.study.iitm.ac.in',
        password: hashedPassword,
        role: 'Student',
        house: 'Sundarbans',
      },
      {
        name: 'HUNTER Admin',
        rollNo: 'ADMIN001',
        email: 'admin@ds.study.iitm.ac.in',
        password: hashedPassword,
        role: 'Admin',
        house: 'Nallamala',
      },
    ]);

    await Club.insertMany(clubs);
    await Event.insertMany(events);

    console.log('Database seeded successfully!');
    console.log('Test Student -> Email: 24bs0101@ds.study.iitm.ac.in | Password: password123');
    console.log('Test Admin   -> Email: admin@ds.study.iitm.ac.in | Password: password123');
    process.exit();
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seedDatabase();