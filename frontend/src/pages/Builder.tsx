import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FileText, Download, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CVForm } from '@/components/builder/CVForm';
import { CVPreview } from '@/components/builder/CVPreview';
import { useReactToPrint } from 'react-to-print';
import { CVData } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { PersonalInfoSection } from '@/components/builder/sections/PersonalInfoSection';
import isEqual from "lodash.isequal";

/* Builder Page Component
-------------------------------------------------- */
const Builder = () => {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const previewRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const hasInitialized = useRef(false);
  const prevCvData = useRef<CVData | null>(null);

  // default empty template
  const emptyCv: CVData = {
    personalInfo: {
      name: '',
      title: '',
      CVemail: '',
      phone: '',
      location: '',
      linkedin: '',
      github: '',
      website: '',
    },
    summary: '',
    education: [],
    projects: [],
    experience: [],
    skills: [],
  };

  const [cvData, setCvData] = useState<CVData>(emptyCv);

  // load user.cvData when user becomes available (only when user changes)
  useEffect(() => {
    if (!user) return;
    // if backend provided cvData
    if (user.cvData && !isEqual(user.cvData, cvData)) {
      setCvData(user.cvData);
      prevCvData.current = user.cvData;
    } else if (!user.cvData) {
      // prefill with user email/name if no saved cv exists
      setCvData((prev) => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          name: user.name || prev.personalInfo.name,
          CVemail: user.email || prev.personalInfo.CVemail,
        },
      }));
    }
  }, [user]);


  // Autosave only when data actually changed
  useEffect(() => {
    if (!user) return;

    // skip first change caused by loading initial data
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      // if prevCvData wasn't set from user, set it now to snapshot current
      if (!prevCvData.current) prevCvData.current = cvData;
      return;
    }

    // deep compare with previous saved snapshot
    if (isEqual(prevCvData.current, cvData)) return;

    const timeout = setTimeout(async () => {
      try {
        setIsSaving(true);
        // updateUser should return the updated user (or at least not throw)
        await updateUser({ cvData });
        setLastSaved(new Date());
        prevCvData.current = cvData; // update snapshot only on successful save
      } catch (err) {
        console.error('Autosave failed', err);
        toast({
          title: 'Autosave failed',
          description: 'Could not save your CV data',
          variant: 'destructive',
        });
      } finally {
        setIsSaving(false);
      }
    }, 2000); // 2s debounce

    return () => clearTimeout(timeout);
  }, [cvData, user, updateUser, toast]);



  // Save on unmount (navigation away)
  const latestCvRef = useRef(cvData);
  useEffect(() => { latestCvRef.current = cvData; }, [cvData]);

  useEffect(() => {
    return () => {
      if (user) {
        // best-effort save without awaiting
        updateUser({ cvData: latestCvRef.current }).catch(console.error);
      }
    };
  }, [user, updateUser]);

  const handlePrint = useReactToPrint({
    contentRef: previewRef,
    documentTitle: `${cvData.personalInfo.name || 'CV'}_Resume`,
  });

  const handleLogout = () => {
    logout();
    navigate('/');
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
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/settings')}
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrint}
            >
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto p-4 lg:p-6">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Form Panel */}
          <div className="space-y-4">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Build Your CV</h2>
              <CVForm cvData={cvData} setCvData={setCvData} />

              {/*  Autosave Status Indicator */}
              <div className="text-sm text-gray-500 mt-4 text-right">
                {isSaving
                  ? 'Saving changes...'
                  : lastSaved
                  ? `Last saved at ${lastSaved.toLocaleTimeString()}`
                  : 'All changes saved'}
              </div>

            </Card>
          </div>


          {/* Preview Panel */}
          <div className="lg:sticky lg:top-24 h-fit">
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">Preview</h2>
              <div className="bg-white rounded-lg shadow-lg overflow-auto max-h-[calc(100vh-200px)]">
                <CVPreview ref={previewRef} cvData={cvData} />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builder;
