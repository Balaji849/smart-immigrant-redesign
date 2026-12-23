import Image from "next/image";
import { ArrowUp, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

const site = "https://smartimmigrant.com";
const columns = {
  Pathways: [
    ["EB-1A", `${site}/services/eb1a`],
    ["O-1A", `${site}/services/o1a`],
    ["EB-2 NIW", `${site}/services/eb2-niw`],
    ["UK Global Talent", `${site}/services/uk-global-talent-visa-programme`],
    ["Compare pathways", "/#visa-pathways"],
  ],
  Plans: [
    ["Student Course", `${site}/courses/student`],
    ["Ultimate Course", `${site}/courses/ultimate`],
    ["EB-1A Mini", `${site}/courses/eb1a-mini`],
    ["Q&A Webinar", `${site}/webinars`],
  ],
  Resources: [
    ["Free resources", "/#resources"],
    ["Community", `${site}/resources#community`],
    ["Podcasts", `${site}/resources#podcasts`],
    ["Glossary", `${site}/glossary`],
    ["H-1B jobs", `${site}/h1b-jobs`],
  ],
  Company: [
    ["About us", "/#about"],
    ["Press", "/#press"],
    ["Testimonials", "/testimonials"],
    ["Contact us", `${site}/contact`],
    ["Ask Flamingo", `${site}/ask-flamingo`],
  ],
};

const socials = [
  { label: "LinkedIn", Icon: Linkedin, href: "https://www.linkedin.com/company/smartimmigrant/" },
  { label: "Instagram", Icon: Instagram, href: "https://www.instagram.com/smartimmigrantclub/" },
  { label: "YouTube", Icon: Youtube, href: "https://www.youtube.com/@saiman_shetty" },
  { label: "Facebook", Icon: Facebook, href: "https://www.facebook.com/smartimmigrant/" },
];

const link = "inline-flex min-h-11 items-center text-[#d6d8ee] hover:text-white hover:underline underline-offset-4 motion-safe:transition-colors";

export default function SiteFooter() {
  return (
    <footer className="bg-[#030a49] font-sans text-sm font-medium text-white">
      <div className="mx-auto max-w-[1230px] px-5 pt-14 pb-8 sm:px-8 lg:px-6 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_2.5fr]">
          <div>
            <a href="/" aria-label="Smart Immigrant home" className="inline-flex min-h-11 items-center motion-safe:transition-opacity hover:opacity-85">
              <Image src="/images/logo.webp" alt="Smart Immigrant" width={600} height={185} className="h-11 w-auto" />
            </a>
            <p className="mt-4 max-w-[31ch] text-[15px] leading-relaxed text-[#d6d8ee]">
              Immigration strategy and profile building for professionals pursuing global opportunities.
            </p>
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ label, Icon, href }) => (
                <a key={label} aria-label={label} href={href} className="grid size-11 place-items-center rounded-full border border-white/25 hover:bg-white hover:text-[#030a49] motion-safe:transition motion-safe:hover:-translate-y-0.5">
                  <Icon aria-hidden size={18} />
                </a>
              ))}
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4">
            {Object.entries(columns).map(([title, items]) => (
              <div key={title}>
                <h2 className="mb-2 text-base font-bold">{title}</h2>
                <ul>
                  {items.map(([label, href]) => (
                    <li key={label}><a className={link} href={href}>{label}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-9 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/20 pt-5 text-[13px]">
          <p className="text-[#d6d8ee]">© {new Date().getFullYear()} Smart Immigrant</p>
          <div className="flex gap-5 sm:mr-auto">
            <a className={link} href={`${site}/privacy-policy`}>Privacy Policy</a>
            <a className={link} href={`${site}/terms-of-use`}>Terms of Service</a>
          </div>
          <a href="#" className="group inline-flex min-h-11 items-center gap-2 font-bold hover:text-[#ffacc9]">
            Back to top <ArrowUp aria-hidden size={16} className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" />
          </a>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[#b9bfdc]">
          Smart Immigrant is not a law firm and has no affiliation with USCIS or any other government agency. Consult a qualified immigration attorney for legal advice.
        </p>
      </div>
    </footer>
  );
}
