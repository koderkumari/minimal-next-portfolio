import { ValidPages } from "./constants";

type PagesConfig = {
  [key in ValidPages]: {
    title: string;
    description: string;
    metadata: {
      title: string;
      description: string;
    };
    // featuredDescription: string;
  };
};

export const pagesConfig: PagesConfig = {
  home: {
    title: "Home",
    description: "Welcome to my portfolio website.",
    metadata: {
      title: "Home",
      description: "Kajal Kumari's portfolio website.",
    },
  },
  skills: {
    title: "Skills",
    description: "Key skills that define my professional identity.",
    metadata: {
      title: "Skills",
      description:
        "Kajal Kumari's key skills that define her professional identity.",
    },
  },
  projects: {
    title: "Projects",
    description: "Showcasing impactful projects and technical achievements.",
    metadata: {
      title: "Projects",
      description: "Kajal Kumari's projects in building web applications.",
    },
  },
  contact: {
    title: "Contact",
    description: "Let's connect and explore collaborations.",
    metadata: {
      title: "Contact",
      description: "Contact Kajal Kumari.",
    },
  },
  contributions: {
    title: "Contributions",
    description: "Open-source contributions and community involvement.",
    metadata: {
      title: "Contributions",
      description:
        "Kajal Kumari's open-source contributions and community involvement.",
    },
  },
  resume: {
    title: "Resume",
    description: "Kajal Kumari's resume.",
    metadata: {
      title: "Resume",
      description: "Kajal Kumari's resume.",
    },
  },
  blogs: {
    title: "Blogs",
    description:
      "Thoughts on AI, software engineering, and building in public.",
    metadata: {
      title: "Blogs",
      description:
        "Kajal Kumari's blog — thoughts on AI, software engineering, and building in public.",
    },
  },
  community: {
    title: "Community",
    description: "Connect with me and join the community.",
    metadata: {
      title: "Community",
      description:
        "Connect with Kajal Kumari on various platforms and join the community.",
    },
  },
  experience: {
    title: "Experience",
    description: "Professional journey and career timeline.",
    metadata: {
      title: "Experience",
      description:
        "Kajal Kumari's professional journey and experience timeline.",
    },
  },
};
