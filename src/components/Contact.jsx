import ContactForm from "./ContactForm";
import SocialLinks from "./SocialLinks";
import "./contact.css";

function FlightPath() {
  return (
    <svg className="flight" aria-hidden="true" viewBox="0 0 460 154" fill="none">
      <defs>
        <linearGradient id="paper" x1="0" y1="0" x2=".9" y2="1">
          <stop stopColor="#c8fff2"/><stop offset=".48" stopColor="#6cffe1"/><stop offset="1" stopColor="#3e8dff"/>
        </linearGradient>
        <linearGradient id="trail">
          <stop stopColor="#ab8dfd" stopOpacity=".25"/><stop offset="1" stopColor="#51f4cd"/>
        </linearGradient>
      </defs>
      <path d="M5 111c69-9 87-88 149-77s28 94-9 71C104 80 161 34 203 81s73 53 122-1"
        stroke="url(#trail)" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round"/>
      <circle cx="6" cy="111" r="4" fill="#beadff"/>
      <g className="paper-plane">
        <path d="m295 58 120-36-59 107-11-41-50-30Z" fill="#187288"/>
        <path d="m292 54 123-32-75 57Z" fill="url(#paper)"/>
        <path d="m340 79 75-57-58 65-3 38Z" fill="#178299"/>
        <path d="m354 125 4-38 25 15Z" fill="#235070"/>
        <path d="m357 85 58-63-7 104Z" fill="url(#paper)"/>
        <path d="m295 55 118-32-55 62 47 38" stroke="#c9fff9" strokeWidth="1.5" strokeLinejoin="round"/>
      </g>
      <path d="M250 28v18m-9-9h18m177 43v12m-6-6h12" stroke="#8ce1f9" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="portfolio-section">
      <div className="contact-intro">
        <p className="section-label mb-4">Contact</p>
        <h2>Let’s build <br /><em>something.</em></h2>
        <p className="section-copy">
          Have a role in mind or an idea for a project?
          Tell me a little about it and I’ll reply by email.
        </p>
        <p className="contact-status"><span />Open to internships and freelance work</p>
        <FlightPath />
        <SocialLinks />
      </div>
      <ContactForm />
    </section>
  );
}
