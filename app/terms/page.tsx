import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — CalkAI",
  description: "CalkAI terms of service.",
};

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/"
          className="text-sm text-accent hover:underline mb-8 inline-block"
        >
          &larr; Back to CalkAI
        </Link>
        <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
        <p className="text-secondary-text mb-8">
          Last updated: April 3, 2026
        </p>

        <div className="space-y-8 text-[15px] leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold mb-3">
              1. Acceptance of Terms
            </h2>
            <p>
              By downloading, installing, or using CalkAI (&quot;the
              App&quot;), you agree to be bound by these Terms of Service. If
              you do not agree to these terms, do not use the App.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              2. Description of Service
            </h2>
            <p>
              CalkAI is a nutrition tracking application that allows users to
              log food intake, track nutrients, and receive AI-powered food
              recognition and nutrition insights. The App is available on iOS
              and Android platforms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">3. User Accounts</h2>
            <p className="mb-3">
              You must create an account to use CalkAI. You are responsible for
              maintaining the confidentiality of your account credentials and
              for all activities that occur under your account.
            </p>
            <p>
              You agree to provide accurate information when creating your
              account and to update your information as needed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              4. Free and Pro Tiers
            </h2>
            <p className="mb-3">
              CalkAI offers a free tier with daily usage limits and a Pro tier
              with unlimited access and additional features.
            </p>
            <h3 className="font-medium mb-2">Free Tier Includes:</h3>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>10 barcode scans per day</li>
              <li>5 AI camera scans per day</li>
              <li>20 food searches per day</li>
              <li>Full nutrient tracking</li>
              <li>Ad-supported experience</li>
            </ul>
            <h3 className="font-medium mb-2">Pro Tier Includes:</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Unlimited scans and searches</li>
              <li>Smart Insights and AI Suggestions</li>
              <li>Ad-free experience</li>
              <li>
                Available as Monthly ($4.99/mo), Yearly ($29.99/yr), or
                Lifetime ($79.99) plans
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              5. Subscriptions & Payments
            </h2>
            <p className="mb-3">
              Pro subscriptions are billed through the Apple App Store or
              Google Play Store. Subscription terms, billing, and cancellation
              are governed by the respective platform&apos;s policies.
            </p>
            <p className="mb-3">
              Monthly and yearly subscriptions auto-renew unless cancelled at
              least 24 hours before the end of the current billing period.
              Lifetime purchases are one-time, non-recurring payments.
            </p>
            <p>
              Refunds are handled by Apple or Google per their respective
              refund policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              6. Acceptable Use
            </h2>
            <p className="mb-3">You agree not to:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Use the App for any unlawful purpose or in violation of any
                applicable laws
              </li>
              <li>
                Attempt to reverse engineer, decompile, or disassemble the App
              </li>
              <li>
                Interfere with or disrupt the App&apos;s servers or networks
              </li>
              <li>
                Use automated means to access the App beyond normal usage
              </li>
              <li>
                Share your account credentials with others or create multiple
                accounts
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              7. Health Disclaimer
            </h2>
            <p className="mb-3">
              CalkAI is a nutrition tracking tool and is <strong>not</strong> a
              substitute for professional medical or dietary advice. Nutrition
              data provided by the App is sourced from public databases (USDA,
              OpenFoodFacts) and AI analysis, which may contain inaccuracies.
            </p>
            <p>
              Always consult a healthcare professional or registered dietitian
              before making significant changes to your diet, especially if
              you have any medical conditions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              8. Intellectual Property
            </h2>
            <p>
              All content, features, and functionality of CalkAI — including
              but not limited to text, graphics, logos, and software — are the
              exclusive property of CalkAI and are protected by copyright,
              trademark, and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              9. Limitation of Liability
            </h2>
            <p>
              CalkAI is provided &quot;as is&quot; without warranties of any
              kind. We are not liable for any damages arising from your use of
              the App, including but not limited to inaccurate nutrition data,
              service interruptions, or data loss. Our total liability shall
              not exceed the amount you paid for Pro membership in the
              preceding 12 months.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              10. Account Termination
            </h2>
            <p>
              You may delete your account at any time from the Settings screen
              in the App. We reserve the right to suspend or terminate accounts
              that violate these terms. Upon account deletion, your personal
              data will be permanently removed from our servers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              11. Changes to Terms
            </h2>
            <p>
              We may modify these Terms of Service at any time. Continued use
              of the App after changes constitutes acceptance of the updated
              terms. We will notify users of significant changes through the
              App or via email.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">12. Contact Us</h2>
            <p>
              If you have questions about these Terms of Service, please
              contact us at{" "}
              <a
                href="mailto:support@calkai.app"
                className="text-accent hover:underline"
              >
                support@calkai.app
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
