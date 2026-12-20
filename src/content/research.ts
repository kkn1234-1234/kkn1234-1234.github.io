/** Research entries. Keep the status lines honest: none of this is peer reviewed yet. */

export const facialParalysis = {
  path: "/research/facial-paralysis",
  title: "Grading facial paralysis, one region at a time",
  headline: "Both networks scored a perfect 1.000. That’s the part I don’t trust.",
  summary:
    "I trained two image networks to grade facial paralysis from the eye, eyebrow and mouth separately. Identical perfect scores across every region and random seed pointed to the evaluation, not to a solved problem.",
  status: "Ongoing and unpublished. Mentored by Dr. Enireddy Vamsidhar, KL University.",
  columns: ["Region", "ResNet50", "EfficientNet-B0"],
  rows: [
    ["Eye", "1.000", "1.000"],
    ["Eyebrow", "1.000", "1.000"],
    ["Mouth", "1.000", "1.000"],
  ],
  tableNote: "Macro F1, the same for random seeds 0, 1 and 2. Image-level 80/20 split.",
} as const;

export const forecasting = {
  title: "When a forecast reads an unfinished day",
  status: "Manuscript in preparation with Dr. Enireddy Vamsidhar. Not yet submitted.",
  body: [
    "A live dashboard can pass a model today’s count at noon as if the day were over. I replayed years of public emergency records from two cities to see what that costs.",
    "Adding the average remaining count from comparable days cut the noon error by more than half in both cities. Plain averages were as good as the corrected model or better, and the paper says so.",
  ],
} as const;

export const patent = {
  title: "Self-calibrating water leakage detection",
  status: "Indian patent application 202641150927. Filed 15 December 2026, published 18 December 2026. Not yet examined or granted.",
  body: [
    "A pressure test can mistake a worn valve for a leaking pipe. This design puts two valves either side of a small chamber, so water lost from the pipe is estimated separately from water slipping past the closed valve.",
    "I’m the named inventor. The applicant is Koneru Lakshmaiah Education Foundation.",
  ],
} as const;
