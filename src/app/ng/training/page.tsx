import { TrainingHubPage, trainingHubMetadata } from "@/lib/training-route";

// Nigeria training hub — see src/config/training.ts and docs/TRAINING-NIGERIA.md.
export const metadata = trainingHubMetadata("all");

export default function Page() {
  return <TrainingHubPage id="all" />;
}
