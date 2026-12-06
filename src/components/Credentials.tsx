import { Award, ArrowUpRight, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import founderQr from "@/assets/founder-linkedin-qr.png.asset.json";

const certificateUrl = "https://www.canva.com/design-school/certification-award/e3ea31d8-0e63-407a-b0ca-f8bc1b82aa9a?examCompleted=true&earnedBadges=learning-certificate-1";
const founderUrl = "https://www.linkedin.com/in/oswrkstech?utm_source=share_via&utm_content=profile&utm_medium=member_android";

export function Credentials() {
  return (
    <section aria-labelledby="credentials-heading" id="credentials" className="border-b border-border py-12">
      <div className="container px-4">
        <div className="mx-auto max-w-5xl">
          <p className="font-body text-xs uppercase tracking-widest text-muted-foreground">OS9 Works & Tech</p>
          <h2 id="credentials-heading" className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">
            Certifications & Credentials
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-10">
            <article className="flex flex-col items-start">
              <div className="flex items-center gap-3 text-foreground">
                <Award size={24} className="shrink-0 text-accent" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold">Canva Design School</h3>
              </div>
              <p className="mt-3 font-body text-sm font-semibold text-foreground">Canva certified · Australia</p>
              <p className="mt-2 max-w-md font-body text-sm leading-relaxed text-muted-foreground">
                Months of training and assessment in videography, typography, shape theory, color theory, and painting.
              </p>
              <Button asChild variant="heroOutline" size="sm" className="mt-5">
                <a href={certificateUrl} target="_blank" rel="noopener noreferrer">
                  Verify certificate <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </Button>
            </article>
            <article className="border-t border-border pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <div className="flex items-center gap-3 text-foreground">
                <Linkedin size={24} className="shrink-0 text-accent" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold">Meet the Founder</h3>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-5">
                <a href={founderUrl} target="_blank" rel="noopener noreferrer" aria-label="Open the OS9 Hub founder's LinkedIn profile" className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                  <img src={founderQr.url} alt="LinkedIn QR code for the OS9 Hub founder" width={192} height={192} loading="lazy" className="h-48 w-48 rounded-lg object-contain" />
                </a>
                <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
                  <p className="font-body text-sm leading-relaxed text-muted-foreground">OS9 Hub founder<br /><span className="font-semibold text-foreground">OS Works & Tech</span></p>
                  <Button asChild variant="heroOutline" size="sm" className="h-auto min-h-9 whitespace-normal text-left">
                    <a href={founderUrl} target="_blank" rel="noopener noreferrer">Founder profile <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" /></a>
                  </Button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}