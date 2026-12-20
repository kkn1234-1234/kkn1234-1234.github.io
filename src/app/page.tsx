import { JsonLd } from "@/components/json-ld";
import { About, Experience } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Research } from "@/components/sections/research";
import { Skills } from "@/components/sections/skills";
import { Work } from "@/components/sections/work";
import { site } from "@/content/site";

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
            jobTitle: "Software engineer",
            description: site.description,
            email: `mailto:${site.email}`,
            sameAs: [site.linkedin, site.github],
            affiliation: { "@type": "CollegeOrUniversity", name: "Koneru Lakshmaiah Education Foundation" },
            address: { "@type": "PostalAddress", addressRegion: "Andhra Pradesh", addressCountry: "IN" },
            knowsAbout: ["Software engineering", "Java", "Spring Boot", "React", "Machine learning", "Model evaluation"],
          },
        }}
      />
      <Hero />
      <Work />
      <Research />
      <About />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
