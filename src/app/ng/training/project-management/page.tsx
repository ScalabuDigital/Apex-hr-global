import { TrainingHubPage, trainingHubMetadata } from "@/lib/training-route";

export const metadata = trainingHubMetadata("project-management");

export default function Page() {
  return <TrainingHubPage id="project-management" />;
}
