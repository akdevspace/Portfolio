import { SITE_URL } from "@/lib/site";
import { projects } from "@/data/projects";

export default function sitemap() {
  const staticRoutes = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/archive`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/lab/genesis`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/photography`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Include only verified, non-reserved project dossiers
  const projectRoutes = projects
    .filter(
      (project) => !project.isReserved && project.hasCaseStudy && project.dossierUrl
    )
    .map((project) => ({
      url: `${SITE_URL}${project.dossierUrl}`,
      changeFrequency: "monthly",
      priority: 0.85,
    }));

  return [...staticRoutes, ...projectRoutes];
}
