import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Stock WiseIQ",
  description:
    "Read the Privacy Policy of Stock WiseIQ. We value your privacy and are committed to protecting your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-body-bg min-h-screen py-35 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-8 text-white text-center">
          Privacy Policy
        </h1>

        {/* Intro */}
        <p className="mb-6 text-lg leading-relaxed text-white/90">
          Stock WiseIQ values and respects every individual’s right to privacy.
          By becoming our customer, we promise to remain loyal to both clients
          and non-clients and protect the information provided to us.
        </p>

        <p className="mb-6 text-lg leading-relaxed text-white/90">
          This Privacy Policy of Stock WiseIQ is applicable to both current and
          former clients. Below are detailed testimonials of our policy:
        </p>

        {/* Sections */}
        <Section
          title="Use of Information"
          content={[
            "The information provided by you will only be used for offering you the services that you have subscribed to and for which you have provided us the information. It acts as your identity with us. If you make any changes to the information, please inform us via call or email.",
            "We may use your information for sending emails, newsletters, contest information, surveys, or details about new services. By subscribing to our services, you agree to this right.",
          ]}
        />

        <Section
          title="Confidentiality & Disclosure"
          content={[
            "The personal information collected is kept confidential and adheres to our privacy policy. We may disclose your identity if required by law to government or regulatory bodies.",
            "For more details, visit our website: Stock WiseIQ.",
          ]}
        />

        <Section
          title="Consent & Communication"
          content={[
            "By registering your mobile number with Stock WiseIQ, you consent to be contacted or receive SMS, even if your number is on the DND registry. You also agree to comply with our Privacy Policy and Terms & Conditions.",
            "In case of changes to your contact information, please notify us via call or email. Your information will not be sold, rented, or transferred without your consent, except for providing services or meeting legal obligations.",
          ]}
        />

        <Section
          title="Acceptance"
          content={[
            "By subscribing to our services, you consent to our Privacy Policy and Terms of Use.",
          ]}
        />
      </div>
    </div>
  );
}

// Reusable Section Component
function Section({ title, content }: { title: string; content: string[] }) {
  return (
    <div className="mt-12">
      <h2 className="text-2xl font-semibold mb-4 text-white">{title}</h2>
      {content.map((para, idx) => (
        <p key={idx} className="mb-4 text-lg leading-relaxed text-white/90">
          {para}
        </p>
      ))}
    </div>
  );
}
