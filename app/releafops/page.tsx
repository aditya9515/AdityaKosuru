import type { Metadata } from "next";
import { ProjectDetail } from "@/components/ProjectDetail";
import { projects } from "@/lib/content";

const project = projects[2];

export const metadata: Metadata = {
  title: "ReliefOps AI — Crisis Command | Aditya Kosuru",
  description: project.description,
  openGraph: {
    title: "ReliefOps AI — Crisis Command",
    description: project.description,
    images: [{ url: project.image, alt: "ReliefOps AI crisis operations command interface" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ReliefOps AI — Crisis Command",
    description: project.description,
    images: [project.image],
  },
};

export default function ReliefOpsPage() {
  return <ProjectDetail project={project} />;
}
