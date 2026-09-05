export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle: string;
  isPrimary?: boolean;
}

export const socialLinks: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    href: "mailto:rizkiarya0611@gmail.com",
    handle: "rizkiarya0611@gmail.com",
    isPrimary: true,
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/RIZKI-KUDENG",
    handle: "github.com/RIZKI-KUDENG",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/m-rizki-arya-nanda-8867b2228/",
    handle: "M. Rizki Arya Nanda",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/kudeeng/",
    handle: "@kudeeng",
  },
];
