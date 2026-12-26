import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import ClinicImage from '../components/ClinicImage.jsx';
import SkinDiagramSvg from '../components/SkinDiagramSvg.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import { EditorialReveal } from '../components/MotionPrimitives.jsx';
import { CLINIC_IMAGES } from '../data/clinicContent.js';

const GUIDE_SECTIONS = [
  {
    id: 'what-is-vitiligo',
    index: '01',
    title: 'What is vitiligo?',
    body: [
      'Vitiligo is a chronic skin condition in which patches of skin lose their natural colour (pigment). It happens when melanocytes — the cells responsible for producing melanin — stop functioning or are gradually lost in certain areas.',
      'Vitiligo can affect people of every age, gender, and skin tone. While patches are often more noticeable on deeper skin tones, it is a benign skin condition that is not life-threatening.',
    ],
  },
  {
    id: 'causes-and-symptoms',
    index: '02',
    title: 'Causes and symptoms',
    body: [
      'The exact cause of vitiligo is not fully understood, though medical research indicates it is largely linked to autoimmune factors — where the body’s immune system mistakenly targets pigment cells. Family history, oxidative stress, and occasional triggers such as skin injury or significant stress may also play a role.',
      'The primary symptom is the appearance of smooth, pale or milky-white patches on the skin. Common sites include the face, around the mouth or eyes, hands, wrists, elbows, knees, and feet. Occasionally hair growing in an affected patch may also turn white.',
    ],
  },
  {
    id: 'is-it-contagious',
    index: '03',
    title: 'Is vitiligo contagious?',
    body: [
      'No. Vitiligo is completely non-contagious. It cannot spread from one person to another through touch, sharing food, clothing, towels, water, or close everyday contact.',
      'Dispelling this myth matters deeply for the emotional well-being of children, students, and adults living with vitiligo.',
    ],
  },
  {
    id: 'is-it-treatable',
    index: '04',
    title: 'Is vitiligo treatable?',
    body: [
      'Although there is currently no universal cure that guarantees complete, permanent repigmentation for everyone, several medical options may help calm active spread, support repigmentation, or improve cosmetic uniformity depending on individual assessment.',
      'Treatment decisions depend on whether patches are stable or active, where they are located, age, skin type, and personal preference. Patience and regular follow-up are key.',
    ],
  },
  {
    id: 'when-to-consult',
    index: '05',
    title: 'When should someone consult a dermatologist?',
    body: [
      'It is advisable to consult a qualified dermatologist whenever you notice new pale or depigmented patches, existing patches growing or changing border, hair turning white within a patch, or irritation/sunburn on lighter skin.',
      'An in-person skin evaluation helps distinguish vitiligo from other common causes of lighter patches (such as fungal infections or eczema) so care starts with the right diagnosis.',
    ],
  },
];

const MYTHS_AND_FACTS = [
  {
    myth: 'Vitiligo spreads by touch or sharing utensils.',
    fact: 'Vitiligo is completely non-contagious and cannot pass from person to person.',
  },
  {
    myth: 'It is caused by eating specific food combinations.',
    fact: 'Medical evidence links vitiligo mainly to autoimmune mechanisms, not food myths such as fish and milk.',
  },
  {
    myth: 'One single cream or remedy cures every case.',
    fact: 'Every patient responds differently; treatment suitability requires individual dermatological assessment.',
  },
];

