import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy | Stock WiseIQ",
  description:
    "Read the Refund Policy of Stock WiseIQ. Understand that all payments for services are non-refundable, with specific exceptions in rare cases.",
};

export default function RefundPolicyPage() {
  return (
    <div className="bg-body-bg min-h-screen py-35 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-8 text-white text-center">
          Refund Policy
        </h1>

        {/* Intro */}
        <p className="mb-6 text-lg leading-relaxed text-white/90">
          Stockwise IQ takes all necessary measures related to risk and rewards
          involved in markets before delivering any recommendations to clients.
          Once the client has paid for the services, there will be NO REFUNDS,
          CANCELLATIONS, or TRANSFERS. We appeal to our visitors not to allow
          anyone else, even your family members or friends, to use any payment
          methods without your prior permission.
        </p>

        <p className="mb-6 text-lg leading-relaxed text-white/90">
          Once you have made any payment for a subscription to our site or in
          the bank account as mentioned in the payment option, we believe you
          have read and agreed to the Refund Policy of Stockwise IQ that NO
          REFUNDS, CANCELLATIONS, or TRANSFERS are allowed in any case.
        </p>

        <Section
          title="Duplicate Payment Exception"
          content={[
            "If a new client paid twice for one transaction, the extra transaction amount will be refunded via the same source within 7 to 10 working days, only if the payment is made through the same portal and the client has provided written intimation on the same day notifying the concern.",
          ]}
        />

        <Section
          title="Virtual Chat Room Disclaimer"
          content={[
            "Stockwise IQ provides a virtual chat room for conversations. However, the visitor is solely responsible for decisions in case of loss or benefit. We reserve the right to deny chat room service without explanation. Any opinion, comment, experience, advice, and offer available on the site is just information, nothing else. We presume all visitors have thoroughly gone through the disclaimer and terms and conditions.",
          ]}
        />

        <Section
          title="Recommendations Before Payment"
          content={[
            "Before making a payment, visitors and potential clients should:",
            "- Read all information about our services and the support given to clients.",
            "- Read our Terms and Conditions.",
            "- Read our Privacy Policy and Refund Policy.",
            "There is no refund possible in any case whatsoever. Kindly make the payment after reading all terms, disclaimers, and refund policies.",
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
