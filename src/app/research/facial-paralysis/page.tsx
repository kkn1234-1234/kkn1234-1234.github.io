import type { Metadata } from "next";
import { CaseHeader, CaseSection, NextPage, PlainList } from "@/components/case-parts";
import { StudyPipeline } from "@/components/diagrams";
import { HeldOutFigure } from "@/components/held-out/held-out-figure";
import { StaticScene } from "@/components/held-out/static-scene";
import { scene } from "@/lib/held-out";
import { JsonLd } from "@/components/json-ld";
import { ResultTable } from "@/components/result-table";
import { caseStudies } from "@/content/projects";
import { facialParalysis as study } from "@/content/research";
import { site, socialImage } from "@/content/site";

export const metadata: Metadata = {
  title: "Facial paralysis severity research",
  description: study.summary,
  alternates: { canonical: study.path },
  openGraph: {
    type: "article",
    siteName: site.name,
    title: study.title,
    description: study.summary,
    url: study.path,
    images: [socialImage],
  },
};

export default function FacialParalysisPage() {
  return (
    <article data-tone="paper">
      <JsonLd
        data={{
          "@type": "CreativeWork",
          name: study.title,
          description: study.summary,
          creativeWorkStatus: "Draft",
          author: { "@type": "Person", name: site.name, url: site.url },
        }}
      />
      <CaseHeader
        back={{ href: "/#research", label: "All research" }}
        name={study.title}
        headline={study.headline}
        summary={study.summary}
        facts={[
          { label: "Status", value: "Ongoing, unpublished and not clinically validated" },
          { label: "Mentor", value: "Dr. Enireddy Vamsidhar, KL University" },
          { label: "Tools", value: "Python, PyTorch, timm, scikit-learn, Google Colab" },
        ]}
      />

      <div className="grid grid-cols-1 gap-[clamp(4.5rem,8vw,7.5rem)] pt-6 pb-[clamp(4.5rem,8vw,7.5rem)]">
        <CaseSection heading="Why it matters">
          <div className="lead grid gap-5">
            <p>
              Clinicians grade facial paralysis by eye, and two of them can disagree about the same face. A
              consistent second measurement could help track whether someone is recovering.
            </p>
            <p>
              Paralysis doesn’t affect a face evenly. An eyelid can recover while the mouth still droops, so I
              graded the eye, eyebrow and mouth separately instead of giving the whole face one score.
            </p>
          </div>
        </CaseSection>

        <figure className="shell">
          <StudyPipeline />
          <figcaption className="mt-6 max-w-[68ch] text-[0.9375rem] text-muted">
            Each region was trained and tested on its own. The images come from an updated copy of the YouTube
            Facial Palsy dataset, labelled mild, moderate, moderately severe or severe.
          </figcaption>
        </figure>

        <CaseSection heading="How I set it up">
          <PlainList
            items={[
              "I reviewed 20 papers on detecting and grading facial paralysis before choosing the method.",
              "Two standard pretrained networks, ResNet50 and EfficientNet-B0, so a difference in score would point to the architecture.",
              "Macro F1 as the main measure, because the four severity grades aren’t equally common and accuracy would hide that.",
              "Three random seeds for every region and model, so one lucky split couldn’t decide the result.",
            ]}
          />
        </CaseSection>

        <CaseSection heading="The result">
          <ResultTable
            columns={study.columns}
            rows={study.rows}
            caption="Macro F1 by facial region and model"
            note={study.tableNote}
            large
          />
          <p className="mt-7">
            Eighteen training runs gave eighteen perfect scores. Two different architectures don’t tie exactly,
            three times each, on three regions, because they’re both flawless. The likelier reading is that the
            test was too easy.
          </p>
        </CaseSection>

        <section data-tone="night" className="py-[clamp(4rem,7vw,6.5rem)]">
          <div className="shell grid grid-cols-1 gap-x-[clamp(2rem,5vw,6rem)] gap-y-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div>
              <h2 className="title-lg max-w-[16ch]">The likely cause: familiar faces</h2>
              <div className="mt-5 grid max-w-[46ch] gap-4 text-muted">
                <p>
                  The original dataset is{" "}
                  <a href="https://sites.google.com/view/yfp-database" className="link text-ink">
                    32 videos of 21 patients
                  </a>
                  . My split shuffled individual images, so frames a moment apart can land on both sides.
                </p>
                <p>
                  A network can then recognise the person and recall their grade without learning anything about
                  paralysis.
                </p>
                <p>Switch the split to see the look-alikes disappear. Drag to turn the view.</p>
              </div>
            </div>
            <div className="flex min-w-0 flex-col">
              <HeldOutFigure overlap={scene.overlap} people={scene.counts.people}
                name="study-split"
                className="lg:min-h-[40rem]"
                note="A simulation with the same number of people and videos. It contains no patient images, and its percentages describe the simulation, not my dataset."
              >
                <StaticScene />
              </HeldOutFigure>
            </div>
          </div>
        </section>

        <CaseSection heading="What this study can’t claim">
          <PlainList
            items={[
              "It doesn’t show that a model can grade paralysis in someone it has never seen.",
              "Image-level splitting is the likely cause of the perfect scores. I haven’t yet rerun the study by person to confirm it.",
              "The data is one public collection of online videos, which isn’t a clinical population.",
              "Nothing here is a diagnostic tool or has been reviewed by a clinician for use with patients.",
            ]}
          />
        </CaseSection>

        <CaseSection heading="What comes next">
          <PlainList
            items={[
              "Repeat every experiment with whole people held out. The dataset’s authors report leave-one-person-out tests, so the numbers will be comparable.",
              "Train the multi-task network I’ve drafted, with one shared ResNet50 and a separate output for each region, and compare it under the stricter split.",
              "Check which parts of each image drive the prediction, to see whether the model looks at muscle movement or at identity.",
            ]}
          />
        </CaseSection>
      </div>

      <NextPage href={`/work/${caseStudies[0].slug}`} label={`Next: ${caseStudies[0].name}`} title={caseStudies[0].headline} />
    </article>
  );
}
