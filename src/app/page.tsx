import { JsonLd } from "@/components/json-ld";
import { About, Education } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Work } from "@/components/sections/work";
import { site, socialImage } from "@/content/site";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "ProfilePage",
          mainEntity: {
            "@type": "Person",
            name: site.name,
            url: site.url,
            image: `${site.url}${socialImage.url}`,
            jobTitle: site.role,
            description: site.description,
            email: `mailto:${site.email}`,
            sameAs: [site.linkedin, site.github],
            affiliation: { "@type": "CollegeOrUniversity", name: "Koneru Lakshmaiah Education Foundation" },
            address: { "@type": "PostalAddress", addressRegion: "Andhra Pradesh", addressCountry: "IN" },
            knowsAbout: ["Full-stack development", "Java", "Spring Boot", "React", "TypeScript", "SQL"],
          },
        }}
      />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Work />
      <Experience />
      <Contact />
    </>
  );
}
