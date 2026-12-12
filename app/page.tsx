import Landing from "./components/Landing";
import { content } from "@/lib/landing-content";
import { landingMetadata } from "@/lib/landing-metadata";

export const metadata = landingMetadata("tr");

export default function Home() {
  return <Landing c={content.tr} />;
}
