import { About } from "../components/About";
import { ExperienceSection } from "../components/ExperienceSection";
import { ProjectSection } from "../components/ProjectSection";
import { SkillSection } from "../components/SkillSection";

export default function Home() {
  return (
    <main className="w-full px-3 sm:px-4 sm:gap-7 flex flex-col items-center">
      <div className="md:max-w-page-width flex flex-col gap-4 pb-22 lg:pb-4 sm:pt-4">
        <About />
        <ExperienceSection />
        <SkillSection />
        <ProjectSection />
      </div>
    </main>
  );
}
