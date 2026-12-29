import Reveal from '@/components/Shared/Reveal';
import NewsletterForm from '@/components/NewsletterSection/NewsletterForm';

const NewsletterSection = () => {
  return (
    <Reveal
      as="section"
      className="py-24 px-6 sm:px-10 md:px-20 text-center text-white"
      delay={0.2}
      amount={0.3}
    >
      <div className="max-w-3xl mx-auto space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold leading-tight">
          🎬 Something Epic Is Coming
        </h2>
        <p className="text-lg md:text-xl text-stone-50">
          We&apos;re building a brand new platform for movie and TV lovers — a smarter way to discover, track, and talk about what you watch. Want early access?
        </p>
        <NewsletterForm />
        <p className="text-sm text-gray-400">
          No spam. Just one email when we launch.
        </p>
      </div>
    </Reveal>
  );
};

export default NewsletterSection;
