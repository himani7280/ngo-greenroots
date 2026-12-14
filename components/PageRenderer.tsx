/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ComponentType } from "react";
import PageHero from "@/components/chrome/PageHero";
import { heroes, pageTemplates, type HeroData } from "@/data/data";

import HomeHero from "./sections/HomeHero";
import Ticker from "./sections/Ticker";
import About from "./sections/About";
import Services from "./sections/Services";
import WhyChooseUs from "./sections/WhyChooseUs";
import Process from "./sections/Process";
import Projects from "./sections/Projects";
import Campaigns from "./sections/Campaigns";
import Testimonials from "./sections/Testimonials";
import Blog from "./sections/Blog";
import Partners from "./sections/Partners";
import MissionVision from "./sections/MissionVision";
import Team from "./sections/Team";
import Awards from "./sections/Awards";
import Faq from "./sections/Faq";
import Events from "./sections/Events";
import Donate from "./sections/Donate";
import Volunteer from "./sections/Volunteer";
import Gallery from "./sections/Gallery";
import Impact from "./sections/Impact";
import PhotoStrip from "./sections/PhotoStrip";
import Visit from "./sections/Visit";
import { ContactForm, Location } from "./sections/Contact";
import { PrivacyPolicy, Terms, Disclaimer } from "./sections/Legal";
import { Sitemap, ThankYou } from "./sections/Misc";
import { ServiceDetail, BlogDetail, TeamDetail, ProjectDetail } from "./sections/Details";

/** Maps the component names used in data.json → React components. */
const registry: Record<string, ComponentType<any>> = {
  EnvironmentHomeHero1: HomeHero,
  EnvironmentTicker1: Ticker,
  EnvironmentAbout1: About,
  EnvironmentServices1: Services,
  EnvironmentWhyChooseUs1: WhyChooseUs,
  EnvironmentProcess1: Process,
  EnvironmentProjects1: Projects,
  EnvironmentCampaigns1: Campaigns,
  EnvironmentTestimonials1: Testimonials,
  EnvironmentBlog1: Blog,
  EnvironmentPartners1: Partners,
  EnvironmentMissionVision1: MissionVision,
  EnvironmentTeam1: Team,
  EnvironmentAwards1: Awards,
  EnvironmentFaq1: Faq,
  EnvironmentEvents1: Events,
  EnvironmentDonate1: Donate,
  EnvironmentVolunteer1: Volunteer,
  EnvironmentGallery1: Gallery,
  EnvironmentImpact1: Impact,
  EnvironmentVisit1: Visit,
  EnvironmentPhotoStrip1: PhotoStrip,
  EnvironmentContactForm1: ContactForm,
  EnvironmentLocation1: Location,
  EnvironmentPrivacyPolicy1: PrivacyPolicy,
  EnvironmentTerms1: Terms,
  EnvironmentDisclaimer1: Disclaimer,
  EnvironmentSitemap1: Sitemap,
  EnvironmentThankYou1: ThankYou,
  EnvironmentServiceDetail1: ServiceDetail,
  EnvironmentBlogDetail1: BlogDetail,
  EnvironmentTeamDetail1: TeamDetail,
  EnvironmentProjectDetail1: ProjectDetail,
};

type Props = { page: string; slug?: string; hero?: Partial<HeroData> };

export default function PageRenderer({ page, slug, hero }: Props) {
  const template = pageTemplates[page];
  if (!template) return null;
  return (
    <>
      {template.components.map((c) => {
        if (c.key === "Hero") {
          const base = heroes[c.component];
          return <PageHero key={c.key} hero={{ ...base, ...hero }} title={hero?.title} subtitle={hero?.subtitle} image={hero?.image} />;
        }
        const Cmp = registry[c.component];
        if (!Cmp) return null;
        return <Cmp key={c.key} slug={slug} {...(c.props ?? {})} />;
      })}
    </>
  );
}
