import { BrandEmblem } from './BrandLogo.jsx';

/* ============================================================
   Reusable Skeleton Primitives
   Palette: Base #EAE7DF | Highlight #F7F5F0 | Accent #243D35
   ============================================================ */

export function ShimmerBlock({ className = '', dark = false }) {
  return (
    <div
      aria-hidden="true"
      className={`${dark ? 'vc-skeleton-dark' : 'vc-skeleton'} rounded-md ${className}`}
    />
  );
}

export function NavbarSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-[#FFFFFF] border-b border-[#D4CFC5] h-[76px] sm:h-[88px] md:h-[98px] lg:h-[108px] xl:h-[116px] flex items-center"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-6">
        <ShimmerBlock className="h-12 sm:h-16 w-40 sm:w-52 rounded-lg" />
        <div className="hidden xl:flex items-center gap-6">
          <ShimmerBlock className="h-3.5 w-14" />
          <ShimmerBlock className="h-3.5 w-16" />
          <ShimmerBlock className="h-3.5 w-32" />
          <ShimmerBlock className="h-3.5 w-20" />
          <ShimmerBlock className="h-3.5 w-20" />
          <ShimmerBlock className="h-3.5 w-20" />
        </div>
        <ShimmerBlock className="h-10 w-36 rounded-md hidden sm:block" />
      </div>
    </div>
  );
}

export function HeadingSkeleton({ lines = 2, hasKicker = true, centered = false, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`space-y-3 ${centered ? 'flex flex-col items-center' : ''} ${className}`}
    >
      {hasKicker && <ShimmerBlock className="h-3 w-40 rounded-sm" />}
      {Array.from({ length: lines }).map((_, idx) => (
        <ShimmerBlock
          key={idx}
          className={`h-8 sm:h-10 rounded-md ${
            idx === lines - 1 ? 'w-3/4 max-w-md' : 'w-full max-w-2xl'
          }`}
        />
      ))}
      <div className={`space-y-2 pt-1 w-full ${centered ? 'flex flex-col items-center' : ''}`}>
        <ShimmerBlock className="h-4 w-full max-w-xl" />
        <ShimmerBlock className="h-4 w-4/5 max-w-lg" />
      </div>
    </div>
  );
}

export function ImageSkeleton({ aspectClassName = 'aspect-[16/10]', className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden rounded-xl border border-[#D4CFC5] bg-[#EAE7DF] ${aspectClassName} ${className}`}
    >
      <div className="w-full h-full vc-skeleton" />
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="bg-[#F5F1E9] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-14 md:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-6">
          <ShimmerBlock className="h-3 w-56 rounded-sm" />
          <div className="space-y-3">
            <ShimmerBlock className="h-11 sm:h-14 w-full max-w-lg" />
            <ShimmerBlock className="h-11 sm:h-14 w-4/5 max-w-md" />
          </div>
          <div className="space-y-2 max-w-xl">
            <ShimmerBlock className="h-4 w-full" />
            <ShimmerBlock className="h-4 w-11/12" />
            <ShimmerBlock className="h-4 w-3/4" />
          </div>
          <div className="flex flex-wrap gap-3.5 pt-2">
            <ShimmerBlock className="h-11 w-44 rounded-md" />
            <ShimmerBlock className="h-11 w-44 rounded-md" />
          </div>
        </div>
        <div className="lg:col-span-6">
          <ImageSkeleton aspectClassName="aspect-[16/11]" />
        </div>
      </div>
    </section>
  );
}

export function CardSkeleton({ withImage = false, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`border border-[#D4CFC5] rounded-xl overflow-hidden bg-[#FFFFFF] ${className}`}
    >
      {withImage && <div className="aspect-[16/9] w-full vc-skeleton border-b border-[#D4CFC5]" />}
      <div className="p-6 space-y-3">
        <ShimmerBlock className="h-3 w-12 rounded-sm" />
        <ShimmerBlock className="h-6 w-3/4" />
        <ShimmerBlock className="h-3.5 w-full" />
        <ShimmerBlock className="h-3.5 w-5/6" />
        <ShimmerBlock className="h-4 w-24 pt-2" />
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 4, columnsClass = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4', withImage = false }) {
  return (
    <div aria-hidden="true" className={`grid ${columnsClass} gap-6`}>
      {Array.from({ length: count }).map((_, idx) => (
        <CardSkeleton key={idx} withImage={withImage} />
      ))}
    </div>
  );
}

export function FormSkeleton({ fields = 4, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`border border-[#D4CFC5] rounded-2xl p-6 md:p-9 bg-[#FFFFFF] space-y-5 ${className}`}
    >
      <ShimmerBlock className="h-7 w-56" />
      <ShimmerBlock className="h-3.5 w-4/5" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
        {Array.from({ length: fields }).map((_, idx) => (
          <div key={idx} className="space-y-2">
            <ShimmerBlock className="h-3.5 w-28" />
            <ShimmerBlock className="h-11 w-full rounded-lg" />
          </div>
        ))}
      </div>
      <div className="space-y-2">
        <ShimmerBlock className="h-3.5 w-24" />
        <ShimmerBlock className="h-24 w-full rounded-lg" />
      </div>
      <ShimmerBlock className="h-12 w-52 rounded-full" />
    </div>
  );
}

