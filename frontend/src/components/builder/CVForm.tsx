import { CVData } from "@/lib/api";
import { PersonalInfoSection } from "./sections/PersonalInfoSection";
import { SummarySection } from "./sections/SummarySection";
import { EducationSection } from "./sections/EducationSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { ExperienceSection } from "./sections/ExperienceSection";
import { SkillsSection } from "./sections/SkillsSection";
import { Separator } from "@/components/ui/separator";

interface CVFormProps {
  cvData: CVData;
  setCvData: (data: CVData) => void;
}

export const CVForm = ({ cvData, setCvData }: CVFormProps) => {

  const updateSection = <K extends keyof CVData>(
    section: K,
    value: CVData[K]
  ) => {
    setCvData({ ...cvData, [section]: value });
  };

  return (
    <div className="space-y-6">
      <PersonalInfoSection
        data={cvData.personalInfo}
        onChange={(value) => updateSection("personalInfo", value)}
      />

      <Separator />

      <SummarySection
        data={cvData.summary}
        onChange={(value) => updateSection("summary", value)}
      />

      <Separator />

      <EducationSection
        data={cvData.education}
        onChange={(value) => updateSection("education", value)}
      />

      <Separator />

      <ProjectsSection
        data={cvData.projects}
        onChange={(value) => updateSection("projects", value)}
      />

      <Separator />

      <ExperienceSection
        data={cvData.experience}
        onChange={(value) => updateSection("experience", value)}
      />

      <Separator />

      <SkillsSection
        data={cvData.skills}
        onChange={(value) => updateSection("skills", value)}
      />
    </div>
  );
};
