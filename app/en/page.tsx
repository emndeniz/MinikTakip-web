import Landing from "../components/Landing";
import { content } from "@/lib/landing-content";
import { landingMetadata } from "@/lib/landing-metadata";

export const metadata = landingMetadata("en");

export default function HomeEn() {
  return <Landing c={content.en} />;
}
