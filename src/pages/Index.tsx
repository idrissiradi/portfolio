import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Accordion, AccordionItem } from "@/components/accordion";
import { AboutContent } from "@/components/sections/about-content";
import { CareerContent } from "@/components/sections/career-content";
import { ProjectsContent } from "@/components/sections/projects-content";
import { SkillsContent } from "@/components/sections/skills-content";
import { EducationContent } from "@/components/sections/education-content";
import { CertificatesContent } from "@/components/sections/certificates-content";

import { Contact, Footer } from "@/components/sections/contact";

export default function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <div className="mx-auto max-w-180 px-6">
          <Accordion>
            <AccordionItem id="about" label="About" defaultOpen>
              <AboutContent />
            </AccordionItem>
            <AccordionItem id="projects" label="Projects">
              <ProjectsContent />
            </AccordionItem>
            <AccordionItem id="experience" label="Experience">
              <CareerContent />
            </AccordionItem>
            <AccordionItem id="skills" label="Skills">
              <SkillsContent />
            </AccordionItem>
            <AccordionItem id="education" label="Education">
              <EducationContent />
            </AccordionItem>
            <AccordionItem id="certificates" label="Certificates">
              <CertificatesContent />
            </AccordionItem>
          </Accordion>
        </div>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
