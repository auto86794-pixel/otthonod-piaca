import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://otthonodpiaca.hu/",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://otthonodpiaca.hu/lakaseladas-debrecen",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://otthonodpiaca.hu/mennyit-er-egy-panellakas-debrecen",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
