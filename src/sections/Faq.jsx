import { useState } from 'react';
import { IconChevronDown, IconX } from '@tabler/icons-react';
import { FAQ } from '../data/content.js';
import { Eyebrow, Title } from '../components/ui.jsx';

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section sand" id="faq">
      <div className="container split faq">
        <div className="faq-copy" data-reveal="head"><Eyebrow>FAQ</Eyebrow><Title accent="answered.">Questions,</Title><p>Can’t find your answer? Message us on WhatsApp.</p></div>
        <div data-reveal>
          {FAQ.map(({ q, a }, i) => (
            <div key={q} className="faq-item" data-open={open === i}>
              <h3><button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{q}<span aria-hidden="true"><IconChevronDown size={16} /><IconX size={16} /></span></button></h3>
              <div id={`faq-${i}`} className="faq-answer"><p>{a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
