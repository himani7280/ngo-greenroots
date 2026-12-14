import data from "./data.json";

const env = data.Environment;
const s = env.sections;

export const fonts = env.fonts;
export const pageTemplates = env.templateComponents["template-1"].pages as Record<
  string,
  { components: { key: string; component: string; props?: Record<string, unknown> }[] }
>;

export const heroes = s.Hero.variants as Record<string, HeroData>;
export const chrome = s.SiteChromeContent.variants.EnvironmentSiteChrome1;

export type HeroData = { title: string; image: string; subtitle?: string; parent?: { label: string; href: string } };

export const content = {
  homeHero: s.HomeHero.variants.EnvironmentHomeHero1,
  ticker: s.Ticker.variants.EnvironmentTicker1,
  about: s.About.variants.EnvironmentAbout1,
  services: s.Services.variants.EnvironmentServices1,
  whyChooseUs: s.WhyChooseUs.variants.EnvironmentWhyChooseUs1,
  process: s.Process.variants.EnvironmentProcess1,
  missionVision: s.MissionVision.variants.EnvironmentMissionVision1,
  team: s.Team.variants.EnvironmentTeam1,
  awards: s.Awards.variants.EnvironmentAwards1,
  partners: s.Partners.variants.EnvironmentPartners1,
  testimonials: s.Testimonials.variants.EnvironmentTestimonials1,
  blog: s.Blog.variants.EnvironmentBlog1,
  faq: s.Faq.variants.EnvironmentFaq1,
  projects: s.Projects.variants.EnvironmentProjects1,
  campaigns: s.Campaigns.variants.EnvironmentCampaigns1,
  events: s.Events.variants.EnvironmentEvents1,
  donate: s.Donate.variants.EnvironmentDonate1,
  volunteer: s.Volunteer.variants.EnvironmentVolunteer1,
  gallery: s.Gallery.variants.EnvironmentGallery1,
  impact: s.Impact.variants.EnvironmentImpact1,
  privacyPolicy: s.PrivacyPolicy.variants.EnvironmentPrivacyPolicy1,
  terms: s.Terms.variants.EnvironmentTerms1,
  disclaimer: s.Disclaimer.variants.EnvironmentDisclaimer1,
  contactForm: s.ContactFormContent.variants.EnvironmentContactForm1,
  contactLocation: s.ContactLocation.variants.EnvironmentLocation1,
  visit: s.VisitContent.variants.EnvironmentVisit1,
  thankYou: s.ThankYouContent.variants.EnvironmentThankYou1,
  photoStrip: s.PhotoStrip.variants.EnvironmentPhotoStrip1,
  sitemap: s.Sitemap.variants.EnvironmentSitemap1,
};

export type Service = (typeof content.services.items)[number];
export type Project = (typeof content.projects.items)[number];
export type Post = (typeof content.blog.items)[number];
export type Member = (typeof content.team.members)[number];

export const getService = (slug: string) => content.services.items.find((i) => i.slug === slug);
export const getProject = (slug: string) => content.projects.items.find((i) => i.slug === slug);
export const getPost = (slug: string) => content.blog.items.find((i) => i.slug === slug);
export const getMember = (slug: string) => content.team.members.find((i) => i.slug === slug);

export const formatINR = (n: number) =>
  n >= 10000000 ? `₹${(n / 10000000).toFixed(2)} Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)} L` : `₹${n.toLocaleString("en-IN")}`;

export const formatDate = (iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-IN", opts);
