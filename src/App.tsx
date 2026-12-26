import { useCallback, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { InquiryModal } from './components/InquiryModal';
import { Navbar } from './components/Navbar';
import { ServicesAndProcess } from './components/ServicesAndProcess';
import { WorkSection } from './components/WorkSection';
import { PROJECTS, type PortfolioProject } from './data/portfolio';

export default function App() {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [modalProjectList, setModalProjectList] = useState<PortfolioProject[]>(PROJECTS);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState('AI Web App');
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const handleNotify = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const handleSelectProject = useCallback(
    (project: PortfolioProject, visibleList?: PortfolioProject[]) => {
      if (visibleList) {
        setModalProjectList(visibleList);
      }
      setActiveProject(project);
    },
    []
  );

  const handleOpenInquiry = useCallback((topic?: string) => {
    if (topic) setInquiryTopic(topic);
    setInquiryOpen(true);
  }, []);

  const handleInquireFromCaseStudy = useCallback((scopeLabel: string) => {
    setActiveProject(null);
    setInquiryTopic(scopeLabel);
    setInquiryOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#e9eae8] text-[#2b2f1e]">
      <Navbar onOpenInquiry={handleOpenInquiry} />

      <main>
        <HeroSection onOpenInquiry={handleOpenInquiry} />
        <WorkSection onSelectProject={handleSelectProject} />
        <AboutSection />
        <ServicesAndProcess onSelectService={handleOpenInquiry} />
      </main>

      <ContactSection onOpenInquiry={handleOpenInquiry} onNotify={handleNotify} />

      <CaseStudyModal
        project={activeProject}
        projectList={modalProjectList}
        onClose={() => setActiveProject(null)}
        onSelectProject={(project) => setActiveProject(project)}
        onInquireSimilar={handleInquireFromCaseStudy}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        preselectedTopic={inquiryTopic}
        onClose={() => setInquiryOpen(false)}
        onNotify={handleNotify}
      />

      {/* Non-intrusive confirmation toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="gloss-pill-active fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border-[#ff4800]/55 px-5 py-2.5 text-xs font-medium text-[#e9eae8] shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_18px_40px_-10px_rgba(0,0,0,0.5)] backdrop-blur-md whitespace-nowrap"
        >
          <span className="relative z-10">{toast}</span>
        </div>
      )}
    </div>
  );
}
