export type NavLink = {
  label: string;
  href: string;
};

export type ImageAsset = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type NavbarData = {
  logo: ImageAsset & { label: string; href: string };
  links: NavLink[];
  actions: {
    login: string;
    signup: string;
  };
};

export type HeroData = {
  title: string;
  highlight: string;
  subtitle: string;
  cta: string;
  image: ImageAsset;
  dots: number;
  activeDot: number;
};

export type ClientsData = {
  heading: string;
  subtitle: string;
  logos: string[];
};

export type CommunityCard = {
  icon: string;
  title: string;
  description: string;
};

export type CommunityData = {
  heading: string;
  subtitle: string;
  cards: CommunityCard[];
};

export type ContentBlockData = {
  image: ImageAsset;
  heading: string;
  body: string;
  cta: string;
};

export type StatItem = {
  icon: string;
  value: string;
  label: string;
};

export type StatsData = {
  title: string;
  highlight: string;
  subtitle: string;
  items: StatItem[];
};

export type CustomersData = {
  image: ImageAsset;
  quote: string;
  author: {
    name: string;
    title: string;
  };
  logos: string[];
  link: NavLink;
};

export type BlogPost = {
  image: string;
  title: string;
  linkLabel: string;
  href: string;
};

export type BlogData = {
  heading: string;
  subtitle: string;
  posts: BlogPost[];
};

export type CtaData = {
  heading: string;
  button: string;
};

export type FooterColumn = {
  heading: string;
  links: NavLink[];
};

export type FooterData = {
  logo: ImageAsset & { label: string; href: string };
  copyright: string[];
  socials: {
    name: string;
    icon: string;
    href: string;
  }[];
  company: FooterColumn;
  support: FooterColumn;
  newsletter: {
    heading: string;
    placeholder: string;
    sendIcon: string;
  };
};

export type HomeData = {
  navbar: NavbarData;
  hero: HeroData;
  clients: ClientsData;
  community: CommunityData;
  pixelgrade: ContentBlockData;
  stats: StatsData;
  footerDesign: ContentBlockData;
  customers: CustomersData;
  blog: BlogData;
  cta: CtaData;
  footer: FooterData;
};
