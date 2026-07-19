'use client';

import * as React from 'react';
import { AnimatePresence } from 'motion/react';
import {
  ActiveTab,
  AdmissionsFormData,
  COURSES,
  Course,
  DEFAULT_INQUIRIES,
  FACULTY,
  Inquiry,
  InquiryStatus,
  getCourseById
} from '@/lib/site-content';
import { SiteHeader } from '@/components/site/site-header';
import { SiteFooter } from '@/components/site/site-footer';
import { ChatWidget } from '@/components/site/chat-widget';
import { HomeTab } from '@/components/site/tabs/home-tab';
import { ProgramsTab } from '@/components/site/tabs/programs-tab';
import { FacultyTab } from '@/components/site/tabs/faculty-tab';
import { AdmissionsTab } from '@/components/site/tabs/admissions-tab';
import { AdminTab } from '@/components/site/tabs/admin-tab';
import { ChatMessage } from '@/lib/site-content';

export default function App() {
  const [activeTab, setActiveTab] = React.useState<ActiveTab>('home');

  const [programSearch, setProgramSearch] = React.useState('');
  const [programFilter, setProgramFilter] = React.useState<'all' | 'Language' | 'Computer' | 'Academic'>('all');

  const [formData, setFormData] = React.useState<AdmissionsFormData>({
    name: '',
    phone: '',
    email: '',
    course: '',
    timing: '',
    education: '',
    notes: ''
  });
  const [isSubmittingForm, setIsSubmittingForm] = React.useState(false);
  const [formSuccessMessage, setFormSuccessMessage] = React.useState('');

  const [matcherBackground, setMatcherBackground] = React.useState('');
  const [matcherGoal, setMatcherGoal] = React.useState('');
  const [matchedCourses, setMatchedCourses] = React.useState<Course[]>([]);
  const [showMatcherResults, setShowMatcherResults] = React.useState(false);

  const [inquiries, setInquiries] = React.useState<Inquiry[]>([]);
  const [adminSearch, setAdminSearch] = React.useState('');
  const [adminFilterStatus, setAdminFilterStatus] = React.useState<'all' | InquiryStatus>('all');
  const [selectedInquiry, setSelectedInquiry] = React.useState<Inquiry | null>(null);
  const [newCounselorNote, setNewCounselorNote] = React.useState('');

  const [isChatOpen, setIsChatOpen] = React.useState(false);
  const [chatMessages, setChatMessages] = React.useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        'Namaste! Welcome to Famous Star Academy. I am StarCoach, your digital academic advisor. Ask me anything about our classes, visa success rates, batch times, or courses.'
    }
  ]);
  const [chatInput, setChatInput] = React.useState('');
  const [isChatLoading, setIsChatLoading] = React.useState(false);
  const chatBottomRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const saved = localStorage.getItem('famous_star_inquiries');
    let nextInquiries = DEFAULT_INQUIRIES;

    if (saved) {
      try {
        nextInquiries = JSON.parse(saved) as Inquiry[];
      } catch {
        nextInquiries = DEFAULT_INQUIRIES;
      }
    } else {
      localStorage.setItem('famous_star_inquiries', JSON.stringify(DEFAULT_INQUIRIES));
    }

    const timer = window.setTimeout(() => {
      setInquiries(nextInquiries);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isChatOpen]);

  const saveInquiries = (updated: Inquiry[]) => {
    setInquiries(updated);
    localStorage.setItem('famous_star_inquiries', JSON.stringify(updated));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.course) {
      alert('Please fill in your Name, Phone Number, and select a Course!');
      return;
    }

    setIsSubmittingForm(true);

    setTimeout(() => {
      const newInquiry: Inquiry = {
        id: `inq-${Date.now()}`,
        name: formData.name,
        phone: formData.phone,
        email: formData.email || 'N/A',
        course: formData.course,
        timing: formData.timing || 'Flexible',
        education: formData.education || 'N/A',
        notes: formData.notes,
        status: 'Pending',
        date: new Date().toISOString().split('T')[0],
        counselorNotes: 'Submitted via Web Inquiry Form.'
      };

      const updated = [newInquiry, ...inquiries];
      saveInquiries(updated);
      setIsSubmittingForm(false);
      setFormSuccessMessage(
        `Thank you, ${formData.name}! Your inquiry for "${getCourseById(formData.course)?.name || formData.course}" has been received.`
      );
      setFormData({
        name: '',
        phone: '',
        email: '',
        course: '',
        timing: '',
        education: '',
        notes: ''
      });
    }, 1200);
  };

  const handleFindCourses = () => {
    if (!matcherBackground || !matcherGoal) {
      alert('Please select both your academic background and your primary goal!');
      return;
    }

    let matches: Course[] = [];

    if (matcherGoal === 'korea') {
      matches = COURSES.filter((course) => course.id === 'eps-topik');
    } else if (matcherGoal === 'japan') {
      matches = COURSES.filter((course) => course.id === 'japanese-language');
    } else if (matcherGoal === 'global') {
      matches = COURSES.filter((course) => course.id === 'ielts-pte');
    } else if (matcherGoal === 'web') {
      matches = COURSES.filter((course) => course.id === 'web-dev');
    } else if (matcherGoal === 'design') {
      matches = COURSES.filter((course) => course.id === 'graphic-design' || course.id === 'web-dev');
    } else if (matcherGoal === 'accounting') {
      matches = COURSES.filter((course) => course.id === 'tally-accounting');
    } else if (matcherGoal === 'college_prep') {
      matches = COURSES.filter((course) => course.id === 'bridge-course');
    } else if (matcherBackground === 'see') {
      matches = COURSES.filter((course) => course.id === 'bridge-course' || course.id === 'web-dev' || course.id === 'graphic-design');
    } else if (matcherBackground === 'twelve' || matcherBackground === 'bachelors') {
      matches = COURSES.filter((course) => course.id === 'ielts-pte' || course.id === 'japanese-language' || course.id === 'web-dev');
    } else {
      matches = COURSES.filter((course) => course.category === 'Language');
    }

    if (matches.length === 0) {
      matches = [COURSES[0], COURSES[2]];
    }

    setMatchedCourses(matches);
    setShowMatcherResults(true);
  };

  const startInquiryForCourse = (courseId: string) => {
    setFormData((prev) => ({
      ...prev,
      course: courseId,
      timing: getCourseById(courseId)?.timings[0] || ''
    }));
    setActiveTab('admissions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChatSend = async (customText?: string) => {
    const textToSend = customText || chatInput;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = { role: 'user', content: textToSend };
    setChatMessages((prev) => [...prev, userMsg]);
    if (!customText) setChatInput('');
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...chatMessages, userMsg] })
      });

      if (!response.ok) throw new Error('API server issue');

      const data = (await response.json()) as { content: string };
      setChatMessages((prev) => [...prev, { role: 'assistant', content: data.content }]);
    } catch (error) {
      console.error(error);
      setChatMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Thanks for your question. Please use the admissions form or call +977-25-580123 for direct support.'
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const filteredCourses = React.useMemo(() => {
    return COURSES.filter((course) => {
      const query = programSearch.toLowerCase();
      const matchesSearch =
        course.name.toLowerCase().includes(query) ||
        course.instructor.toLowerCase().includes(query) ||
        course.syllabus.some((item) => item.toLowerCase().includes(query));
      const matchesCategory = programFilter === 'all' || course.category === programFilter;
      return matchesSearch && matchesCategory;
    });
  }, [programSearch, programFilter]);

  const filteredInquiries = React.useMemo(() => {
    return inquiries.filter((inq) => {
      const query = adminSearch.toLowerCase();
      const matchesSearch =
        inq.name.toLowerCase().includes(query) || inq.phone.includes(adminSearch) || inq.notes.toLowerCase().includes(query);
      const matchesStatus = adminFilterStatus === 'all' || inq.status === adminFilterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [inquiries, adminSearch, adminFilterStatus]);

  const updateInquiryStatus = (id: string, newStatus: InquiryStatus) => {
    const updated = inquiries.map((inq) => (inq.id === id ? { ...inq, status: newStatus } : inq));
    saveInquiries(updated);
    if (selectedInquiry?.id === id) {
      setSelectedInquiry((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  const addCounselorNote = (id: string) => {
    if (!newCounselorNote.trim()) return;

    const updated = inquiries.map((inq) => {
      if (inq.id !== id) return inq;

      const stamp = new Date().toISOString().split('T')[0];
      return {
        ...inq,
        counselorNotes: inq.counselorNotes ? `${inq.counselorNotes}\n[${stamp}]: ${newCounselorNote}` : `[${stamp}]: ${newCounselorNote}`
      };
    });

    saveInquiries(updated);
    setSelectedInquiry(updated.find((inq) => inq.id === id) || null);
    setNewCounselorNote('');
  };

  const deleteInquiry = (id: string) => {
    if (confirm('Are you sure you want to delete this inquiry record?')) {
      saveInquiries(inquiries.filter((inq) => inq.id !== id));
      setSelectedInquiry(null);
    }
  };

  const resetInquiriesToDefault = () => {
    if (confirm('This will restore the demo inquiry records. Proceed?')) {
      saveInquiries(DEFAULT_INQUIRIES);
      setSelectedInquiry(null);
    }
  };

  const simulateInquiry = () => {
    const names = ['Binod Adhikari', 'Sita Limbu', 'Anil Gurung', 'Pooja Thapa'];
    const courses = ['eps-topik', 'japanese-language', 'ielts-pte', 'web-dev'];
    const randName = names[Math.floor(Math.random() * names.length)];
    const selectedCourse = courses[Math.floor(Math.random() * courses.length)];

    const mockInq: Inquiry = {
      id: `mock-${Date.now()}`,
      name: randName,
      phone: `980${Math.floor(Math.random() * 9000000 + 1000000)}`,
      email: `${randName.toLowerCase().replace(' ', '')}@gmail.com`,
      course: selectedCourse,
      timing: getCourseById(selectedCourse)?.timings[0] || 'Flexible',
      education: 'Plus Two (Completed)',
      notes: 'Simulated inquiry to demonstrate live workflow.',
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
      counselorNotes: 'Generated via Demo Simulator.'
    };

    saveInquiries([mockInq, ...inquiries]);
  };

  return (
    <div id="school-website-root" className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
      <SiteHeader activeTab={activeTab} onTabChange={setActiveTab} />

      <main id="main-content-layout" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <HomeTab
              onTabChange={setActiveTab}
              onOpenChat={() => setIsChatOpen(true)}
              matcherBackground={matcherBackground}
              setMatcherBackground={setMatcherBackground}
              matcherGoal={matcherGoal}
              setMatcherGoal={setMatcherGoal}
              showMatcherResults={showMatcherResults}
              matchedCourses={matchedCourses}
              onFindCourses={handleFindCourses}
              onCloseMatcher={() => setShowMatcherResults(false)}
              onStartInquiryForCourse={startInquiryForCourse}
            />
          )}

          {activeTab === 'programs' && (
            <ProgramsTab
              courses={filteredCourses}
              search={programSearch}
              setSearch={setProgramSearch}
              filter={programFilter}
              setFilter={setProgramFilter}
              onClear={() => {
                setProgramSearch('');
                setProgramFilter('all');
              }}
              onStartInquiryForCourse={startInquiryForCourse}
            />
          )}

          {activeTab === 'faculty' && <FacultyTab faculty={FACULTY} />}

          {activeTab === 'admissions' && (
            <AdmissionsTab
              courses={COURSES}
              formData={formData}
              setFormData={setFormData}
              isSubmitting={isSubmittingForm}
              successMessage={formSuccessMessage}
              onSubmit={handleFormSubmit}
              onClearSuccess={() => setFormSuccessMessage('')}
            />
          )}

          {activeTab === 'admin' && (
            <AdminTab
              inquiries={inquiries}
              filteredInquiries={filteredInquiries}
              search={adminSearch}
              setSearch={setAdminSearch}
              statusFilter={adminFilterStatus}
              setStatusFilter={setAdminFilterStatus}
              selectedInquiry={selectedInquiry}
              setSelectedInquiry={setSelectedInquiry}
              newCounselorNote={newCounselorNote}
              setNewCounselorNote={setNewCounselorNote}
              onUpdateStatus={updateInquiryStatus}
              onAddCounselorNote={addCounselorNote}
              onDeleteInquiry={deleteInquiry}
              onResetInquiries={resetInquiriesToDefault}
              onSimulateInquiry={simulateInquiry}
            />
          )}
        </AnimatePresence>
      </main>

      <SiteFooter onTabChange={setActiveTab} />

      <ChatWidget
        isOpen={isChatOpen}
        onOpenChange={setIsChatOpen}
        messages={chatMessages}
        inputValue={chatInput}
        onInputChange={setChatInput}
        onSend={handleChatSend}
        loading={isChatLoading}
        bottomRef={chatBottomRef}
      />
    </div>
  );
}
