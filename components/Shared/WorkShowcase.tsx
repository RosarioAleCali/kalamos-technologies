import Reveal from '@/components/Shared/Reveal';

interface WorkItem {
  title: string;
  description: string;
  link?: string;
  /** Text of the link. */
  linkLabel?: string;
  /** A short remark shown under the description, e.g. why there is no link. */
  note?: string;
  tags?: string[];
}

type HeadingTag = 'h2' | 'h3';

function AnimatedWorkCard({
  item,
  index,
  headingTag: Heading,
  loadDelay,
}: {
  item: WorkItem;
  index: number;
  headingTag: HeadingTag;
  loadDelay: number;
}) {
  return (
    <Reveal
      className="p-6 border border-gray-700 rounded-2xl shadow-sm bg-gray-800"
      y={10}
      duration={0.4}
      delay={index * 0.1}
      loadDelay={loadDelay}
    >
      <Heading className="text-xl font-semibold text-white">{item.title}</Heading>
      <p className="text-white mt-2">{item.description}</p>
      {item.note && (
        <p className="text-sm text-gray-300 mt-2">{item.note}</p>
      )}
      {item.tags && (
        <div className="flex flex-wrap gap-2 mt-3">
          {item.tags.map((tag, tagIdx) => (
            <span key={tagIdx} className="px-2 py-1 text-sm bg-gray-700 text-gray-300 rounded">
              {tag}
            </span>
          ))}
        </div>
      )}
      {item.link && (
        <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-blue-400 hover:underline">
          {item.linkLabel ?? 'View Project'} ↗&#xFE0E;
        </a>
      )}
    </Reveal>
  );
}

export default function WorkShowcase({
  items,
  headingTag = 'h2',
  loadDelay = 0,
}: {
  items: WorkItem[];
  /** The heading level of the card titles: one below the heading they sit under. */
  headingTag?: HeadingTag;
  /** Seconds the cards wait when they are on screen as the page loads. */
  loadDelay?: number;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {items.map((item, idx) => (
        <AnimatedWorkCard key={idx} item={item} index={idx} headingTag={headingTag} loadDelay={loadDelay} />
      ))}
    </div>
  );
}
