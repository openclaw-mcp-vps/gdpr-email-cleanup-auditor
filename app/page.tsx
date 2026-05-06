export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          GDPR Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Find GDPR Violations in<br />
          <span className="text-[#58a6ff]">Your Email Lists</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Upload your CSV or connect your email platform. We scan for missing consent timestamps,
          expired permissions, and unverified opt-ins — then give you a compliance score and fix plan.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Auditing — $19/mo
        </a>
        <p className="mt-3 text-xs text-[#484f58]">No credit card required for first scan. Cancel anytime.</p>

        {/* Feature pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {["Consent gap detection","Expired permission alerts","Opt-in verification","Compliance scoring","CSV & integrations","Actionable reports"].map((f) => (
            <span key={f} className="px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#8b949e]">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Single Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-sm text-[#8b949e] mb-6">Everything you need to stay compliant</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited email list scans",
              "Consent timestamp analysis",
              "Expired permission detection",
              "Opt-in verification checks",
              "Compliance score dashboard",
              "Downloadable violation reports",
              "Email alerts for new risks",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">What counts as a GDPR violation in an email list?</h3>
            <p className="text-sm text-[#8b949e]">Common violations include contacts without a recorded consent timestamp, subscribers whose consent has expired (typically after 2 years of inactivity), and opt-ins that were never double-confirmed. Our auditor flags all of these automatically.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How do I upload my email list?</h3>
            <p className="text-sm text-[#8b949e]">You can upload a CSV file directly from your email platform export. We support standard fields like email, signup date, consent source, and last engagement date. Native integrations with popular ESPs are on the roadmap.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Is my data kept private and secure?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Uploaded lists are processed in-memory for analysis and are not stored permanently. We never share your data with third parties, and all transfers are encrypted in transit via HTTPS.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} GDPR Email Cleanup Auditor. Built for SaaS teams &amp; agencies.
      </footer>
    </main>
  );
}
