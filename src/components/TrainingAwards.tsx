import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Award, ArrowUpRight, BookOpen, FileBadge, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { awardsForPage, type AwardSector, type TrainingAward } from "@/data/training-awards";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import logo from "@/assets/os9hub-logo.jpg.asset.json";

const sectorNames: Record<AwardSector, string> = {
  creative: "Creative training & internships",
  engineering: "Engineering & IT pathways",
  automotive: "Automotive training & internships",
  dance: "Dance training & internships",
};

function CertificateSample({ award }: { award: TrainingAward }) {
  return (
    <div className="certificate-paper relative overflow-hidden rounded-sm border p-4 sm:p-8">
      <div className="border border-current p-4 sm:p-7">
        <div className="flex items-center justify-between gap-3 border-b border-current pb-4">
          <img src={logo.url} alt="OS9 Hub" className="h-12 w-12 rounded-full object-contain sm:h-16 sm:w-16" />
          <span className="text-right font-body text-xs font-semibold">OS9 HUB<br />TRAINING & INTERNSHIPS</span>
        </div>
        <div className="py-6 text-center sm:py-8">
          <p className="font-body text-xs font-bold uppercase">Illustrative sample · Not valid for certification</p>
          <Award className="mx-auto my-5 h-10 w-10" aria-hidden="true" />
          <h3 className="font-serif text-2xl font-semibold sm:text-4xl">Certificate of Completion</h3>
          <p className="mt-2 font-body text-sm">Professional associate training · Sample design</p>
          <p className="mt-6 font-body text-xs">Presented to</p>
          <p className="mt-2 font-serif text-2xl italic sm:text-3xl">Sample Learner</p>
          <p className="mt-4 font-body text-sm">For completion of training in</p>
          <p className="mt-2 break-words font-serif text-xl font-bold sm:text-2xl">{award.title}</p>
          <p className="mx-auto mt-3 max-w-sm font-body text-xs leading-relaxed">{award.focus}</p>
        </div>
        <div className="border-t border-current pt-4 font-body text-xs leading-relaxed">
          <p className="font-semibold">{award.provider}</p>
          <p className="mt-2">{award.sector === "dance" ? "Intended issuer; arrangement subject to confirmation." : "OS9 Hub completion award sample. External credentials are issued separately by their providers."}</p>
          <p className="mt-2">Not an official {award.sector === "automotive" ? "driving licence" : "provider certificate"}, accreditation, or proof of a joint issuing agreement.</p>
        </div>
      </div>
    </div>
  );
}

export function TrainingAwards() {
  const { pathname } = useLocation();
  const awards = awardsForPage(pathname);
  const [sample, setSample] = useState<TrainingAward | null>(null);
  if (awards.length === 0) return null;
  const sectors = [...new Set(awards.map((award) => award.sector))];

  return (
    <section aria-labelledby="training-awards-heading" className="border-b border-border py-12">
      <div className="container px-4">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center gap-3">
            <FileBadge className="h-8 w-8 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="font-body text-xs uppercase text-muted-foreground">Your next qualification</p>
              <h2 id="training-awards-heading" className="mt-1 font-display text-xl font-bold sm:text-2xl">Training & Internship Awards</h2>
            </div>
          </div>
          <p className="mt-4 max-w-3xl font-body text-sm leading-relaxed text-muted-foreground">
            Finish your OS9 Hub training with a completion award and prepare for your chosen qualification. Official credentials depend on the original issuer’s eligibility, assessments, and award rules.
          </p>
          {sectors.map((sector) => (
            <div key={sector} className="mt-9">
              <h3 className="mb-4 flex items-center gap-2 font-display text-base font-semibold"><BookOpen className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />{sectorNames[sector]}</h3>
              <div className={`grid gap-4 ${awards.filter((a) => a.sector === sector).length > 1 ? "md:grid-cols-2" : ""}`}>
                {awards.filter((award) => award.sector === sector).map((award) => (
                  <article key={award.id} className="flex min-w-0 flex-col rounded-lg border border-border bg-card p-5">
                    <p className="font-body text-xs font-semibold text-accent">{award.provider}</p>
                    <h4 className="mt-2 font-display text-base font-bold text-card-foreground">{award.title}</h4>
                    <p className="mt-2 font-body text-xs text-muted-foreground">{award.focus}</p>
                    <p className="mt-4 font-body text-sm leading-relaxed text-card-foreground">{award.outcome}</p>
                    <div className="mt-4 flex items-start gap-2 border-t border-border pt-4">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <p className="font-body text-xs leading-relaxed text-muted-foreground">{award.note}</p>
                    </div>
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      <Button variant="heroOutline" size="sm" className="h-auto min-h-9 whitespace-normal text-left" onClick={() => setSample(award)}>
                        <FileBadge aria-hidden="true" />View sample
                      </Button>
                      <Button asChild variant="ghost" size="sm" className="h-auto min-h-9 whitespace-normal text-left">
                        <a href={getWhatsAppUrl(`Hi! I’m interested in ${award.title} training or an internship. Please confirm the completion certificate, provider assessment requirements, and any authorized issuer arrangement for ${award.provider}.`)} target="_blank" rel="noopener noreferrer">
                          Inquire <ArrowUpRight aria-hidden="true" />
                        </a>
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Dialog open={sample !== null} onOpenChange={(open) => { if (!open) setSample(null); }}>
        <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto p-4 sm:p-6">
          <DialogTitle className="pr-8 font-display text-base">{sample?.title} · Certificate sample</DialogTitle>
          <DialogDescription>Illustrative design only. No official award, signature, seal, or credential number.</DialogDescription>
          {sample && <CertificateSample award={sample} />}
        </DialogContent>
      </Dialog>
    </section>
  );
}