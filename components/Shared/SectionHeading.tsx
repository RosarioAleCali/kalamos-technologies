import Reveal from '@/components/Shared/Reveal';

export default function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <Reveal className="mb-8 text-center" y={20} duration={0.5}>
      <h1 className="text-3xl font-bold text-white">{title}</h1>
      {subtitle && <p className="text-lg text-stone-50 mt-2">{subtitle}</p>}
    </Reveal>
  );
}
