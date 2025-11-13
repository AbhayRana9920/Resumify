import {forwardRef, useEffect, useRef, useState} from 'react';
import {CVData} from '@/lib/api';
import {Mail, Phone, MapPin, Linkedin, Github, Globe, AlertTriangle} from 'lucide-react';
import {Badge} from '@/components/ui/badge';

interface CVPreviewProps {
    cvData: CVData;
}

export const CVPreview = forwardRef<HTMLDivElement, CVPreviewProps>(
    ({cvData}, ref) => {
        const {personalInfo, summary, education, projects, experience, skills} = cvData;
        const contentRef = useRef<HTMLDivElement>(null);
        const [isOverflowing, setIsOverflowing] = useState(false);

        useEffect(() => {
            if (contentRef.current) {
                const pageHeight = 297 * 3.7795275591; // 297mm to pixels (A4 height)
                const contentHeight = contentRef.current.scrollHeight;
                setIsOverflowing(contentHeight > pageHeight);
            }
        }, [cvData]);

        return (
            <div className="relative">
                {isOverflowing && (
                    <div
                        className="sticky top-0 z-10 bg-yellow-50 border border-yellow-200 rounded-md p-3 mb-4 flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-yellow-600"/>
                        <span className="text-sm text-yellow-800">
              Your CV content exceeds one page. Consider reducing content or font sizes.
            </span>
                    </div>
                )}

                <div
                    ref={ref}
                    className="w-full bg-white text-gray-900"
                    style={{minHeight: '297mm', maxWidth: '210mm', margin: '0 auto'}}
                >
                    <div ref={contentRef} className="p-6">
                        {/* Header without Profile Image */}
                        <div className="mb-4">
                            <h1 className="text-2xl font-bold text-gray-900 mb-1">
                                {personalInfo.name || 'Your Name'}
                            </h1>
                            <p className="text-base text-gray-600 mb-2">
                                {personalInfo.title || 'Professional Title'}
                            </p>

                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-gray-600">
                                {personalInfo.CVemail && (
                                    <div className="flex items-center gap-1">
                                        <Mail className="h-2.5 w-2.5 flex-shrink-0"/>
                                        <span className="truncate">{personalInfo.CVemail}</span>
                                    </div>
                                )}
                                {personalInfo.phone && (
                                    <div className="flex items-center gap-1">
                                        <Phone className="h-2.5 w-2.5 flex-shrink-0"/>
                                        <span>{personalInfo.phone}</span>
                                    </div>
                                )}
                                {personalInfo.location && (
                                    <div className="flex items-center gap-1">
                                        <MapPin className="h-2.5 w-2.5 flex-shrink-0"/>
                                        <span>{personalInfo.location}</span>
                                    </div>
                                )}
                                {personalInfo.linkedin && (
                                    <div className="flex items-center gap-1">
                                        <Linkedin className="h-2.5 w-2.5 flex-shrink-0"/>
                                        <span className="truncate text-blue-600">{personalInfo.linkedin}</span>
                                    </div>
                                )}
                                {personalInfo.github && (
                                    <div className="flex items-center gap-1">
                                        <Github className="h-2.5 w-2.5 flex-shrink-0"/>
                                        <span className="truncate text-blue-600">{personalInfo.github}</span>
                                    </div>
                                )}
                                {personalInfo.website && (
                                    <div className="flex items-center gap-1">
                                        <Globe className="h-2.5 w-2.5 flex-shrink-0"/>
                                        <span className="truncate text-blue-600">{personalInfo.website}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Summary */}
                        {summary && (
                            <div className="mb-3">
                                <h2 className="text-sm font-bold text-gray-900 mb-1 pb-0.5 border-b border-blue-600">
                                    Summary
                                </h2>
                                <p className="text-[11px] text-gray-700 leading-relaxed">{summary}</p>
                            </div>
                        )}

                        {/* Education */}
                        {education.length > 0 && (
                            <div className="mb-3">
                                <h2 className="text-sm font-bold text-gray-900 mb-1 pb-0.5 border-b border-blue-600">
                                    Education
                                </h2>
                                <div className="space-y-2">
                                    {education.map((edu) => (
                                        <div key={edu.id}>
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="font-semibold text-[11px] text-gray-900">{edu.degree}</p>
                                                    <p className="text-[10px] text-gray-700">{edu.institution}</p>
                                                </div>
                                                <p className="text-[10px] text-gray-600 whitespace-nowrap ml-2">
                                                    {edu.fromDate} - {edu.toDate}
                                                </p>
                                            </div>
                                            {(edu.gpa || edu.description) && (
                                                <div className="text-[10px] text-gray-600 mt-0.5">
                                                    {edu.gpa && <p>GPA: {edu.gpa}</p>}
                                                    {edu.description && (
                                                        <ul className="list-disc list-inside space-y-0.5">
                                                            {edu.description.split('\n').map(
                                                                (line, idx) => line.trim() &&
                                                                    <li key={idx}>{line.trim()}</li>
                                                            )}
                                                        </ul>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Projects */}
                        {projects.length > 0 && (
                            <div className="mb-3">
                                <h2 className="text-sm font-bold text-gray-900 mb-1 pb-0.5 border-b border-blue-600">
                                    Projects
                                </h2>
                                <div className="space-y-2">
                                    {projects.map((project) => (
                                        <div key={project.id}>
                                            <div className="flex justify-between items-start gap-2">
                                                <p className="font-semibold text-[11px] text-gray-900">{project.title}</p>
                                                {project.link && (
                                                    <a
                                                        href={project.link}
                                                        className="text-[9px] text-blue-600 truncate max-w-[120px] flex-shrink-0"
                                                    >
                                                        {project.link}
                                                    </a>
                                                )}
                                            </div>
                                            <p className="text-[10px] text-gray-700 mt-0.5">{project.description}</p>
                                            {project.techStack && (
                                                <p className="text-[9px] text-gray-600 mt-0.5">
                                                    <span
                                                        className="font-semibold">Tech Stack:</span> {project.techStack}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Work Experience */}
                        {experience.length > 0 && (
                            <div className="mb-3">
                                <h2 className="text-sm font-bold text-gray-900 mb-1 pb-0.5 border-b border-blue-600">
                                    Work Experience
                                </h2>
                                <div className="space-y-2">
                                    {experience.map((exp) => (
                                        <div key={exp.id}>
                                            <div className="flex justify-between items-start gap-2">
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-semibold text-[11px] text-gray-900">{exp.name}</p>
                                                    {(exp.fromDate || exp.toDate) && (
                                                        <p className="text-[9px] text-gray-600">
                                                            {exp.fromDate} - {exp.toDate}
                                                        </p>
                                                    )}
                                                </div>
                                                {exp.link && (
                                                    <a
                                                        href={exp.link}
                                                        className="text-[9px] text-blue-600 truncate max-w-[120px] flex-shrink-0"
                                                    >
                                                        {exp.link}
                                                    </a>
                                                )}
                                            </div>
                                            <p className="text-[10px] text-gray-700 mt-0.5">{exp.description}</p>
                                            {exp.skills && (
                                                <p className="text-[9px] text-gray-600 mt-0.5">
                                                    <span className="font-semibold">Skills Developed:</span> {exp.skills}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Skills */}
                        {skills.length > 0 && (
                            <div className="mb-3">
                                <h2 className="text-sm font-bold text-gray-900 mb-1 pb-0.5 border-b border-blue-600">
                                    Skills
                                </h2>
                                <div className="space-y-1">
                                    {skills.map((category) => (
                                        <div key={category.id} className="flex gap-2">
                                            <p className="font-semibold text-[10px] text-gray-900 min-w-[80px] flex-shrink-0">
                                                {category.category}:
                                            </p>
                                            <p className="text-[10px] text-gray-700 flex-1">
                                                {category.skills}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }
);

CVPreview.displayName = 'CVPreview';