export function DoctorProfileSkeleton({ reversed = false }) {
  return (
    <div
      aria-hidden="true"
      className="border border-[#D4CFC5] rounded-2xl overflow-hidden bg-[#FFFFFF] grid grid-cols-1 lg:grid-cols-12"
    >
      <div
        className={`lg:col-span-5 bg-[#F5F1E9] p-10 min-h-[300px] flex flex-col items-center justify-center gap-4 border-b lg:border-b-0 border-[#D4CFC5] ${
          reversed ? 'lg:order-2 lg:border-l' : 'lg:border-r'
        }`}
      >
        <ShimmerBlock className="w-20 h-20 rounded-full" />
        <ShimmerBlock className="h-3.5 w-40" />
        <ShimmerBlock className="h-3 w-16" />
      </div>
      <div className={`lg:col-span-7 p-7 md:p-10 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
        <div className="space-y-2">
          <ShimmerBlock className="h-3 w-36" />
          <ShimmerBlock className="h-8 w-64" />
        </div>
        <div className="divide-y divide-[#D4CFC5] border-t border-b border-[#D4CFC5]">
          {[1, 2, 3, 4].map((row) => (
            <div key={row} className="py-3 flex justify-between gap-4">
              <ShimmerBlock className="h-4 w-28" />
              <ShimmerBlock className="h-4 w-44" />
            </div>
          ))}
        </div>
        <ShimmerBlock className="h-4 w-full" />
        <ShimmerBlock className="h-11 w-48 rounded-full" />
      </div>
    </div>
  );
}

export function TreatmentSectionSkeleton({ reversed = false, ivory = false }) {
  return (
    <section
      aria-hidden="true"
      className={`px-5 sm:px-8 lg:px-10 py-16 md:py-24 border-b border-[#D4CFC5] ${
        ivory ? 'bg-[#F5F1E9]' : 'bg-[#FFFFFF]'
      }`}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className={`lg:col-span-6 space-y-4 ${reversed ? 'lg:order-2' : ''}`}>
          <ShimmerBlock className="h-3 w-32" />
          <ShimmerBlock className="h-10 w-3/4" />
          <ShimmerBlock className="h-4 w-full" />
          <ShimmerBlock className="h-4 w-11/12" />
          <ShimmerBlock className="h-4 w-4/5" />
          <div className="pt-4 border-t border-[#D4CFC5]">
            <ShimmerBlock className="h-3.5 w-2/3" />
          </div>
        </div>
        <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
          <ImageSkeleton aspectClassName="aspect-[16/10]" />
        </div>
      </div>
    </section>
  );
}

export function FooterSkeleton() {
  return (
    <footer aria-hidden="true" className="bg-[#243D35] border-t border-[#1B2F28] px-5 sm:px-8 lg:px-10 py-14">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-4">
          <ShimmerBlock dark className="h-16 w-44 rounded-xl" />
          <ShimmerBlock dark className="h-3.5 w-3/4" />
        </div>
        {[1, 2, 3].map((col) => (
          <div key={col} className="lg:col-span-2 space-y-3">
            <ShimmerBlock dark className="h-3 w-24" />
            <ShimmerBlock dark className="h-3.5 w-32" />
            <ShimmerBlock dark className="h-3.5 w-28" />
            <ShimmerBlock dark className="h-3.5 w-24" />
          </div>
        ))}
      </div>
    </footer>
  );
}

function PageHeaderSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="bg-[#F5F1E9] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-12 md:py-16"
    >
      <div className="max-w-7xl mx-auto space-y-4">
        <ShimmerBlock className="h-3 w-32" />
        <HeadingSkeleton lines={1} hasKicker />
      </div>
    </section>
  );
}

/* ============================================================
   Page-Specific Skeleton Layouts (All 10 Routes)
   ============================================================ */

export function HomePageSkeleton() {
  return (
    <div role="status" aria-label="Loading Vitiligo Care home page" className="bg-[#FFFFFF]">
      <HeroSkeleton />
      <section className="px-5 sm:px-8 lg:px-10 py-16 md:py-24 border-b border-[#D4CFC5]">
        <div className="max-w-7xl mx-auto space-y-12">
          <HeadingSkeleton lines={2} />
          <GridSkeleton count={4} columnsClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" />
        </div>
      </section>
      <section className="bg-[#F5F1E9] px-5 sm:px-8 lg:px-10 py-16 md:py-24 border-b border-[#D4CFC5]">
        <div className="max-w-7xl mx-auto space-y-12">
          <HeadingSkeleton lines={1} />
          <GridSkeleton count={2} columnsClass="grid-cols-1 md:grid-cols-2" withImage />
        </div>
      </section>
    </div>
  );
}

export function AboutPageSkeleton() {
  return (
    <div role="status" aria-label="Loading About Us page">
      <PageHeaderSkeleton />
      <section className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <ShimmerBlock className="h-3 w-36" />
            <ShimmerBlock className="h-9 w-3/4" />
            <ShimmerBlock className="h-4 w-full" />
            <ShimmerBlock className="h-4 w-11/12" />
            <ShimmerBlock className="h-4 w-4/5" />
          </div>
          <div className="lg:col-span-6">
            <ImageSkeleton aspectClassName="aspect-[5/4] lg:aspect-[4/5]" />
          </div>
        </div>
      </section>
      <section className="bg-[#F5F1E9] px-5 sm:px-8 lg:px-10 py-16">
        <div className="max-w-4xl mx-auto">
          <HeadingSkeleton lines={2} centered hasKicker={false} />
        </div>
      </section>
    </div>
  );
}

export function UnderstandingVitiligoPageSkeleton() {
  return (
    <div role="status" aria-label="Loading Understanding Vitiligo guide">
      <PageHeaderSkeleton />
      <section className="bg-[#FFFFFF] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#F5F1E9] border border-[#D4CFC5] rounded-2xl p-6 space-y-3">
              <ShimmerBlock className="h-3 w-28" />
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <ShimmerBlock key={i} className="h-4 w-4/5" />
              ))}
            </div>
            <ImageSkeleton aspectClassName="aspect-[4/3]" className="hidden lg:block" />
          </aside>
          <div className="lg:col-span-8 space-y-10">
            <ImageSkeleton aspectClassName="aspect-[16/7]" />
            {[1, 2, 3].map((s) => (
              <div key={s} className="space-y-3 pb-8 border-b border-[#D4CFC5]">
                <ShimmerBlock className="h-3 w-8" />
                <ShimmerBlock className="h-8 w-64" />
                <ShimmerBlock className="h-4 w-full" />
                <ShimmerBlock className="h-4 w-5/6" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function TreatmentsPageSkeleton() {
  return (
    <div role="status" aria-label="Loading Treatments page">
      <PageHeaderSkeleton />
      <div className="bg-[#FFFFFF] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-3">
        <div className="max-w-7xl mx-auto flex gap-3 overflow-hidden">
          {[1, 2, 3, 4].map((t) => (
            <ShimmerBlock key={t} className="h-9 w-36 rounded-full shrink-0" />
          ))}
        </div>
      </div>
      <TreatmentSectionSkeleton />
      <TreatmentSectionSkeleton reversed ivory />
    </div>
  );
}

export function DoctorsPageSkeleton() {
  return (
    <div role="status" aria-label="Loading Dr. Prateek Tiwari profile page">
      <section className="bg-[#F5F1E9] border-b border-[#D4CFC5] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <ShimmerBlock className="h-3 w-44" />
            <ShimmerBlock className="h-12 w-3/4 max-w-md" />
            <ShimmerBlock className="h-4 w-full max-w-xl" />
            <ShimmerBlock className="h-4 w-4/5 max-w-lg" />
            <ShimmerBlock className="h-11 w-48 rounded-full" />
          </div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <ImageSkeleton aspectClassName="aspect-[4/5]" className="max-w-[380px]" />
          </div>
        </div>
      </section>
      <section className="bg-[#FFFFFF] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto space-y-10">
          <DoctorProfileSkeleton />
          <ImageSkeleton aspectClassName="aspect-[16/8]" />
        </div>
      </section>
    </div>
  );
}

export function CentresPageSkeleton() {
  return (
    <div role="status" aria-label="Loading Our Centres page">
      <PageHeaderSkeleton />
      <section className="bg-[#FFFFFF] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <ImageSkeleton aspectClassName="aspect-[16/10]" />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <ShimmerBlock className="h-8 w-64" />
              {[1, 2, 3, 4].map((r) => (
                <ShimmerBlock key={r} className="h-12 w-full" />
              ))}
            </div>
          </div>
          <ImageSkeleton aspectClassName="aspect-[16/7]" />
        </div>
      </section>
    </div>
  );
}

export function BookConsultationPageSkeleton() {
  return (
    <div role="status" aria-label="Loading Book Consultation page">
      <PageHeaderSkeleton />
      <section className="bg-[#FFFFFF] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <FormSkeleton fields={4} className="bg-[#F5F1E9]" />
          </div>
          <aside className="lg:col-span-5 space-y-6">
            <CardSkeleton />
            <FormSkeleton fields={2} className="bg-[#F5F1E9]" />
          </aside>
        </div>
      </section>
    </div>
  );
}

export function OnlineConsultationPageSkeleton() {
  return (
    <div role="status" aria-label="Loading Online Consultation page">
      <PageHeaderSkeleton />
      <section className="bg-[#243D35] px-5 sm:px-8 lg:px-10 py-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((step) => (
            <div key={step} className="space-y-3 pt-4 border-t border-white/15">
              <ShimmerBlock dark className="h-3 w-16" />
              <ShimmerBlock dark className="h-7 w-48" />
              <ShimmerBlock dark className="h-4 w-full" />
            </div>
          ))}
        </div>
      </section>
      <section className="bg-[#F5F1E9] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <FormSkeleton fields={6} />
          </div>
          <aside className="lg:col-span-5 space-y-6">
            <CardSkeleton />
            <CardSkeleton />
          </aside>
        </div>
      </section>
    </div>
  );
}

export function PatientStoriesPageSkeleton() {
  return (
    <div role="status" aria-label="Loading Patient Stories page">
      <PageHeaderSkeleton />
      <section className="bg-[#FFFFFF] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto space-y-10">
          <ShimmerBlock className="h-14 w-full rounded-2xl" />
          <GridSkeleton count={2} columnsClass="grid-cols-1 md:grid-cols-2" withImage />
          <GridSkeleton count={2} columnsClass="grid-cols-1 md:grid-cols-2" />
        </div>
      </section>
    </div>
  );
}

export function ContactUsPageSkeleton() {
  return (
    <div role="status" aria-label="Loading Contact Us page">
      <PageHeaderSkeleton />
      <section className="bg-[#FFFFFF] px-5 sm:px-8 lg:px-10 py-14 md:py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <ImageSkeleton aspectClassName="aspect-[16/10]" />
            {[1, 2, 3, 4].map((r) => (
              <ShimmerBlock key={r} className="h-11 w-full" />
            ))}
          </div>
          <div className="lg:col-span-7">
            <FormSkeleton fields={4} className="bg-[#F5F1E9]" />
          </div>
        </div>
      </section>
    </div>
  );
}

export function BrandedInitialLoader({ onDone = undefined }) {
  return (
    <div
      role="status"
      aria-label="Loading Vitiligo Care"
      className="fixed inset-0 z-[100] bg-[#F5F1E9] flex flex-col items-center justify-center px-6"
      onAnimationEnd={onDone}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="rounded-full p-2 bg-[#FFFFFF] border border-[#D4CFC5] shadow-[0_10px_30px_rgba(36,61,53,0.08)]">
          <BrandEmblem size={64} variant="dark" />
        </div>
        <div className="text-center space-y-1">
          <p className="font-display text-2xl sm:text-3xl text-[#243D35] tracking-[-0.01em]">
            Vitiligo Care
          </p>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#525752]">
            Dedicated Vitiligo Care
          </p>
        </div>
        <div className="w-40 h-[2px] bg-[#EAE7DF] overflow-hidden rounded-full mt-1">
          <div className="h-full w-1/2 bg-[#243D35] vc-skeleton rounded-full" />
        </div>
      </div>
    </div>
  );
}
