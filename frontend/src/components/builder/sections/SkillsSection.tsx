import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Plus, X } from 'lucide-react';
import { SkillCategory } from '@/lib/api';

interface SkillsSectionProps {
  data: SkillCategory[];
  onChange: (data: SkillCategory[]) => void;
}

export const SkillsSection = ({ data, onChange }: SkillsSectionProps) => {


    const addItem = () => {
    onChange([
      ...data,
      {
        id: Date.now().toString(),
        category: '',
        skills: [],
      },
    ]);
  };

  const removeItem = (id: string) => {
    onChange(data.filter((item) => item.id !== id));
  };

  const updateItem = (id: string, field: keyof SkillCategory, value: any) => {
    onChange(
      data.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Skills</h3>
        <Button type="button" variant="outline" size="sm" onClick={addItem}>
          <Plus className="h-4 w-4 mr-1" />
          Add Category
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
                <Label>Category</Label>
                <Input
                  value={item.category}
                  onChange={(e) => updateItem(item.id, 'category', e.target.value)}
                  placeholder="Programming Languages"
                />
              </div>

              <div className="space-y-2">
                <Label>Skills</Label>
                <Input
                  value={item.skills || ''}
                  onChange={(e) =>
                    updateItem(item.id, 'skills', e.target.value)
                  }
                  placeholder="e.g. JavaScript, Python, React"
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Button type="button" variant="outline" className="w-full" onClick={addItem}>
        <Plus className="h-4 w-4 mr-2" />
        Add Skill Category
      </Button>
    </div>
  );
};
