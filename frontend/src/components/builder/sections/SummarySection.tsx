import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface SummarySectionProps {
  data: string;
  onChange: (data: string) => void;
}

export const SummarySection = ({ data, onChange }: SummarySectionProps) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Professional Summary</h3>
      <div className="space-y-2">
        <Label htmlFor="summary">
          Brief overview (2-4 lines)
        </Label>
        <Textarea
          id="summary"
          value={data}
          onChange={(e) => onChange(e.target.value)}
          placeholder="I am currently pursuing a Master’s in Computer Engineering, focusing on software engineering, scalable software systems, and cybersecurity. ..."
          rows={4}
        />
      </div>
    </div>
  );
};
