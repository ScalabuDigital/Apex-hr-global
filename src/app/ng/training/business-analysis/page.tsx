import { TrainingHubPage, trainingHubMetadata } from "@/lib/training-route";

export const metadata = trainingHubMetadata("business-analysis");

export default function Page() {
  return <TrainingHubPage id="business-analysis" />;
}
