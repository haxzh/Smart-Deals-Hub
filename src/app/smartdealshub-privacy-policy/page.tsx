import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Smart Deals Hub',
  description: 'Best deals and offers online',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12 md:py-20">
      <article className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200 md:p-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
          Privacy Policy - Smart Deals Hub
        </h1>
        <p className="mt-4 text-slate-600">This Privacy Policy applies to Smart Deals Hub</p>

        <section className="mt-8 space-y-6 text-slate-700">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Information We Collect</h2>
            <p className="mt-2 leading-7">
              We may collect basic contact details, usage data, and interaction information to improve the experience
              across our website.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-slate-900">How We Use Information</h2>
            <p className="mt-2 leading-7">
              Collected information helps us personalize content, improve deal recommendations, monitor site
              performance, and communicate updates when appropriate.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-slate-900">Cookies</h2>
            <p className="mt-2 leading-7">
              Smart Deals Hub uses cookies and related technologies to understand user preferences and provide a more
              relevant browsing experience.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-slate-900">Third-party services</h2>
            <p className="mt-2 leading-7">
              We may rely on trusted analytics, hosting, and content partners. These third-party services may process
              data as required to support website functionality.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-slate-900">Contact Information</h2>
            <p className="mt-2 leading-7">
              For any privacy-related questions, please contact Smart Deals Hub support at
              <span className="font-medium text-slate-900"> support@smartdealshub.com</span>.
            </p>
          </div>
        </section>
      </article>
    </div>
  );
}
