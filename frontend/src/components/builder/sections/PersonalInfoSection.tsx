import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
//import { Button } from '@/components/ui/button';
import { CVData } from '@/lib/api';
//import { Upload, X } from 'lucide-react';
//import { useRef } from 'react';

interface PersonalInfoSectionProps {
  data: CVData['personalInfo'];
  onChange: (data: CVData['personalInfo']) => void;
}

export const PersonalInfoSection = ({ data, onChange }: PersonalInfoSectionProps) => {
  //const fileInputRef = useRef<HTMLInputElement>(null);

  const updateField = (field: keyof CVData['personalInfo'], value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Personal Information</h3>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            value={data.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Pelle Johansson"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="title">Professional Title *</Label>
          <Input
            id="title"
            value={data.title}
            onChange={(e) => updateField('title', e.target.value)}
            placeholder="Master’s Student in Computer Engineering"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            value={data.CVemail}
            onChange={(e) => updateField('CVemail', e.target.value)}
            placeholder="pelle@example.com"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            value={data.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+358 40 123 4567"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">Location *</Label>
          <Input
            id="location"
            value={data.location}
            onChange={(e) => updateField('location', e.target.value)}
            placeholder="Helsinki, Finland"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="linkedin">LinkedIn</Label>
          <Input
            id="linkedin"
            value={data.linkedin || ''}
            onChange={(e) => updateField('linkedin', e.target.value)}
            placeholder="linkedin.com/in/pellejohansson"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="github">GitHub</Label>
          <Input
            id="github"
            value={data.github || ''}
            onChange={(e) => updateField('github', e.target.value)}
            placeholder="github.com/pellejohansson"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="website">Website</Label>
          <Input
            id="website"
            value={data.website || ''}
            onChange={(e) => updateField('website', e.target.value)}
            placeholder="pellejohansson.com"
          />
        </div>
      </div>
    </div>
  );
};
