import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Plus, X } from 'lucide-react';
import { ExperienceItem } from '@/lib/api';

interface ExperienceSectionProps {
  data: ExperienceItem[];
  onChange: (data: ExperienceItem[]) => void;
}

export const ExperienceSection = ({ data, onChange }: ExperienceSectionProps) => {
  const addItem = () => {
    onChange([
      ...data,
      {
        id: Date.now().toString(),
        name: '',
        description: '',
        skills: [],
      },
    ]);
  };

  const removeItem = (id: string) => {
    onChange(data.filter((item) => item.id !== id));
  };

  const updateItem = (id: string, field: keyof ExperienceItem, value: any) => {
    onChange(
      data.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Work Experience</h3>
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

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Position/Role</Label>
                <Input
                  value={item.name}
                  onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                  placeholder="Software Developer (Freelance)"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>From Date</Label>
                  <Input
                    value={item.fromDate || ''}
                    onChange={(e) => updateItem(item.id, 'fromDate', e.target.value)}
                    placeholder="Apr 2025"
                  />
                </div>
                <div className="space-y-2">
                  <Label>To Date</Label>
                  <Input
                    value={item.toDate || ''}
                    onChange={(e) => updateItem(item.id, 'toDate', e.target.value)}
                    placeholder="Present"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={item.description}
                  onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                  placeholder="Built a Bussiness website using React for a client.
                  Built a smart home automation system for a client using Home Assistant and YAML."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>Skills Developed</Label>
                <Input
                  value={item.skills}
                  onChange={(e) =>
                    updateItem(
                      item.id,
                      'skills',
                      e.target.value
                    )
                  }
                  placeholder="React, TailwindCSS, Home Assistant, Client Collaboration"
                />
              </div>

              <div className="space-y-2">
                <Label>Link (optional)</Label>
                <Input
                  value={item.link || ''}
                  onChange={(e) => updateItem(item.id, 'link', e.target.value)}
                  placeholder="https://company.com"
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Button type="button" variant="outline" className="w-full" onClick={addItem}>
        <Plus className="h-4 w-4 mr-2" />
        Add Work Experience
      </Button>
    </div>
  );
};
