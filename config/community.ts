import { Icons } from "@/components/common/icons";

export interface CommunityLink {
  title: string;
  description: string;
  icon: any;
  href: string;
  color: string;
  features?: string[];
  badge?: string;
}

export interface CommunityFeature {
  title: string;
  description: string;
  icon: any;
}

export interface CommunityContribution {
  title: string;
  description: string;
  icon: any;
}

export const communityLinks: CommunityLink[] = [
  {
    title: "Discord Community",
    description:
      "Join our Discord server to connect with other developers, ask questions, and collaborate on projects.",
    icon: Icons.sparkles,
    href: process.env.NEXT_PUBLIC_DISCORD_LINK || "https://discord.gg",
    color: "indigo",
    badge: "Real-time Chat",
    features: [
      "Discussion channels",
      "Project collaborations",
      "Learning resources",
      "Community events",
    ],
  },
  {
    title: "GitHub",
    description:
      "Explore my repositories, contribute to open-source projects, and check out the source code.",
    icon: Icons.gitHub,
    href: "https://github.com/koderkumari",
    color: "slate",
    badge: "Open Source",
    features: [
      "Repository insights",
      "Contribute to projects",
      "Code reviews",
      "Issue tracking",
    ],
  },
  {
    title: "LinkedIn",
    description:
      "Connect with me on LinkedIn to stay updated on my professional journey and career updates.",
    icon: Icons.linkedin,
    href: "https://www.linkedin.com/in/kks2005",
    color: "blue",
    badge: "Professional",
    features: [
      "Career updates",
      "Professional networking",
      "Industry insights",
      "Job opportunities",
    ],
  },
  {
    title: "Twitter/X",
    description:
      "Follow me on X for daily insights, tech tips, and thoughts on software engineering and AI.",
    icon: Icons.twitter,
    href: "https://x.com/Kajalsingh8735_",
    color: "sky",
    badge: "Daily Updates",
    features: [
      "Tech tips",
      "AI insights",
      "Industry news",
      "Thought leadership",
    ],
  },
  {
    title: "Email",
    description: "Drop me an email for collaborations, opportunities, or just to say hello!",
    icon: Icons.gmail,
    href: "mailto:kkumari.singh2005@gmail.com",
    color: "red",
    badge: "Direct Contact",
    features: [
      "Direct messaging",
      "Collaboration inquiries",
      "Business proposals",
      "Personal feedback",
    ],
  },
];

export const communityFeatures: CommunityFeature[] = [
  {
    title: "Knowledge Sharing",
    description:
      "Exchange ideas, best practices, and learnings with like-minded professionals in the tech community.",
    icon: Icons.lightbulb,
  },
  {
    title: "Networking Opportunities",
    description:
      "Build meaningful connections with developers, designers, and tech enthusiasts from around the world.",
    icon: Icons.users,
  },
  {
    title: "Collaboration",
    description:
      "Work together on projects, contribute to open-source, and create something amazing as a team.",
    icon: Icons.gitBranch,
  },
  {
    title: "Career Growth",
    description:
      "Access job opportunities, mentorship, and resources to advance your career in technology.",
    icon: Icons.trending,
  },
];

export const communityContributions: CommunityContribution[] = [
  {
    title: "Share Your Projects",
    description:
      "Showcase your work and get feedback from the community on your projects and ideas.",
    icon: Icons.package,
  },
  {
    title: "Write Articles",
    description:
      "Contribute blog posts, tutorials, and technical articles to help others learn and grow.",
    icon: Icons.fileText,
  },
  {
    title: "Mentor Others",
    description:
      "Share your expertise and help junior developers navigate their career journey.",
    icon: Icons.heart,
  },
  {
    title: "Attend Events",
    description:
      "Join webinars, meetups, and community events to stay updated with latest trends.",
    icon: Icons.calendar,
  },
];
