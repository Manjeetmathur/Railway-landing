import type { Metadata } from "next";
import { HomePageContent } from "@/components/HomePageContent";

export const metadata: Metadata = {
  title: { absolute: "Home | Northeast Frontier Railway" },
  description:
    "Northeast Frontier Railway (NFR), Ministry of Railways, Government of India - passenger services, tenders, vacancies, documents and contacts for the north-eastern region.",
};

export default function HomeAliasPage() {
  return <HomePageContent />;
}
