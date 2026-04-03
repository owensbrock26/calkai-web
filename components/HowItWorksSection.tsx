const steps = [
  {
    number: "1",
    title: "Snap or Scan",
    description:
      "Take a photo of your meal or scan a barcode. CalkAI's AI identifies every food item on your plate.",
  },
  {
    number: "2",
    title: "Review & Log",
    description:
      "See full nutrition breakdowns instantly. Adjust portions, edit details, or log with one tap.",
  },
  {
    number: "3",
    title: "Track & Improve",
    description:
      "Watch your daily progress, spot patterns, and get insights that help you reach your nutrition goals.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-20 px-6 bg-secondary-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold">
            How it works
          </h2>
          <p className="mt-4 text-secondary-text text-lg">
            Start tracking in seconds — no manual data entry needed.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="w-14 h-14 rounded-full bg-accent text-white text-xl font-bold flex items-center justify-center mx-auto mb-5">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-secondary-text leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
