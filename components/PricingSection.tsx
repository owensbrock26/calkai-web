const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Everything you need to start tracking",
    features: [
      "10 barcode scans / day",
      "5 AI camera scans / day",
      "20 food searches / day",
      "Full 48+ nutrient tracking",
      "Daily journal & health sync",
      "Streak tracking",
    ],
    cta: "Download Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$4.99",
    period: "/mo",
    yearlyNote: "or $29.99/yr — save 50%",
    description: "Unlimited everything + AI insights",
    features: [
      "Unlimited barcode scans",
      "Unlimited AI camera scans",
      "Unlimited food searches",
      "Smart Insights & AI Suggestions",
      "Ad-free experience",
      "Everything in Free",
    ],
    cta: "Get Pro",
    highlighted: true,
  },
  {
    name: "Pro Lifetime",
    price: "$79.99",
    period: "one-time",
    description: "Pay once, own it forever",
    features: [
      "Everything in Pro",
      "No recurring charges",
      "All future updates included",
      "Support independent development",
    ],
    cta: "Get Lifetime",
    highlighted: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Simple, honest pricing
          </h2>
          <p className="mt-4 text-secondary-text text-lg max-w-2xl mx-auto">
            Start free with generous daily limits. Upgrade to Pro when you want
            unlimited access and AI-powered insights.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative p-6 rounded-2xl border ${
                plan.highlighted
                  ? "border-accent bg-accent/5 shadow-lg shadow-accent/10"
                  : "border-border-light bg-surface"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-accent text-white text-xs font-semibold rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-secondary-text text-sm">
                  {plan.period}
                </span>
              </div>
              {"yearlyNote" in plan && plan.yearlyNote && (
                <p className="mt-1 text-xs text-accent font-medium">
                  {plan.yearlyNote}
                </p>
              )}
              <p className="mt-3 text-secondary-text text-sm">
                {plan.description}
              </p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm"
                  >
                    <svg
                      className="w-5 h-5 text-accent shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#download"
                className={`mt-8 block text-center py-3 rounded-xl font-medium transition-colors ${
                  plan.highlighted
                    ? "bg-accent text-white hover:bg-accent/90"
                    : "bg-secondary-surface text-foreground hover:bg-border-light"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
