import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Plus, X } from 'lucide-react';
import { EducationItem } from '@/lib/api';
import {Textarea} from "@/components/ui/textarea.tsx";

interface EducationSectionProps {
  data: EducationItem[];
  onChange: (data: EducationItem[]) => void;
}

export const EducationSection = ({ data, onChange }: EducationSectionProps) => {
  const addItem = () => {
    onChange([
      ...data,
      {
        id: Date.now().toString(),
        degree: '',
        institution: '',
        fromDate: '',
        toDate: '',
      },
    ]);
  };

  const removeItem = (id: string) => {
    onChange(data.filter((item) => item.id !== id));
  };

  const updateItem = (id: string, field: keyof EducationItem, value: string) => {
    onChange(
      data.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Education</h3>
        <Button type="button" variant="outline" size="sm" onClick={addItem}>
          <Plus className="h-4 w-4 mr-1" />
          Add
        </Button>
      </div>

      <div className="space-y-4">
        {data.map((item) => (
          <Card key={item.id} className="p-4 relative">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute top-2 right-2"
              onClick={() => removeItem(item.id)}
            >
              <X className="h-4 w-4" />
            </Button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 md:col-span-2">
                <Label>Degree</Label>
                <Input
                  value={item.degree}
                  onChange={(e) => updateItem(item.id, 'degree', e.target.value)}
                  placeholder="B.Sc.(tech) Computer Engineering"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label>Institution</Label>
                <Input
                  value={item.institution}
                  onChange={(e) => updateItem(item.id, 'institution', e.target.value)}
                  placeholder="University Name"
                />
              </div>

              <div className="space-y-2">
                <Label>From Date</Label>
                <Input
                  value={item.fromDate}
                  onChange={(e) => updateItem(item.id, 'fromDate', e.target.value)}
                  placeholder="Sep 2022"
                />
              </div>

              <div className="space-y-2">
                <Label>To Date</Label>
                <Input
                  value={item.toDate}
                  onChange={(e) => updateItem(item.id, 'toDate', e.target.value)}
                  placeholder="Jun 2025"
                />
              </div>

              <div className="space-y-2">
                <Label>GPA (optional)</Label>
                <Input
                  value={item.gpa || ''}
                  onChange={(e) => updateItem(item.id, 'gpa', e.target.value)}
                  placeholder="4.06/5.0"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label>Description, each line becomes a bullet point (optional) </Label>
                <Textarea
                  value={item.description || ''}
                  onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                  placeholder="Bachelor's thesis (graded 5/5): The Use of Convolutional Neural Networks (CNN) in Intrusion Detection Systems (IDS)"

                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Button type="button" variant="outline" className="w-full" onClick={addItem}>
        <Plus className="h-4 w-4 mr-2" />
        Add Education
      </Button>
    </div>
  );
};
