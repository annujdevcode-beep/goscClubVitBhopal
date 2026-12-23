import { CLUB_RAW_KNOWLEDGE } from '../../src/data/clubInfo';
import type { ChatMessage, ChatResponse } from '../types';

const SYSTEM_PROMPT = `You are the GSoC Innovators Club assistant for VIT Bhopal University.
Answer questions using ONLY the provided club knowledge base below.
Do not invent facts, statistics, events, teams, links, people, or achievements.
If the requested information is not available in the knowledge base, say that the information is not currently available.
Be concise, helpful, and professional.

CLUB KNOWLEDGE BASE:
${CLUB_RAW_KNOWLEDGE}`;

export class ChatService {
  private apiKey: string | undefined;

  constructor() {
    this.apiKey = process.env.CHATBOT_API_KEY;
  }

  private hasValidApiKey(): boolean {
    const key = process.env.CHATBOT_API_KEY || this.apiKey;
    return Boolean(key && key.trim() && key !== 'your_api_key_here' && !key.startsWith('your_'));
  }

  private detectJoinIntent(query: string): boolean {
    const q = query.toLowerCase();
    return (
      q.includes('join') ||
      q.includes('apply') ||
      q.includes('member') ||
      q.includes('team') ||
      q.includes('participate') ||
      q.includes('contribute') ||
      q.includes('recruitment') ||
      q.includes('selection')
    );
  }

  /**
   * High-precision local grounded knowledge retrieval engine.
   * Answers questions strictly based on the club knowledge base.
   * If the question asks for information not in the knowledge base, refuses cleanly without hallucinating.
   */
  public getLocalGroundedResponse(userQuery: string): ChatResponse {
    const q = userQuery.trim().toLowerCase();

    // Check for Join / Application / How to join / What teams
    if (
      q.includes('how can i join') ||
      q.includes('how to join') ||
      q.includes('can i join') ||
      q.includes('how do i join') ||
      q.includes('want to join') ||
      q.includes('joining') ||
      q.includes('apply')
    ) {
      return {
        reply: `You can join GSoC Innovators Club by submitting an application through our dedicated Join Club portal. We welcome VIT Bhopal students passionate about technology, open source, and collaborative engineering.\n\nYou can join any of our 9 specialized teams:\n• Tech\n• Research\n• Social Media\n• Photography\n• Event Management\n• PR and Outreach\n• Design\n• Content\n• Finance\n\nClick the button below to start your application!`,
        cta: { label: 'Join the Club →', url: '/join-club' },
        matchedTopic: 'join_flow'
      };
    }

    // Check for Teams available
    if (
      q.includes('what team') ||
      q.includes('which team') ||
      q.includes('teams can i join') ||
      q.includes('teams are available') ||
      q.includes('available teams') ||
      q.includes('list of teams') ||
      (q.includes('team') && (q.includes('what') || q.includes('which') || q.includes('list') || q.includes('options')))
    ) {
      return {
        reply: `GSoC Innovators Club offers 9 specialized teams you can join:\n\n1. Tech (Core engineering, open-source projects)\n2. Research (Technical explorations & innovation)\n3. Social Media (Community voice & brand management)\n4. Photography (Event documentation & media production)\n5. Event Management (Organizing hackathons & technical meetups)\n6. PR and Outreach (Sponsorships, partnerships & speaker relations)\n7. Design (UI/UX, visual design & brand identity)\n8. Content (Technical writing, blogs & documentation)\n9. Finance (Budgeting & logistics coordination)\n\nApplications are submitted via our online portal.`,
        cta: { label: 'Join the Club →', url: '/join-club' },
        matchedTopic: 'teams'
      };
    }

    // Check for Summer of Codefest 2.0 / Hackathon / Codefest
    if (
      q.includes('codefest') ||
      q.includes('summer of codefest') ||
      q.includes('hackathon') ||
      q.includes('offline finale') ||
      q.includes('700') ||
      q.includes('participants') ||
      q.includes('36-hour') ||
      q.includes('36 hour')
    ) {
      if (q.includes('participant') || q.includes('how many') || q.includes('number') || q.includes('attend')) {
        return {
          reply: `Approximately 700 participants attended the offline finale of Summer of Codefest 2.0 at VIT Bhopal University for an intensive 36-hour overnight hackathon!`,
          matchedTopic: 'codefest_participants'
        };
      }

      return {
        reply: `Summer of Codefest 2.0 is one of the club's major flagship initiatives. It was a national-level innovation challenge featuring an online ideathon followed by a hybrid hackathon finale at VIT Bhopal University.\n\nKey highlights:\n• Participants explored problem statements across: AI Agents, Campus Innovation, Hardware and Robotics, Open Innovation, and Machine Learning.\n• The event provided opportunities for mentorship, collaboration, and hands-on product development.\n• The offline finale brought approximately 700 participants together for a 36-hour overnight hackathon.\n• It marked a pivotal milestone in encouraging students to build innovative solutions under time constraints in a collaborative software development setting.`,
        matchedTopic: 'codefest'
      };
    }

    // Check for Events organized
    if (
      q.includes('event') ||
      q.includes('events') ||
      q.includes('organize') ||
      q.includes('activities') ||
      q.includes('what does the club organize')
    ) {
      return {
        reply: `GSoC Innovators Club organizes major technical initiatives and events, notably:\n\n• Summer of Codefest 2.0: A premier national-level challenge featuring an online ideathon and a 36-hour overnight hackathon finale at VIT Bhopal with ~700 participants across tracks like AI Agents, Machine Learning, Hardware & Robotics, Campus Innovation, and Open Innovation.\n• Technical Sessions & Community Learning: Initiatives focused on open-source awareness, coding, project development, and interactive peer exchanges.`,
        matchedTopic: 'events'
      };
    }

    // Check for Technical Sessions
    if (
      q.includes('technical session') ||
      q.includes('technical sessions') ||
      q.includes('sessions') ||
      q.includes('workshop') ||
      q.includes('community learning')
    ) {
      return {
        reply: `The club organizes technical sessions and community initiatives that encourage knowledge sharing and leadership.\n\nActivities include:\n• Open-source awareness\n• Coding\n• Project development\n• Interactions with technology enthusiasts\n\nThese initiatives help students learn from peers, explore new areas of technology, and build confidence in their technical abilities.`,
        matchedTopic: 'technical_sessions'
      };
    }

    // Check for Journey / Origin / History
    if (
      q.includes('journey') ||
      q.includes('history') ||
      q.includes('background') ||
      q.includes('how did it start') ||
      q.includes('story')
    ) {
      return {
        reply: `The club's journey is built around the core belief that technology is best learned through practice.\n\nFounded at VIT Bhopal University, GSoC Innovators Club brings together students passionate about technology, coding, and building real-world solutions. Through technical events, collaborative open-source projects, and hands-on initiatives, the club connects classroom knowledge with real-world applications, helping students turn ideas into impactful solutions.`,
        matchedTopic: 'journey'
      };
    }

    // Check for Club Overview / What is GSoC Innovators Club / What does the club focus on / Mission
    if (
      q.includes('what is gsoc innovators club') ||
      q.includes('what is the club') ||
      q.includes('tell me about the club') ||
      q.includes('about the club') ||
      q.includes('who are you') ||
      q.includes('what do you do') ||
      q.includes('club focus') ||
      q.includes('focus on') ||
      q.includes('mission') ||
      q.includes('vision') ||
      q.includes('overview')
    ) {
      return {
        reply: `GSoC Innovators Club is a student-led technical community at VIT Bhopal University dedicated to fostering innovation, open-source development, and practical learning.\n\nThe club focuses on:\n• Bringing together students passionate about coding and building solutions to real-world problems\n• Practical, hands-on learning through technical events and collaborative projects\n• Open-source awareness and preparing students for global opportunities like Google Summer of Code\n• Empowering members with technical and leadership capabilities.`,
        matchedTopic: 'about_club'
      };
    }

    // Check for Impact
    if (
      q.includes('impact') ||
      q.includes('outcome') ||
      q.includes('benefit') ||
      q.includes('why join') ||
      q.includes('advantages')
    ) {
      return {
        reply: `GSoC Innovators Club makes technical learning accessible and engaging across all experience levels:\n\n• Industry Readiness: Through open-source exposure, hackathons, and technical initiatives, members build stronger engineering portfolios.\n• Leadership & Growth: Members take on leadership and organizational responsibilities across technical development, event management, and outreach.\n• Core Skills: Cultivates teamwork, communication, project coordination, and technical leadership.\n• Community Vision: Prepares the next generation of developers and tech leaders at VIT Bhopal University to dream bigger and create technology that makes a difference.`,
        matchedTopic: 'impact'
      };
    }

    // Check for VIT Bhopal specifics
    if (q.includes('vit bhopal') || q.includes('university') || q.includes('college')) {
      return {
        reply: `GSoC Innovators Club is an official student-led technical community established at VIT Bhopal University, dedicated to fostering open-source innovation, practical coding, and developer leadership on campus.`,
        matchedTopic: 'vit_bhopal'
      };
    }

    // UNKNOWN QUESTION — Refuse cleanly without hallucination
    return {
      reply: `I do not have that information in my knowledge base. As the GSoC Innovators Club assistant for VIT Bhopal University, I can only provide verified information regarding our club's journey, events (like Summer of Codefest 2.0), technical sessions, impact, and how to join our teams.`,
      matchedTopic: 'unknown'
    };
  }

