import { Metadata } from "next";

import DesignProject from "@/components/ProjectsPage";

export const metadata: Metadata = {
  title: "Dự Án Thiết Kế - Nội Thất HD Home",
};

function DesignProjectPage() {
  return <DesignProject projectType="design" />;
}

export default DesignProjectPage;
