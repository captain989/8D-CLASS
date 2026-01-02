
import { Member } from './types';

export const DAYDREAM_MEMBERS: Member[] = [
  {
    id: '0',
    name: 'Mrs. Emily Parker',
    role: 'Walikelas (Homeroom Teacher)',
    photoUrl: 'https://picsum.photos/seed/teacher/400/400',
    bio: 'With 15 years of experience in education, Mrs. Parker guides 8daydream with wisdom and patience. She is a lover of literature and classical music.',
    whatsapp: '1212121212'
  },
  {
    id: '1',
    name: 'Alex Johnson',
    role: 'Class President',
    photoUrl: 'https://picsum.photos/seed/alex/400/400',
    bio: 'A natural leader who believes in the power of empathy. Alex balances rigorous academics with a love for hiking and community service, always striving to ensure every voice in 8daydream is heard.',
    whatsapp: '1234567890'
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'Vice President',
    photoUrl: 'https://picsum.photos/seed/sarah/400/400',
    bio: 'Sarah is the creative engine of our class. When she isn\'t planning our next big event, she\'s likely sketching in the park or mentoring younger students in digital art and graphic design.',
    whatsapp: '0987654321'
  },
  {
    id: '3',
    name: 'Marcus Miller',
    role: 'Secretary',
    photoUrl: 'https://picsum.photos/seed/marcus/400/400',
    bio: 'The organizational backbone of 8daydream. Marcus has a rare talent for turning chaos into order. He\'s an avid chess player and a fan of historical documentaries who never misses a deadline.',
    whatsapp: '1122334455'
  },
  {
    id: '4',
    name: 'Elena Rodriguez',
    role: 'Treasurer',
    photoUrl: 'https://picsum.photos/seed/elena/400/400',
    bio: 'Precision and integrity define Elena. Beyond her stellar mathematical skills, she is a classically trained pianist who finds harmony in both numbers and musical scales.',
    whatsapp: '5544332211'
  },
  {
    id: '5',
    name: 'David Kim',
    role: 'Media Coordinator',
    photoUrl: 'https://picsum.photos/seed/david/400/400',
    bio: 'David sees the world through a viewfinder. He is responsible for documenting our class journey, bringing a cinematic touch to our shared memories and a quirky sense of humor to every meeting.',
    whatsapp: '6677889900'
  },
  {
    id: '6',
    name: 'Maya Patel',
    role: 'Sports Captain',
    photoUrl: 'https://picsum.photos/seed/maya/400/400',
    bio: 'Maya is the definition of high energy. Whether she\'s leading the basketball team to victory or organizing a class morning run, her competitive spirit is always matched by her sportsmanship.',
    whatsapp: '9988776655'
  },
  {
    id: '7',
    name: 'Jordan Smith',
    role: 'Student Representative',
    photoUrl: 'https://picsum.photos/seed/jordan/400/400',
    bio: 'The bridge between the students and the faculty. Jordan is a passionate debater and social justice advocate who loves indie rock and spending weekends volunteering at the local animal shelter.',
    whatsapp: '3344556677'
  },
  {
    id: '8',
    name: 'Sophie Wong',
    role: 'Academic Lead',
    photoUrl: 'https://picsum.photos/seed/sophie/400/400',
    bio: 'Sophie turns learning into an adventure. She hosts weekly study circles and is always ready to explain complex theories. Outside of class, she\'s a sci-fi enthusiast and an aspiring astrophysicist.',
    whatsapp: '2233445566'
  }
];

export const STRUCTURE_HIEARCHY = {
  walikelas: [DAYDREAM_MEMBERS[0]],
  ketuakelas: [DAYDREAM_MEMBERS[1], DAYDREAM_MEMBERS[2]],
  administration: [DAYDREAM_MEMBERS[3], DAYDREAM_MEMBERS[4]],
  committees: [
    { title: 'Arts & Media', lead: DAYDREAM_MEMBERS[5] },
    { title: 'Sports & Wellness', lead: DAYDREAM_MEMBERS[6] },
    { title: 'Student Affairs', lead: DAYDREAM_MEMBERS[7] },
    { title: 'Academic Success', lead: DAYDREAM_MEMBERS[8] }
  ]
};