  /**
   * Answer a chat query using external AI model if API key is present,
   * otherwise fallback safely to local grounded knowledge base engine.
   */
  public async answerQuestion(userQuery: string, _history: ChatMessage[] = []): Promise<ChatResponse> {
    const trimmed = userQuery?.trim();
    if (!trimmed) {
      return {
        reply: 'Please ask a question about GSoC Innovators Club, our events, or joining our teams.'
      };
    }

    const apiKey = process.env.CHATBOT_API_KEY || this.apiKey;
    const isJoinIntent = this.detectJoinIntent(trimmed);

    // If an external API key is provided and is not a placeholder, attempt external call
    if (this.hasValidApiKey() && apiKey) {
      try {
        // Call Google Gemini API
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
        
        const contents = [
          {
            role: 'user',
            parts: [{ text: `${SYSTEM_PROMPT}\n\nUser Question: ${trimmed}` }]
          }
        ];

        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents,
            generationConfig: {
              temperature: 0.2,
              maxOutputTokens: 600
            }
          })
        });

        if (response.ok) {
          const data = (await response.json()) as {
            candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
          };
          const aiReply = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (aiReply) {
            const result: ChatResponse = { reply: aiReply.trim() };
            if (isJoinIntent) {
              result.cta = { label: 'Join the Club →', url: '/join-club' };
            }
            return result;
          }
        } else {
          console.warn('[ChatService] External AI API returned non-200, falling back to local engine:', response.status);
        }
      } catch (apiErr) {
        console.warn('[ChatService] External AI API call failed, falling back to local engine:', apiErr);
      }
    }

    // Grounded local response fallback
    return this.getLocalGroundedResponse(trimmed);
  }
}

export const chatService = new ChatService();
