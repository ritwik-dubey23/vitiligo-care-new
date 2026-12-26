import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { POLICY_PAGES } from '../data/clinicContent.js';

const POLICY_LINKS = [
  { key: 'privacy-policy', to: '/privacy-policy', label: 'Privacy Policy' },
  { key: 'terms-and-conditions', to: '/terms-and-conditions', label: 'Terms & Conditions' },
  { key: 'consent-policy', to: '/consent-policy', label: 'Consent Policy' },
  {
    key: 'cancellation-and-refund-policy',
    to: '/cancellation-and-refund-policy',
    label: 'Cancellation & Refund',
  },
  { key: 'medical-disclaimer', to: '/medical-disclaimer', label: 'Medical Disclaimer' },
];

export default function PolicyPage({ policyKey }) {
  const policy = POLICY_PAGES[policyKey] || POLICY_PAGES['privacy-policy'];

  return (
    <div>
      <PageHeader
        breadcrumb={policy.title}
        kicker="CLINIC POLICIES"
        title={policy.title}
        subtitle={policy.updated}
      />

      <section className="bg-[#FFFFFF] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <aside className="lg:col-span-3">
            <nav aria-label="Policy documents" className="space-y-1">
              {POLICY_LINKS.map((item) => (
                <Link
                  key={item.key}
                  to={item.to}
                  className={`block px-3.5 py-2.5 rounded-lg text-sm transition-colors ${
                    item.key === policyKey
                      ? 'bg-[#243D35] text-[#F5F1E9] font-medium'
                      : 'text-[#525752] hover:bg-[#F5F1E9] hover:text-[#243D35]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>

          <div className="lg:col-span-9 space-y-8 max-w-prose">
            {policy.sections.map((sec, idx) => (
              <article key={sec.heading} className="pb-6 border-b border-[#D4CFC5] last:border-b-0">
                <h2 className="font-display text-2xl font-normal text-[#243D35] mb-2.5">
                  {idx + 1}. {sec.heading}
                </h2>
                <p className="text-[15px] leading-[1.7] text-[#525752]">{sec.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
