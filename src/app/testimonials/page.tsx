import type { Metadata } from "next";
import TestimonialsPageClient from "@/components/TestimonialsPageClient";

export const metadata: Metadata = {
  title: "Testimonials & Case Studies — Smart Immigrant",
  description:
    "Stories, sessions, and EB-1A case studies from professionals navigating immigration and long-term global mobility with Smart Immigrant.",
};

export default function TestimonialsPage() {
  return <TestimonialsPageClient />;
}
