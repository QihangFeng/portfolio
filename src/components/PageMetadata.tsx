import { useContent } from "../content/useContent";
import { pathFor, site } from "../pages";
import type { PanelId } from "../types/navigation";

export default function PageMetadata({ panel }: { panel: PanelId }) {
  const { profile, uiText, language } = useContent();
  const section = uiText.navigation.find(item => item.value === panel)?.label;
  const title = panel === "home"
    ? `${profile.name} | ${uiText.hero.eyebrow}`
    : `${section} | ${profile.siteTitle}`;
  const description = {
    home: `${profile.name} — ${profile.hero.headline}`,
    about: `${profile.name} — ${profile.about.role}, ${profile.about.location}. ${uiText.about.experienceHeading}: ${profile.about.experience[0]?.title}.`,
    skills: `${profile.name} — ${uiText.skills.introduction}`,
    projects: `${profile.name} — ${uiText.projects.introduction}`,
    contact: language === "en"
      ? `Contact ${profile.name} about full-stack software engineering, AI projects and opportunities.`
      : `联系${profile.name}，交流全栈开发、人工智能项目与工作机会。`,
  }[panel];
  const url = site + pathFor(panel);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": site + "/#person",
    name: profile.name,
    url: site + "/",
    sameAs: Object.values(profile.socialLinks),
  };

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={site + "/qf.png"} />
      <meta property="og:image:alt" content={profile.name} />
      <script type="application/ld+json">{JSON.stringify(person).replace(/</g, "\\u003c")}</script>
    </>
  );
}
