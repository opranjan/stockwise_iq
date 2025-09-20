import { Metadata } from "next";
import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";

export const metadata: Metadata = {
  title: "Do's & Don’ts | Stock WiseIQ",
  description:
    "Follow the Do's & Don’ts of Stock WiseIQ for smarter investment decisions and risk management.",
};

export default function DosAndDontsPage() {
  const dos = [
    "Always use stop loss",
    "Follow risk management strategies",
    "Decide wisely and never be emotional",
    "Research thoroughly before investing",
    "Avoid putting all your capital into a single trade",
  ];

  const donts = ["Never be greedy"];

  return (
    <div className="bg-body-bg min-h-screen py-40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-12 text-white text-center">
          Do's & Don’ts
        </h1>
        <p className="mb-16 text-lg text-white text-center">
          To make smarter investment decisions and minimize risk, follow these guidelines:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Do’s Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-green-500">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800 flex items-center gap-2">
              <CheckCircleIcon className="w-6 h-6 text-green-500" /> Do’s
            </h2>
            <ul className="space-y-4">
              {dos.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-700">
                  <CheckCircleIcon className="w-5 h-5 text-green-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Don’ts Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-red-500">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800 flex items-center gap-2">
              <XCircleIcon className="w-6 h-6 text-red-500" /> Don’ts
            </h2>
            <ul className="space-y-4">
              {donts.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-700">
                  <XCircleIcon className="w-5 h-5 text-red-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
