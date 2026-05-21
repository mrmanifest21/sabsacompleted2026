import { useState, useCallback } from 'react';
import {
  X,
  ChevronRight,
  ChevronLeft,
  Check,
  ClipboardCheck,
  Baby,
  Brain,
  HeartPulse,
  School,
  Users,
  Accessibility,
  Sparkles,
  PhoneCall,
} from 'lucide-react';

interface QuizProps {
  isOpen: boolean;
  onClose: () => void;
}

const concerns = [
  { icon: Brain, label: 'Attention & Focus', id: 'attention' },
  { icon: HeartPulse, label: 'Anxiety & Mood', id: 'anxiety' },
  { icon: School, label: 'Learning & Academic', id: 'academic' },
  { icon: Users, label: 'Social Skills', id: 'social' },
  { icon: Sparkles, label: 'Behaviour', id: 'behaviour' },
  { icon: Accessibility, label: 'Balance & Coordination', id: 'coordination' },
  { icon: Baby, label: 'Sensory Processing', id: 'sensory' },
  { icon: Brain, label: 'Executive Functioning', id: 'executive' },
];

const ageGroups = [
  { label: '4-7 years', value: '4-7' },
  { label: '8-12 years', value: '8-12' },
  { label: '13-17 years', value: '13-17' },
  { label: '18+ years', value: '18+' },
  { label: '65+ years', value: '65+' },
];

const symptoms = [
  'Easily distracted or trouble staying on task',
  'Difficulty following multi-step instructions',
  'Struggles with reading or writing',
  'Avoids social interaction or group activities',
  'Frequent meltdowns or emotional outbursts',
  'Clumsy or poor balance',
  'Difficulty sleeping or resting',
  'Low self-esteem or confidence',
  'Trouble transitioning between activities',
  'Over-sensitive to sounds, textures, or lights',
];

