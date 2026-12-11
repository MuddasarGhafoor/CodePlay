import { Suspense } from "react"
import type { Metadata } from "next"
import ProjectBrowser, { ProjectBrowserFromUrl } from "@/components/ProjectBrowser"

export const metadata: Metadata = {
  title: "Projects · CODEPLAY",
  description:
    "Major projects by Muddasar Ali Ghafoor, from full web apps to mobile apps, each with screenshots, the tech behind it and how it works.",
}

export default function Projects() {
  /* the filters are read from the address in the browser; until then, and in
     the prerendered page, every project shows */
  return (
    <Suspense fallback={<ProjectBrowser />}>
      <ProjectBrowserFromUrl />
    </Suspense>
  )
}
