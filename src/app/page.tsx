import Link from 'next/link';

const cardItems = [
  {
    title: 'Best Discounts',
    description: 'Handpicked discounts from trusted online stores to help you save more every day.',
  },
  {
    title: 'Daily Deals',
    description: 'Fresh and timely promotions updated frequently so you never miss limited-time offers.',
  },
  {
    title: 'Exclusive Offers',
    description: 'Special opportunities and member-style savings curated for smart shoppers.',
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-12 md:py-20">
      <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 md:p-14">
        <p className="mb-4 inline-flex rounded-full bg-blue-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
          Smart Shopping Starts Here
        </p>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
          Find the Best Deals Online
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-600">
          Discover amazing discounts, offers, and curated deals.
        </p>
        <div className="mt-8">
          <Link
            href="#deals"
            className="inline-flex items-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            Explore Deals
          </Link>
        </div>
      </section>

      <section id="deals" className="grid gap-6 md:grid-cols-3">
        {cardItems.map((card) => (
          <article
            key={card.title}
            className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-md"
          >
            <h2 className="text-xl font-semibold text-slate-900">{card.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{card.description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
