import { TrainingProgrammePage, trainingProgrammeMetadata, trainingProgrammeStaticParams } from "@/lib/training-route";

const SECTION = "project-management";

interface PageProps {
  params: Promise<{ programme: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return trainingProgrammeStaticParams(SECTION);
}

export async function generateMetadata({ params }: PageProps) {
  const { programme } = await params;
  return trainingProgrammeMetadata(SECTION, programme);
}

export default async function Page({ params }: PageProps) {
  const { programme } = await params;
  return <TrainingProgrammePage section={SECTION} slug={programme} />;
}
