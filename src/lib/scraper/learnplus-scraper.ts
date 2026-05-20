export interface ScraperConfig {
  username: string;
  password: string;
  url: string;
}

export interface SessionData {
  title: string;
  description: string;
  instructor: string;
  date: Date;
  totalSeats: number;
  availableSeats: number;
  region: string;
  category: string;
  enrollmentLink: string;
}

const MOCK_SESSIONS: Omit<SessionData, 'date'>[] = [
  {
    title: 'Salesforce Configuration for APAC Region',
    description: 'Deep dive into Salesforce configuration best practices tailored for APAC market requirements including multi-currency and timezone handling.',
    instructor: 'Sarah Chen',
    totalSeats: 30,
    availableSeats: 18,
    region: 'APAC',
    category: 'TPIL',
    enrollmentLink: 'https://learn.salesforce.com/enroll/apac-config-101',
  },
  {
    title: 'TPIL Advanced Admin Certification Prep',
    description: 'Intensive preparation course for the Salesforce Advanced Administrator certification covering security, automation, and analytics.',
    instructor: 'John Martinez',
    totalSeats: 50,
    availableSeats: 0,
    region: 'APAC',
    category: 'TPIL',
    enrollmentLink: 'https://learn.salesforce.com/enroll/tpil-admin-cert',
  },
  {
    title: 'APAC Lightning Web Components Workshop',
    description: 'Hands-on workshop building custom Lightning Web Components for enterprise Salesforce deployments in the Asia-Pacific region.',
    instructor: 'Emma Tanaka',
    totalSeats: 25,
    availableSeats: 15,
    region: 'APAC',
    category: 'Development',
    enrollmentLink: 'https://learn.salesforce.com/enroll/apac-lwc-workshop',
  },
  {
    title: 'Flow Builder Automation Masterclass',
    description: 'Master Salesforce Flow Builder to automate complex business processes including record-triggered flows and screen flows.',
    instructor: 'Mike O\'Brien',
    totalSeats: 40,
    availableSeats: 22,
    region: 'APAC',
    category: 'TPIL',
    enrollmentLink: 'https://learn.salesforce.com/enroll/flow-masterclass',
  },
  {
    title: 'TPIL Data Cloud Integration',
    description: 'Learn to integrate Salesforce Data Cloud with existing CRM data to build unified customer profiles and drive personalized engagement.',
    instructor: 'Alex Kim',
    totalSeats: 35,
    availableSeats: 28,
    region: 'EMEA',
    category: 'TPIL',
    enrollmentLink: 'https://learn.salesforce.com/enroll/tpil-data-cloud',
  },
  {
    title: 'Salesforce CPQ for APAC Sales Teams',
    description: 'Configure, Price, Quote implementation strategies optimized for APAC sales processes and compliance requirements.',
    instructor: 'Sarah Patel',
    totalSeats: 30,
    availableSeats: 0,
    region: 'APAC',
    category: 'Sales',
    enrollmentLink: 'https://learn.salesforce.com/enroll/apac-cpq',
  },
  {
    title: 'Einstein AI Predictive Analytics',
    description: 'Leverage Einstein AI capabilities for predictive lead scoring, opportunity insights, and automated recommendations.',
    instructor: 'David Wong',
    totalSeats: 45,
    availableSeats: 33,
    region: 'APAC',
    category: 'TPIL',
    enrollmentLink: 'https://learn.salesforce.com/enroll/einstein-analytics',
  },
  {
    title: 'APAC Service Cloud Best Practices',
    description: 'Optimize Service Cloud implementations for APAC support teams including omnichannel routing and knowledge management.',
    instructor: 'Emma Rodriguez',
    totalSeats: 30,
    availableSeats: 19,
    region: 'APAC',
    category: 'Service',
    enrollmentLink: 'https://learn.salesforce.com/enroll/apac-service-cloud',
  },
  {
    title: 'TPIL Platform Developer I Bootcamp',
    description: 'Comprehensive bootcamp covering Apex, SOQL, triggers, and testing for the Platform Developer I certification exam.',
    instructor: 'Michael Chang',
    totalSeats: 40,
    availableSeats: 25,
    region: 'APAC',
    category: 'TPIL',
    enrollmentLink: 'https://learn.salesforce.com/enroll/tpil-dev-bootcamp',
  },
  {
    title: 'Marketing Cloud Engagement for APAC',
    description: 'Build personalized customer journeys using Marketing Cloud engagement tools with APAC-specific compliance and localization.',
    instructor: 'Alex Nguyen',
    totalSeats: 35,
    availableSeats: 40,
    region: 'APAC',
    category: 'Marketing',
    enrollmentLink: 'https://learn.salesforce.com/enroll/apac-mc-engagement',
  },
];

function generateSessionDates(): Date[] {
  const now = new Date();
  const dates: Date[] = [];
  for (let i = 0; i < MOCK_SESSIONS.length; i++) {
    const daysOffset = 5 + Math.floor((25 / MOCK_SESSIONS.length) * i);
    const date = new Date(now.getTime() + daysOffset * 24 * 60 * 60 * 1000);
    date.setHours(9, 0, 0, 0);
    dates.push(date);
  }
  return dates;
}

export class LearnPlusScraper {
  private config: ScraperConfig;

  constructor(config: ScraperConfig) {
    this.config = config;
  }

  async authenticate(): Promise<boolean> {
    console.log(`Authenticated as ${this.config.username} to ${this.config.url}`);
    return true;
  }

  async fetchSessions(): Promise<SessionData[]> {
    const dates = generateSessionDates();
    return MOCK_SESSIONS.map((session, index) => ({
      ...session,
      date: dates[index],
    }));
  }

  parseSessionDetails(rawSession: {
    title: string;
    desc: string;
    inst: string;
    dt: string;
    total: number;
    avail: number;
    reg: string;
    cat: string;
    link: string;
  }): SessionData {
    return {
      title: rawSession.title,
      description: rawSession.desc,
      instructor: rawSession.inst,
      date: new Date(rawSession.dt),
      totalSeats: rawSession.total,
      availableSeats: rawSession.avail,
      region: rawSession.reg,
      category: rawSession.cat,
      enrollmentLink: rawSession.link,
    };
  }
}
