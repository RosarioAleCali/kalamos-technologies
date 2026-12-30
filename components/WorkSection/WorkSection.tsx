import Link from 'next/link';
import Reveal from '@/components/Shared/Reveal';

const PROJECTS = [
  { name: 'Onclusive', kind: 'Contract engineering' },
  { name: 'SpaSoft', kind: 'Contract engineering' },
  { name: 'Dr. Angelo Teresi', kind: 'Website' },
  { name: 'Airam Apartment', kind: 'Website' },
];

/** The home page's summary of the Work page. */
export default function WorkSection() {
  return (
    <Reveal
      as="section"
      className="w-full max-w-6xl mx-auto px-6 pt-8 pb-20"
      loadDelay={1.15}
      amount={0.2}
    >
      <div className="grid md:grid-cols-2 gap-10 items-center px-2 md:px-12">
        <div className="text-white space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Work</h2>
          <p className="text-lg md:text-xl text-stone-50">
            Alongside Spoold, we have worked as contract engineers inside
            established product teams and built fast, clean websites for small
            businesses. We still take on the occasional project when it&apos;s
            a good match.
          </p>
          <Link
            href="/work"
            className="inline-block text-primary-brand hover:underline text-lg"
          >
            See our work →
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-4">
          {PROJECTS.map((project) => (
            <li
              key={project.name}
              className="rounded-2xl border border-gray-700 bg-gray-800 p-5"
            >
              <h3 className="text-lg font-semibold text-white">{project.name}</h3>
              <p className="text-sm text-gray-300 mt-1">{project.kind}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
