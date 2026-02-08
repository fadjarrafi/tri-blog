export type ProfileData = {
  name: string;
  username: string;
  avatar: string;
  bio: string;
  location: string;
  availableForHire: boolean;
  socials: {
    github: string;
    linkedin: string;
    email: string;
  };
};

export type TechItem = {
  name: string;
  color: string;
};

export type CredlyBadge = {
  name: string;
  imageUrl: string;
  badgeUrl: string;
};

export const PROFILE_DATA: ProfileData = {
  name: "Tri Susilo",
  username: "tri-susilo",
  avatar: "/assets/blog/authors/jj.jpeg",
  bio: "A DevOps Engineer passionate about automation, cloud infrastructure, and making deployments smoother. I write YAML spells, summon containers,and craft fault-tolerant infrastructures. 🧙‍♂️ DevOps is my craft—where code meets automation, and uptime is king. Let’s build some magic together! 🔥, Server Configuration.",
  location: "Indonesia, Yogyakarta",
  availableForHire: true,
  socials: {
    github: "https://github.com/diyprojectlabs",
    linkedin: "https://linkedin.com/in/diyprojectlabs",
    email: "mailto:hello@diyprojectlabs.com",
  },
};

export const CREDLY_BADGES: CredlyBadge[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    imageUrl:
      "https://images.credly.com/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png",
    badgeUrl:
      "https://www.credly.com/badges/7ab8b737-154b-44a1-8916-c9d51c5ad88b/public_url",
  },
  {
    name: "AWS re/Start Graduate",
    imageUrl:
      "https://images.credly.com/images/44e2c252-5d19-4574-9646-005f7225bf53/image.png",
    badgeUrl:
      "https://www.credly.com/badges/491bbd24-3ca6-4f45-9bc3-32c4c76cff4a/public_url",
  },
  {
    name: "AWS Educate Introduction to Generative AI",
    imageUrl:
      "https://images.credly.com/images/e50c657a-edd9-4c93-b1cf-2b6634b54abf/blob",
    badgeUrl:
      "https://www.credly.com/badges/d6d15dae-8826-43fd-9b1a-07edd9e4ace2/public_url",
  },
  {
    name: "AWS Educate Getting Started with Compute",
    imageUrl:
      "https://images.credly.com/images/7b08cc0e-064b-407d-b70e-323509c3e474/blob",
    badgeUrl:
      "https://www.credly.com/badges/2c2f23e5-62be-48cb-a030-9bcf45605855/public_url",
  },
];

export const TECH_STACK: TechItem[] = [
  { name: "AWS", color: "bg-orange-400" },
  { name: "Docker", color: "bg-blue-400" },
  { name: "Kubernetes", color: "bg-blue-600" },
  { name: "Terraform", color: "bg-purple-500" },
  { name: "Ansible", color: "bg-red-500" },
  { name: "Linux", color: "bg-yellow-500" },
  { name: "Nginx", color: "bg-green-500" },
  { name: "GitHub Actions", color: "bg-black dark:bg-white" },
  { name: "Jenkins", color: "bg-red-600" },
  { name: "Python", color: "bg-yellow-400" },
  { name: "Bash", color: "bg-green-600" },
  { name: "Prometheus", color: "bg-orange-500" },
  { name: "Grafana", color: "bg-orange-600" },
  { name: "PostgreSQL", color: "bg-blue-700" },
  { name: "Git", color: "bg-orange-500" },
  { name: "Helm", color: "bg-blue-500" },
];

export const GITHUB_USERNAME = "tri-susilo";
export const GITHUB_YEAR = 2025;
