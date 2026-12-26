import { Download } from "lucide-react";

export default function ResumeButton() {
  return (
    <a href="/Sourav Resume.pdf" download="Sourav_Singh_Resume.pdf" className="nav-resume"
      aria-label="Download resume (PDF)">
      Resume <Download size={17} strokeWidth={2.2} aria-hidden="true" />
    </a>
  );
}
