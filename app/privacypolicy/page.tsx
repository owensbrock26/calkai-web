import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — CalkAI",
  description: "CalkAI privacy policy — how we handle your data.",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/"
          className="text-sm text-accent hover:underline mb-8 inline-block"
        >
          &larr; Back to CalkAI
        </Link>
        <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-secondary-text mb-8">
          Last updated: April 3, 2026
        </p>

        <div className="space-y-8 text-[15px] leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold mb-3">1. Introduction</h2>
            <p>
              CalkAI (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is a
              nutrition tracking application. This Privacy Policy explains how
              we collect, use, and protect your information when you use our
              mobile application and website (calkai.app).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              2. Information We Collect
            </h2>
            <h3 className="font-medium mb-2">Account Information</h3>
            <p className="mb-3">
              When you create an account, we collect your email address and
              authentication credentials. If you sign in with Google or Apple,
              we receive basic profile information from those services.
            </p>
            <h3 className="font-medium mb-2">Nutrition Data</h3>
            <p className="mb-3">
              Food entries, nutrition logs, goals, and journal entries you
              create within the app. This data is stored to provide you with
              tracking and insights features.
            </p>
            <h3 className="font-medium mb-2">Images</h3>
            <p className="mb-3">
              When you use AI food recognition, images are sent to our servers
              for processing. Images are processed in real-time and are not
              stored permanently.
            </p>
            <h3 className="font-medium mb-2">Health Data</h3>
            <p>
              If you enable Apple HealthKit integration, we read and write
              nutrition and wellness data to HealthKit on your device. This
              data is not sent to our servers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              3. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>To provide and improve our nutrition tracking services</li>
              <li>To process AI food recognition requests</li>
              <li>To generate personalized nutrition insights</li>
              <li>To manage your account and Pro membership</li>
              <li>To send streak reminders (if enabled)</li>
              <li>To provide customer support</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              4. Data Storage & Security
            </h2>
            <p>
              Your data is stored securely using Supabase, which provides
              enterprise-grade security with row-level security policies. We
              use industry-standard encryption for data in transit and at rest.
              We do not sell your personal data to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              5. Third-Party Services
            </h2>
            <p className="mb-3">We use the following third-party services:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Supabase</strong> — Authentication and data storage
              </li>
              <li>
                <strong>Google Gemini AI</strong> — Food recognition processing
              </li>
              <li>
                <strong>USDA FoodData Central</strong> — Nutrition data
              </li>
              <li>
                <strong>OpenFoodFacts</strong> — Barcode product data
              </li>
              <li>
                <strong>Google AdMob</strong> — Advertisements (free tier only)
              </li>
              <li>
                <strong>Firebase</strong> — Analytics and push notifications
              </li>
              <li>
                <strong>RevenueCat</strong> — In-app purchase management
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              6. Data Retention
            </h2>
            <p>
              You control your data retention settings within the app. Options
              include keeping data forever, or automatically compressing older
              data after 1 year, 1 month, or 1 week. You can export your data
              at any time via CSV export in Settings.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">7. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-5 space-y-2 mt-2">
              <li>Access your personal data</li>
              <li>Export your data (CSV export available in-app)</li>
              <li>
                Delete your account and all associated data from within the app
              </li>
              <li>Opt out of push notifications</li>
              <li>Opt out of analytics</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              8. Children&apos;s Privacy
            </h2>
            <p>
              CalkAI is not intended for children under 13. We do not knowingly
              collect information from children under 13.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              9. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. We will
              notify you of any changes by posting the new Privacy Policy on
              this page and updating the &quot;Last updated&quot; date.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">10. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact
              us at{" "}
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
