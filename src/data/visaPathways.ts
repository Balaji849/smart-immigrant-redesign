export type PathwayId = "eb1a" | "o1a" | "eb2niw";

export interface PathwaySpec {
  id: PathwayId;
  index: "01" | "02" | "03";
  code: string;
  shortTitle: string;
  headline: string;
  subheadline: string;
  badgeLabel: string;
  description: string;
  ctaLabel: string;
  highlights: {
    icon: "briefcase" | "graduation" | "star" | "award" | "shield" | "zap";
    label: string;
  }[];
  metrics: {
    value: string;
    label: string;
  }[];
  details: {
    label: string;
    value: string;
  }[];
  overviewDuration: string;
  overviewSummary: string;
}

export const VISA_PATHWAYS: PathwaySpec[] = [
  {
    id: "eb1a",
    index: "01",
    code: "EB-1A",
    shortTitle: "Extraordinary ability",
    headline: "EB-1A",
    subheadline: "Extraordinary ability",
    badgeLabel: "Direct green card",
    description:
      "For individuals at the very top of their field, no employer sponsorship required.",
    ctaLabel: "Explore EB-1A",
    highlights: [
      { icon: "award", label: "Self-petition" },
      { icon: "shield", label: "Direct green card" },
      { icon: "zap", label: "No job offer needed" },
    ],
    metrics: [
      { value: "Direct", label: "Permanent residency" },
      { value: "Self", label: "Petitionable" },
      { value: "3 / 10", label: "Criteria threshold" },
    ],
    details: [
      { label: "Visa Type", value: "Permanent residency" },
      { label: "Sponsor", value: "Not required, self-petition" },
      {
        label: "Eligibility",
        value: "Meet 3 of 10 criteria, or a one-time achievement",
      },
      { label: "Timeline", value: "≈ 8–14 months with premium processing" },
      {
        label: "Best For",
        value: "Researchers, founders, executives with global recognition",
      },
    ],
    overviewDuration: "2-min overview",
    overviewSummary:
      "EB-1A is a direct path to permanent residency for professionals with sustained national or international acclaim who meet at least 3 of 10 USCIS criteria. Because it allows self-petitioning with no employer sponsor required, it offers maximum career flexibility and faster green card access.",
  },
  {
    id: "o1a",
    index: "02",
    code: "O-1A",
    shortTitle: "Extraordinary ability, temp",
    headline: "O-1A",
    subheadline: "Extraordinary ability, temp",
    badgeLabel: "Bridge to a green card",
    description:
      "A renewable work visa that buys time while building toward EB-1A or EB-2 NIW.",
    ctaLabel: "Explore O-1A",
    highlights: [
      { icon: "zap", label: "No lottery cap" },
      { icon: "briefcase", label: "Employer or agent sponsored" },
      { icon: "award", label: "Renewable status" },
    ],
    metrics: [
      { value: "3 yrs", label: "Initial validity" },
      { value: "No cap", label: "Annual quota" },
      { value: "Pairs", label: "With EB-1A filings" },
    ],
    details: [
      { label: "Visa Type", value: "Temporary, renewable" },
      { label: "Sponsor", value: "Employer or U.S. agent" },
      { label: "Eligibility", value: "Meet 3 of 8 criteria for the field" },
      {
        label: "Timeline",
        value: "Initial 3 years, renewable in 1-year increments",
      },
      { label: "Best For", value: "Specialists who want to begin work quickly" },
    ],
    overviewDuration: "2-min overview",
    overviewSummary:
      "O-1A is a nonimmigrant work visa for individuals with extraordinary ability in sciences, business, education, or athletics who have a U.S. employer or agent sponsor. With no annual lottery cap and unlimited 1-year renewals, it is a fast launchpad for entering the U.S. while building toward a green card.",
  },
  {
    id: "eb2niw",
    index: "03",
    code: "EB-2 NIW",
    shortTitle: "National Interest Waiver",
    headline: "EB-2 NIW",
    subheadline: "National Interest Waiver",
    badgeLabel: "Direct green card",
    description:
      "For advanced-degree professionals whose work has substantial merit and U.S. national importance.",
    ctaLabel: "Explore EB-2 NIW",
    highlights: [
      { icon: "briefcase", label: "Self-petition" },
      { icon: "graduation", label: "Advanced degree" },
      { icon: "star", label: "High national impact" },
    ],
    metrics: [
      { value: "Direct", label: "Permanent residency" },
      { value: "Self", label: "Petitionable" },
      { value: "3-prong", label: "Dhanasar test" },
    ],
    details: [
      { label: "Visa Type", value: "Permanent residency" },
      { label: "Sponsor", value: "Not required, self-petition" },
      { label: "Eligibility", value: "Three-prong Matter of Dhanasar test" },
      { label: "Timeline", value: "≈ 10–18 months" },
      {
        label: "Best For",
        value: "Researchers, founders, public-impact professionals",
      },
    ],
    overviewDuration: "2-min overview",
    overviewSummary:
      "EB-2 NIW lets advanced-degree professionals or those with exceptional ability self-petition for a green card by waiving the labor certification requirement. Candidates must demonstrate substantial merit and national importance, readiness to advance the endeavor, and clear benefit to the United States.",
  },
];

export interface ComparisonRow {
  id: string;
  icon: "visa" | "employer" | "self" | "recognition" | "timeline" | "flex";
  label: string;
  values: Record<PathwayId, string>;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: "visa-type",
    icon: "visa",
    label: "Visa Type",
    values: {
      eb1a: "Green card",
      o1a: "Temp visa",
      eb2niw: "Green card",
    },
  },
  {
    id: "employer",
    icon: "employer",
    label: "Employer",
    values: {
      eb1a: "Not required",
      o1a: "Required",
      eb2niw: "Usually not",
    },
  },
  {
    id: "self-petition",
    icon: "self",
    label: "Self-Petition",
    values: {
      eb1a: "Yes",
      o1a: "No",
      eb2niw: "Yes",
    },
  },
  {
    id: "recognition",
    icon: "recognition",
    label: "Recognition",
    values: {
      eb1a: "National / intl.",
      o1a: "Specialized work",
      eb2niw: "National interest",
    },
  },
  {
    id: "timeline",
    icon: "timeline",
    label: "Timeline",
    values: {
      eb1a: "~ 8–14 months",
      o1a: "Varies",
      eb2niw: "~ 10–18 months",
    },
  },
  {
    id: "long-term-flex",
    icon: "flex",
    label: "Long-Term Flex",
    values: {
      eb1a: "High",
      o1a: "Moderate",
      eb2niw: "High",
    },
  },
];
