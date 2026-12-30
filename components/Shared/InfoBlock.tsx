import Reveal from '@/components/Shared/Reveal';

export default function InfoBlock({ text }: { text: string }) {
  return (
    <Reveal className="mb-10 text-lg text-stone-50 leading-relaxed" y={0} loadDelay={0.15}>
      {text}
    </Reveal>
  );
}
