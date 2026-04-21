import { Icons } from "@/components/common/icons";

interface SocialInterface {
  name: string;
  username: string;
  icon: any;
  link: string;
}

export const SocialLinks: SocialInterface[] = [
  {
    name: "Github",
    username: "@koderkumari",
    icon: Icons.gitHub,
    link: "https://github.com/koderkumari",
  },
  {
    name: "LinkedIn",
    username: "Kajal Kumari",
    icon: Icons.linkedin,
    link: "https://www.linkedin.com/in/kks2005",
  },
  {
    name: "Twitter",
    username: "@Kajalsingh8735_",
    icon: Icons.twitter,
    link: "https://x.com/Kajalsingh8735_",
  },
  {
    name: "Gmail",
    username: "kkumari.singh2005",
    icon: Icons.gmail,
    link: "mailto:kkumari.singh2005@gmail.com",
  },
];
