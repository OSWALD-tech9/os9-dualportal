export type AwardSector = "creative" | "engineering" | "automotive" | "dance";

export interface TrainingAward {
  id: string;
  sector: AwardSector;
  title: string;
  provider: string;
  focus: string;
  outcome: string;
  note: string;
  kind: "certification-preparation" | "standards-study" | "licence-preparation" | "completion";
  assessmentBy: "provider" | "licensing-authority" | "training-issuer";
  assessmentPaymentTo: "provider" | "licensing-authority" | "training-issuer";
  officialAwardGuaranteed: false;
  jointIssuanceConfirmed: false;
}

const creative = ["Graphic Design", "Video Editing", "Cinematography"].map((title, i): TrainingAward => ({
  id: `creative-${i}`, sector: "creative", title, provider: "Canva / OS9 Hub",
  focus: ["Typography · shape theory · color theory · visual design", "Videography · editing · visual storytelling", "Camera craft · composition · lighting · videography"][i],
  outcome: "Complete your training or internship with an OS9 Hub completion certificate. The intended Canva credential pathway depends on an eligible Canva course and successful provider assessment.",
  note: "Canva issues its own eligible credentials. A Canva/OS9 Hub joint award is subject to confirmed authorization; OS9 Hub training alone does not guarantee a Canva certificate.",
  kind: "certification-preparation", assessmentBy: "provider", assessmentPaymentTo: "provider",
  officialAwardGuaranteed: false, jointIssuanceConfirmed: false,
}));

const engineering = [
  { provider: "Cisco", focus: "IT support & networking", title: "IT Support & Networking" },
  { provider: "EC-Council", focus: "Cybersecurity & exam preparation", title: "Cybersecurity" },
  { provider: "NIST", focus: "Cybersecurity frameworks & standards", title: "NIST Standards Study" },
  { provider: "MikroTik", focus: "Routing & network administration", title: "Network Administration" },
  { provider: "MIT", focus: "Computing & eligible course preparation", title: "Computing & Engineering" },
].map((item, i): TrainingAward => ({
  ...item, id: `engineering-${i}`, sector: "engineering",
  outcome: item.provider === "NIST"
    ? "OS9 Hub completion certificate for studying NIST frameworks. NIST is a standards body, not a personal IT certification issuer."
    : "OS9 Hub provides practical training and preparation. The two-award pathway combines an OS9 Hub completion certificate with a separate provider credential after meeting that provider’s requirements.",
  note: "Official assessments are controlled only by the original provider or its designated examination service; pay assessment fees directly to them, not OS9 Hub. Provider eligibility and availability apply. No joint issuance is claimed without authorization.",
  kind: item.provider === "NIST" ? "standards-study" : "certification-preparation",
  assessmentBy: "provider", assessmentPaymentTo: "provider",
  officialAwardGuaranteed: false, jointIssuanceConfirmed: false,
}));

export const trainingAwards: TrainingAward[] = [
  ...creative, ...engineering,
  {
    id: "automotive", sector: "automotive", title: "Driving Licence Preparation", provider: "Licensing authority / OS9 Hub",
    focus: "Road safety · driving preparation · automotive internship",
    outcome: "Automotive trainees and interns receive an OS9 Hub completion certificate and prepare for the applicable driving-licence process.",
    note: "Only the competent licensing authority can issue a driving licence after eligibility checks and required tests. An internship does not automatically grant a licence; licensing and test fees go to the authority or its authorized service.",
    kind: "licence-preparation", assessmentBy: "licensing-authority", assessmentPaymentTo: "licensing-authority",
    officialAwardGuaranteed: false, jointIssuanceConfirmed: false,
  },
  {
    id: "dance", sector: "dance", title: "Dance & Choreography", provider: "FOTISMOS WORLD OF ART",
    focus: "Modern & traditional dance · choreography · performance",
    outcome: "The intended completion certificate issuer is FOTISMOS WORLD OF ART for dance training and internships organized through OS9 Hub.",
    note: "Award availability is subject to confirmation of the issuer arrangement and successful completion of its training and assessment requirements. This sample is not an issued credential.",
    kind: "completion", assessmentBy: "training-issuer", assessmentPaymentTo: "training-issuer",
    officialAwardGuaranteed: false, jointIssuanceConfirmed: false,
  },
];

export function awardsForPage(pathname: string): TrainingAward[] {
  const sectors: Record<string, AwardSector[]> = {
    "/services": ["creative", "engineering"],
    "/careers": ["creative", "engineering", "automotive", "dance"],
    "/automotive": ["automotive"],
    "/dance": ["dance"],
  };
  return trainingAwards.filter((award) => sectors[pathname]?.includes(award.sector));
}