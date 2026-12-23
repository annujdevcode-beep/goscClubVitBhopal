import clubData from './clubInfo.json';

export interface ClubKnowledgeBase {
  club: {
    name: string;
    institution: string;
    tagline: string;
    description: string;
  };
  journey: {
    title: string;
    overview: string;
    community: string;
    mission: string;
    philosophy: string;
    coreFocus: string;
  };
  events: {
    title: string;
    majorInitiatives: Array<{
      name: string;
      description: string;
      tracks: string[];
      opportunities: string[];
      offlineFinale: {
        participants: number;
        duration: string;
        location: string;
        significance: string;
      };
    }>;
  };
  technicalSessions: {
    title: string;
    description: string;
    activities: string[];
    benefits: string[];
  };
  impact: {
    title: string;
    accessibility: string;
    industryPreparation: string;
    leadershipOpportunities: string;
    skillsDeveloped: string[];
    vision: string;
  };
  teams: string[];
  howToJoin: {
    description: string;
    route: string;
  };
}

export const ALLOWED_TEAMS = [
  'Tech',
  'Research',
  'Social Media',
  'Photography',
  'Event Management',
  'PR and Outreach',
  'Design',
  'Content',
  'Finance'
] as const;

export type AllowedTeam = typeof ALLOWED_TEAMS[number];

export const CLUB_RAW_KNOWLEDGE = `GSoC Innovators Club
VIT Bhopal University

OUR JOURNEY
GSoC Innovators Club is a student-led technical community at VIT Bhopal University dedicated to fostering innovation, open-source development, and practical learning.
The club brings together students who are passionate about technology, coding, and building solutions to real-world problems.
Through technical events, collaborative projects, and learning opportunities, it strives to create an environment where ideas turn into impactful solutions.
The club's journey is built around the belief that technology is best learned through practice.
It encourages students to explore emerging technologies, strengthen their programming skills, and participate in initiatives that connect classroom knowledge with real-world applications.

OUR EVENTS
Summer of Codefest 2.0
Summer of Codefest 2.0 is one of the club's major initiatives.
The national-level innovation challenge featured an online ideathon followed by a hybrid hackathon finale at VIT Bhopal University.
Participants explored problem statements across:
- AI Agents
- Campus Innovation
- Hardware and Robotics
- Open Innovation
- Machine Learning
The event provided opportunities for mentorship, collaboration, and hands-on product development.
The offline finale brought approximately 700 participants together for a 36-hour overnight hackathon.
It marked an important milestone in the club's event-organizing journey, encouraging students to work under time constraints, develop innovative solutions, and experience the collaborative nature of software development.

TECHNICAL SESSIONS AND COMMUNITY LEARNING
The club also organizes technical sessions and community initiatives that encourage knowledge sharing and leadership.
Its activities include:
- Open-source awareness
- Coding
- Project development
- Interactions with technology enthusiasts
These initiatives help students learn from peers, explore new areas of technology, and build confidence in their technical abilities.

OUR IMPACT
GSoC Innovators Club aims to make technical learning accessible and engaging for students at different levels of experience.
Its events encourage participants to collaborate, solve problems, and develop practical skills.
Through open-source exposure, hackathons, and technical initiatives, the club supports students in building stronger portfolios and preparing for opportunities in the technology industry.
The club also provides students with opportunities to take on leadership and organizational responsibilities.
From technical development to event management and outreach, members can contribute to the community while developing:
- Teamwork
- Communication
- Project coordination
- Leadership skills
GSoC Innovators Club continues to build a community of learners, developers, and innovators at VIT Bhopal.
Its vision is to encourage students to dream bigger, learn continuously, and create technology that makes a difference.
By bringing together technical knowledge, collaboration, and innovation, the club aims to prepare the next generation of developers and technology leaders.

TEAMS AVAILABLE TO JOIN
Students can join any of our 9 teams:
1. Tech
2. Research
3. Social Media
4. Photography
5. Event Management
6. PR and Outreach
7. Design
8. Content
9. Finance

HOW TO JOIN
To join, students can visit the dedicated Join Club page (/join-club or /join) and submit an application with their full name, official VIT Bhopal email, phone number, and chosen team.`;

export const clubKnowledgeBase = clubData;
export default clubKnowledgeBase;