export default function AssessmentQuiz({ isOpen, onClose }: QuizProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    age: '',
    selectedConcerns: [] as string[],
    selectedSymptoms: [] as string[],
    name: '',
    phone: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleConcern = useCallback((id: string) => {
    setAnswers((prev) => ({
      ...prev,
      selectedConcerns: prev.selectedConcerns.includes(id)
        ? prev.selectedConcerns.filter((c) => c !== id)
        : [...prev.selectedConcerns, id],
    }));
  }, []);

  const toggleSymptom = useCallback((symptom: string) => {
    setAnswers((prev) => ({
      ...prev,
      selectedSymptoms: prev.selectedSymptoms.includes(symptom)
        ? prev.selectedSymptoms.filter((s) => s !== symptom)
        : [...prev.selectedSymptoms, symptom],
    }));
  }, []);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const reset = useCallback(() => {
    setStep(0);
    setAnswers({ age: '', selectedConcerns: [], selectedSymptoms: [], name: '', phone: '' });
    setSubmitted(false);
    onClose();
  }, [onClose]);

  if (!isOpen) return null;

  const totalSteps = 5;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-[560px] max-h-[90vh] overflow-y-auto glass-card border border-[rgba(255,255,255,0.12)] rounded-3xl shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[rgba(10,22,40,0.95)] border-b border-[rgba(255,255,255,0.08)] rounded-t-3xl">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-[#06B6D4]" />
            <span className="font-semibold text-white text-sm">SABSA Assessment</span>
          </div>
          <div className="flex items-center gap-3">
            {/* Progress dots */}
            <div className="flex gap-1.5">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i <= step ? 'bg-[#06B6D4] w-4' : 'bg-[rgba(255,255,255,0.2)]'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={reset}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[rgba(255,255,255,0.1)] transition-colors"
            >
              <X className="w-5 h-5 text-[rgba(255,255,255,0.6)]" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {submitted ? (
            /* Results / Thank You */
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-[rgba(6,182,212,0.1)] border-2 border-[#06B6D4] flex items-center justify-center mx-auto mb-5">
                <Check className="w-8 h-8 text-[#06B6D4]" />
              </div>
              <h3 className="font-bold text-2xl text-white mb-2">
                Assessment Complete
              </h3>
              <p className="text-[rgba(255,255,255,0.7)] mb-2">
                Thank you, {answers.name || 'there'}. Based on your responses, SABSA
                can support your journey.
              </p>
              {answers.selectedConcerns.length > 0 && (
                <div className="mt-4 text-left glass-card p-4 rounded-xl">
                  <p className="text-[#06B6D4] font-medium text-sm mb-2">
                    Areas we can help with:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {answers.selectedConcerns.map((c) => {
                      const concern = concerns.find((cn) => cn.id === c);
                      return (
                        <span
                          key={c}
                          className="px-3 py-1 rounded-full bg-[rgba(6,182,212,0.1)] border border-[rgba(6,182,212,0.3)] text-[#06B6D4] text-xs font-medium"
                        >
                          {concern?.label || c}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
              <p className="text-[rgba(255,255,255,0.7)] mt-5 text-sm">
                A SABSA specialist will contact you within 24 hours via WhatsApp or email at{' '}
                <a href="mailto:info@brainsensory.co.za" className="text-[#06B6D4] hover:underline">
                  info@brainsensory.co.za
                </a>{' '}
                to discuss your personalised program.
              </p>
              <a
                href="https://wa.me/27685707475"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 bg-[#E63946] text-white font-semibold text-sm rounded-full px-6 py-3 hover:brightness-110 transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                WhatsApp Us Now
              </a>
            </div>
          ) : (
            <>
              {/* Step 0: Intro */}
              {step === 0 && (
                <div className="text-center">
                  <h2 className="font-bold text-2xl md:text-3xl text-white mb-3">
                    Is SABSA Right for You or Your Child?
                  </h2>
                  <p className="text-[rgba(255,255,255,0.7)] mb-6 leading-relaxed">
                    Take our quick assessment to find out. In just a few minutes, you will get
                    personalised insight into challenges you may be noticing — and how they
                    could connect to what is happening in the brain.
                  </p>
                  <div className="space-y-3 text-left glass-card p-5 rounded-xl mb-6">
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#06B6D4] flex-shrink-0 mt-0.5" />
                      <span className="text-[rgba(255,255,255,0.8)] text-sm">
                        Takes only a few minutes
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#06B6D4] flex-shrink-0 mt-0.5" />
                      <span className="text-[rgba(255,255,255,0.8)] text-sm">
                        Confidential and secure — your answers are never shared
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#06B6D4] flex-shrink-0 mt-0.5" />
                      <span className="text-[rgba(255,255,255,0.8)] text-sm">
                        Immediate insight with clear next steps
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1: Age */}
              {step === 1 && (
                <div>
                  <h2 className="font-bold text-xl md:text-2xl text-white mb-2">
                    What is the age group?
                  </h2>
                  <p className="text-[rgba(255,255,255,0.6)] text-sm mb-6">
                    This helps us tailor the assessment to the right developmental stage.
                  </p>
                  <div className="grid grid-cols-1 gap-3">
                    {ageGroups.map((age) => (
                      <button
                        key={age.value}
                        onClick={() => setAnswers((p) => ({ ...p, age: age.value }))}
                        className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                          answers.age === age.value
                            ? 'border-[#06B6D4] bg-[rgba(6,182,212,0.1)]'
                            : 'border-[rgba(255,255,255,0.1)] bg-[rgba(10,22,40,0.4)] hover:border-[rgba(255,255,255,0.2)]'
                        }`}
                      >
                        <span className="text-white font-medium">{age.label}</span>
                        {answers.age === age.value && (
                          <Check className="w-5 h-5 text-[#06B6D4]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Concerns */}
              {step === 2 && (
                <div>
                  <h2 className="font-bold text-xl md:text-2xl text-white mb-2">
                    What are your primary concerns?
                  </h2>
                  <p className="text-[rgba(255,255,255,0.6)] text-sm mb-6">
                    Select all that apply. These help us understand which brain-body systems
                    to focus on.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {concerns.map((concern) => {
                      const Icon = concern.icon;
                      const isSelected = answers.selectedConcerns.includes(concern.id);
                      return (
                        <button
                          key={concern.id}
                          onClick={() => toggleConcern(concern.id)}
                          className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-300 text-left ${
                            isSelected
                              ? 'border-[#06B6D4] bg-[rgba(6,182,212,0.1)]'
                              : 'border-[rgba(255,255,255,0.1)] bg-[rgba(10,22,40,0.4)] hover:border-[rgba(255,255,255,0.2)]'
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 flex-shrink-0 ${
                              isSelected ? 'text-[#06B6D4]' : 'text-[rgba(255,255,255,0.5)]'
                            }`}
                          />
                          <span className="text-white text-sm">{concern.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 3: Symptoms */}
              {step === 3 && (
                <div>
                  <h2 className="font-bold text-xl md:text-2xl text-white mb-2">
                    Which symptoms have you noticed?
                  </h2>
                  <p className="text-[rgba(255,255,255,0.6)] text-sm mb-6">
                    Select all that describe what you or your child experiences regularly.
                  </p>
                  <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                    {symptoms.map((symptom) => {
                      const isSelected = answers.selectedSymptoms.includes(symptom);
                      return (
                        <button
                          key={symptom}
                          onClick={() => toggleSymptom(symptom)}
                          className={`w-full flex items-center gap-3 p-3.5 rounded-xl border transition-all duration-300 text-left ${
                            isSelected
                              ? 'border-[#06B6D4] bg-[rgba(6,182,212,0.1)]'
                              : 'border-[rgba(255,255,255,0.1)] bg-[rgba(10,22,40,0.4)] hover:border-[rgba(255,255,255,0.2)]'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded border flex-shrink-0 flex items-center justify-center transition-all ${
                              isSelected
                                ? 'bg-[#06B6D4] border-[#06B6D4]'
                                : 'border-[rgba(255,255,255,0.3)]'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                          </div>
                          <span className="text-[rgba(255,255,255,0.85)] text-sm">
                            {symptom}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 4: Contact */}
              {step === 4 && (
                <div>
                  <h2 className="font-bold text-xl md:text-2xl text-white mb-2">
                    Almost done!
                  </h2>
                  <p className="text-[rgba(255,255,255,0.6)] text-sm mb-6">
                    Leave your details and a SABSA specialist will contact you within 24
                    hours with a personalised plan.
                  </p>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-[rgba(255,255,255,0.6)] mb-1.5">
                        Name (optional)
                      </label>
                      <input
                        type="text"
                        value={answers.name}
                        onChange={(e) =>
                          setAnswers((p) => ({ ...p, name: e.target.value }))
                        }
                        placeholder="Your name"
                        className="w-full bg-[rgba(10,22,40,0.6)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white placeholder-[rgba(255,255,255,0.4)] focus:border-[#06B6D4] focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[rgba(255,255,255,0.6)] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        value={answers.phone}
                        onChange={(e) =>
                          setAnswers((p) => ({ ...p, phone: e.target.value }))
                        }
                        placeholder="+27 ..."
                        className="w-full bg-[rgba(10,22,40,0.6)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white placeholder-[rgba(255,255,255,0.4)] focus:border-[#06B6D4] focus:outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex items-center justify-between mt-8">
                {step > 0 ? (
                  <button
                    onClick={() => setStep((s) => s - 1)}
                    className="flex items-center gap-1 text-[rgba(255,255,255,0.6)] hover:text-white transition-colors text-sm"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step === 0 ? (
                  <button
                    onClick={() => setStep(1)}
                    className="flex items-center gap-2 bg-[#2563EB] text-white font-semibold text-sm rounded-full px-6 py-3 hover:brightness-110 transition-all"
                  >
                    Get Started
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : step === 4 ? (
                  <button
                    onClick={handleSubmit}
                    disabled={!answers.phone}
                    className={`flex items-center gap-2 font-semibold text-sm rounded-full px-6 py-3 transition-all ${
                      answers.phone
                        ? 'bg-[#06B6D4] text-white hover:brightness-110'
                        : 'bg-[rgba(255,255,255,0.1)] text-[rgba(255,255,255,0.4)] cursor-not-allowed'
                    }`}
                  >
                    Submit Assessment
                    <Check className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setStep((s) => s + 1)}
                    className="flex items-center gap-2 bg-[#2563EB] text-white font-semibold text-sm rounded-full px-6 py-3 hover:brightness-110 transition-all"
                  >
                    Continue
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
