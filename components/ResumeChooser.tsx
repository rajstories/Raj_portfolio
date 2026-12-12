import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { BrainCircuit, Code2, Database, Download, FileText, X } from 'lucide-react';

const RESUMES = [
  {
    title: 'Backend / Software Engineer',
    description: 'Backend systems, APIs, cloud infrastructure, and software engineering.',
    href: '/resumes/backend-software-engineer.pdf',
    filename: 'Raj_backend - 23_CS_331 RAJ.pdf',
    icon: Code2,
  },
  {
    title: 'AI / ML / Gen AI / Applied AI',
    description: 'AI engineering, LLMs, RAG, and intelligent agent workflows.',
    href: '/resumes/data-ai.pdf',
    filename: 'Raj_DATA&AI.pdf',
    icon: BrainCircuit,
  },
  {
    title: 'Data Science / ML Engineer',
    description: 'Predictive modeling, machine learning, and model evaluation.',
    href: '/resumes/data-science-ml.pdf',
    filename: 'Raj_ML.pdf',
    icon: Database,
  },
];

export default function ResumeChooser({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      className="resume-chooser"
      aria-labelledby="resume-chooser-title"
      aria-describedby="resume-chooser-description"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
      }}
    >
      <button className="resume-chooser__close" type="button" onClick={onClose} aria-label="Close resume chooser" autoFocus>
        <X aria-hidden="true" />
      </button>
      <div className="resume-chooser__heading-icon"><FileText aria-hidden="true" /></div>
      <p className="resume-chooser__eyebrow">Resume library</p>
      <h2 id="resume-chooser-title">Choose a resume</h2>
      <p id="resume-chooser-description">Select the role that matches your opportunity. Each option downloads a PDF.</p>
      <div className="resume-chooser__options">
        {RESUMES.map(({ title, description, href, filename, icon: Icon }) => (
          <a key={href} className="resume-chooser__option" href={href} download={filename}>
            <span className="resume-chooser__option-icon"><Icon aria-hidden="true" /></span>
            <span className="resume-chooser__option-copy"><strong>{title}</strong><span>{description}</span><small>Download PDF</small></span>
            <Download className="resume-chooser__download" aria-hidden="true" />
          </a>
        ))}
      </div>
    </dialog>,
    document.body,
  );
}
