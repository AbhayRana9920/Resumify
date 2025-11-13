import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowLeft, FileText } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const Settings = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState('light');
  const [visibleSections, setVisibleSections] = useState({
    summary: true,
    education: true,
    projects: true,
    experience: true,
    skills: true,
  });

  const toggleSection = (section: keyof typeof visibleSections) => {
    setVisibleSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">CVBuilder</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/builder')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Builder
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto p-4 lg:p-6 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Settings</h1>

        {/* Theme Selection */}
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">CV Theme</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Choose how your CV will be displayed
          </p>
          <RadioGroup value={theme} onValueChange={setTheme}>
            <div className="flex items-center space-x-2 mb-3">
              <RadioGroupItem value="light" id="light" />
              <Label htmlFor="light" className="cursor-pointer">
                Light Theme - Clean white background with dark text
              </Label>
            </div>
            <div className="flex items-center space-x-2 mb-3">
              <RadioGroupItem value="dark" id="dark" />
              <Label htmlFor="dark" className="cursor-pointer">
                Dark Theme - Dark background with light text
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="minimal" id="minimal" />
              <Label htmlFor="minimal" className="cursor-pointer">
                Minimal - Extra clean with minimal borders
              </Label>
            </div>
          </RadioGroup>
        </Card>

        {/* Section Visibility */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Customize Sections</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Toggle which sections appear in your CV
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="summary" className="font-medium">Professional Summary</Label>
                <p className="text-sm text-muted-foreground">Brief overview of your profile</p>
              </div>
              <Switch
                id="summary"
                checked={visibleSections.summary}
                onCheckedChange={() => toggleSection('summary')}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="education" className="font-medium">Education</Label>
                <p className="text-sm text-muted-foreground">Academic background and degrees</p>
              </div>
              <Switch
                id="education"
                checked={visibleSections.education}
                onCheckedChange={() => toggleSection('education')}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="projects" className="font-medium">Projects</Label>
                <p className="text-sm text-muted-foreground">Personal and professional projects</p>
              </div>
              <Switch
                id="projects"
                checked={visibleSections.projects}
                onCheckedChange={() => toggleSection('projects')}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="experience" className="font-medium">Work Experience</Label>
                <p className="text-sm text-muted-foreground">Professional experience and roles</p>
              </div>
              <Switch
                id="experience"
                checked={visibleSections.experience}
                onCheckedChange={() => toggleSection('experience')}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="skills" className="font-medium">Skills</Label>
                <p className="text-sm text-muted-foreground">Technical and soft skills</p>
              </div>
              <Switch
                id="skills"
                checked={visibleSections.skills}
                onCheckedChange={() => toggleSection('skills')}
              />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t">
            <Button onClick={() => navigate('/builder')} className="w-full">
              Save and Return to Builder
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
