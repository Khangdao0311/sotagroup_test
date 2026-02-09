import { Metadata } from "next";

import ProjectsPage from "@/components/ProjectsPage";

export const metadata: Metadata = {
  title: "Dự Án Thi Công - Nội Thất HD Home",
};

function ConstructionProjectPage() {
  return <ProjectsPage projectType="construction" />;
}

export default ConstructionProjectPage;
