import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal Disclaimer | Stock WiseIQ",
  description:
    "Read the Legal Disclaimer of Stock WiseIQ. Understand the terms, risks, and responsibilities associated with using Stock WiseIQ services.",
};

export default function LegalDisclaimerPage() {
  return (
    <div className="bg-body-bg min-h-screen py-35 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-8 text-white text-center">
          Legal Disclaimer
        </h1>

        {/* Intro */}
        <p className="mb-6 text-lg leading-relaxed text-white/90">
          Stockwise IQ is not responsible for the information and conclusions of
          the analysis available on it. Although all the information on the
          website is presented with utmost care, we do not hold any
          responsibility for the information provided. Customers and visitors
          should not depend on analysis for making an investment; the analysis
          should be considered as a first step to further their awareness of
          the subject. They must consult a financial advisor. None of our expert
          analysts should be relied upon as financial advisors. Visitors to the
          website must go through Terms and Conditions and Disclaimer before
          making any serious investment-related decisions.
        </p>

        <p className="mb-6 text-lg leading-relaxed text-white/90">
          You agree and understand that use of Stockwise IQ is at your own risk.
          Stockwise IQ is not liable for any direct, indirect, incidental,
          consequential, or exemplary damages. Failures in hardware, software,
          and Internet connections can delay the delivery of SMS, which is not
          the responsibility of Stockwise IQ. Any dispute will be resolved in
          the territory of India, specifically at Thane, Navi Mumbai. Stockwise
          IQ reserves the right to modify Terms and Conditions and Privacy Policy.
        </p>

        <Section
          title="Standard Disclosure / Disclaimer"
          content={[
            "Stockwise IQ does not receive any consideration by way of remuneration or compensation or in any other form whatsoever, by us or any of our associates or subsidiaries for any distribution or execution services in respect of the products or securities for which the research service is provided to the client.",
            "Stockwise IQ does not provide any order execution services to any user/subscriber. If any person offers order execution services in the name of Stockwise IQ, the user should immediately deny such services and report them to us. The user agrees to indemnify Stockwise IQ from any losses or damages incurred from such activities.",
            "Stockwise IQ does not recommend a stock/commodity broker. If any stock/commodity broker is recommended by any of our representatives, we do not receive any consideration from them.",
            "Our research analysts and representatives will not make any trades in the securities/instruments covered in our research services. We are not associated with any issuer of products/securities, ensuring there are no conflicts of interest.",
            "Clients should only trade if our research calls align with their current risk profile and risk-bearing capacity. All research calls should be considered as opinions, and the client should use discretion when making trades.",
            "All research services provided by us are communicated in written form, and any verbal communication shall not be considered as research services.",
            "Stockwise IQ is an independent SEBI-registered equity research firm. Stockwise IQ or its promoters, employees, directors, & stakeholders may have or may in the future have positions in the stocks/instruments covered by our research reports.",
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
