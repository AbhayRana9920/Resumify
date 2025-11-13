import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Textarea} from '@/components/ui/textarea';
import {Label} from '@/components/ui/label';
import {Card} from '@/components/ui/card';
import {Plus, X} from 'lucide-react';
import {ProjectItem} from '@/lib/api';

interface ProjectsSectionProps {
    data: ProjectItem[];
    onChange: (data: ProjectItem[]) => void;
}

export const ProjectsSection = ({data, onChange}: ProjectsSectionProps) => {
    const addItem = () => {
        onChange([
            ...data,
            {
                id: Date.now().toString(),
                title: '',
                description: '',
                techStack: '',
                link: '',
            },
        ]);
    };

    const removeItem = (id: string) => {
        onChange(data.filter((item) => item.id !== id));
    };

    const updateItem = (id: string, field: keyof ProjectItem, value: any) => {
        onChange(
            data.map((item) =>
                item.id === id ? {...item, [field]: value} : item
            )
        );
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Projects</h3>
                <Button type="button" variant="outline" size="sm" onClick={addItem}>
                    <Plus className="h-4 w-4 mr-1"/>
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
                            <X className="h-4 w-4"/>
                        </Button>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Project Title</Label>
                                <Input
                                    value={item.title}
                                    onChange={(e) => updateItem(item.id, 'title', e.target.value)}
                                    placeholder="Training Management System"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Description</Label>
                                <Textarea
                                    value={item.description}
                                    onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                                    placeholder="
                                    Full-stack web app for managing personalized workouts,
                                    logging sessions, and tracking completed workouts and statistics ..."
                                    rows={3}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Tech Stack</Label>
                                <Input
                                    value={item.techStack || ''}
                                    onChange={(e) =>
                                        updateItem(item.id, 'techStack', e.target.value)
                                    }
                                    placeholder="React, Node.js, MongoDB, Express"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Link (optional)</Label>
                                <Input
                                    value={item.link || ''}
                                    onChange={(e) => updateItem(item.id, 'link', e.target.value)}
                                    placeholder="https://github.com/..."
                                />
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <Button type="button" variant="outline" className="w-full" onClick={addItem}>
                <Plus className="h-4 w-4 mr-2"/>
                Add Project
            </Button>
        </div>
    );
};