export default function UnderstandingVitiligoPage() {
  return (
    <div>
      <PageHeader
        breadcrumb="Understanding Vitiligo"
        kicker="PATIENT EDUCATION GUIDE"
        title="Clear, reassuring facts about vitiligo."
        subtitle="Reliable awareness replaces myths and uncertainty with calm, informed decisions. Explore the illustrated guide below or ask Vita for general educational answers."
      />

      <section className="bg-[#FFFFFF] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sticky Editorial Contents Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 h-fit space-y-6">
            <nav
              aria-label="On this page"
              className="bg-[#F5F1E9] border border-[#D4CFC5] rounded-2xl p-6"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#243D35] mb-4">
                In This Guide
              </p>
              <ul className="space-y-3 text-sm">
                {GUIDE_SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-[#525752] hover:text-[#243D35] transition-colors flex items-baseline gap-2.5"
                    >
                      <span className="text-xs font-semibold text-[#243D35] tabular-nums">
                        {s.index}
                      </span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#myths-vs-facts"
                    className="text-[#525752] hover:text-[#243D35] transition-colors flex items-baseline gap-2.5"
                  >
                    <span className="text-xs font-semibold text-[#243D35] tabular-nums">06</span>
                    <span>Common Myths vs. Facts</span>
                  </a>
                </li>
              </ul>
            </nav>

            <ClinicImage
              src={CLINIC_IMAGES.medicalDesk}
              alt="Dermatologist examination desk with dermatoscope in soft daylight"
              aspectClassName="aspect-[4/3]"
              containerClassName="rounded-2xl border border-[#D4CFC5] hidden lg:block"
            />
          </aside>

          {/* Reading Column */}
          <div className="lg:col-span-8 space-y-12">
            {/* Custom Educational SVG Diagram */}
            <EditorialReveal>
              <SkinDiagramSvg />
            </EditorialReveal>

            {GUIDE_SECTIONS.map((section) => (
              <EditorialReveal
                key={section.id}
                className="scroll-mt-28 pb-10 border-b border-[#D4CFC5]"
              >
                <article id={section.id} className="scroll-mt-28">
                  <span className="text-xs font-semibold tracking-[0.06em] text-[#243D35] tabular-nums">
                    {section.index}
                  </span>
                  <h2 className="font-display text-2xl md:text-3xl font-normal text-[#243D35] mt-1.5 mb-4">
                    {section.title}
                  </h2>
                  <div className="space-y-4 max-w-prose text-[15px] leading-[1.7] text-[#525752]">
                    {section.body.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </article>
              </EditorialReveal>
            ))}

            {/* Myths vs Facts Table */}
            <EditorialReveal>
              <section id="myths-vs-facts" className="scroll-mt-28">
                <span className="text-xs font-semibold tracking-[0.06em] text-[#243D35] tabular-nums">
                  06
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-normal text-[#243D35] mt-1.5 mb-5">
                  Common Myths vs. Facts
                </h2>
                <div className="border border-[#D4CFC5] rounded-2xl overflow-hidden divide-y divide-[#D4CFC5]">
                  {MYTHS_AND_FACTS.map((row, idx) => (
                    <div key={idx} className="grid grid-cols-1 md:grid-cols-2 bg-[#FFFFFF]">
                      <div className="p-5 bg-[#F5F1E9]">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#525752] mb-1">
                          Myth
                        </p>
                        <p className="text-sm text-[#525752] leading-relaxed">{row.myth}</p>
                      </div>
                      <div className="p-5 border-t md:border-t-0 md:border-l border-[#D4CFC5]">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#243D35] mb-1">
                          Fact
                        </p>
                        <p className="text-sm text-[#243D35] font-medium leading-relaxed">
                          {row.fact}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </EditorialReveal>

            {/* Educational Disclaimer */}
            <div className="bg-[#D8C8B4]/35 border border-[#D8C8B4] rounded-2xl p-6 md:p-8">
              <h3 className="text-sm font-semibold text-[#243D35]">Educational Disclaimer</h3>
              <p className="text-sm leading-[1.65] text-[#292C29] mt-2">
                This guide provides general patient education and is not a substitute for an
                individual diagnosis or treatment plan from a qualified dermatologist. Lighter skin
                patches can have multiple causes and should always be evaluated clinically.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 items-center">
                <MagneticButton strength={0.18}>
                  <Link
                    to="/treatments"
                    className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#243D35] text-[#F5F1E9] text-sm font-semibold hover:bg-[#1B2F28] transition-colors min-h-[44px]"
                  >
                    Explore Treatment Options
                  </Link>
                </MagneticButton>
                <Link
                  to="/book-consultation"
                  className="editorial-underline text-sm font-semibold text-[#243D35]"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
