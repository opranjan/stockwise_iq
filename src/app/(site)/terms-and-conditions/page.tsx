import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Stock WiseIQ",
  description:
    "Read the Terms & Conditions of Stock WiseIQ before using our services. Stay informed about regulations, disclaimers, and user responsibilities.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-body-bg min-h-screen py-40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-8 text-white text-center">
          Terms & Conditions
        </h1>

        {/* Intro */}
        <p className="mb-6 text-lg leading-relaxed text-white/90">
          “Stock Wise IQ” or “Research Entity” is regulated by the Securities
          and Exchange Board of India (“SEBI”) and is licensed to carry on the
          business of share trading research providing service and related
          activities. The term “you” refers to the user or viewer of our
          website.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-white/90">
          Before subscribing to any of our services, we advise you to visit{" "}
          <a
            href="http://stockwiseiq.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 underline"
          >
            http://stockwiseiq.in/
          </a>{" "}
          and read all terms & conditions carefully. By subscribing, you agree
          to be bound by these terms & conditions, which may be updated without
          prior notice.
        </p>

        {/* Sections */}
        <Section
          title="Use of Services"
          content={[
            "Your continuous use of http://stockwiseiq.in/ means you accept any new or modified terms and conditions that we publish.",
            "Investment/trading in Share Market are subject to market risks and there is no assurance or guarantee that objectives of any services will be achieved.",
            "We do not offer guaranteed/assured returns. Past performance does not guarantee future results.",
          ]}
        />

        <Section
          title="Refund & Cancellation Policy"
          content={[
            "We do not have any refund or cancellation policy. All sales are final.",
            "Before subscribing, ensure that our products and services meet your needs.",
            "No refunds will be offered on subscriptions already taken.",
          ]}
        />

        <Section
          title="Disclaimers"
          content={[
            "Research recommendations are interpretations/views of analysts and should not be considered as financial advice.",
            "Stock WiseIQ and its associates are not liable for trades executed on the basis of recommendations or reports.",
            "Comparative indices or indicators on the website are for reference only and not a basis for investment decisions.",
            "We are not responsible for delays or issues caused during fund transfers; respective banks hold responsibility.",
          ]}
        />

        <Section
          title="Liability Limitations"
          content={[
            "We are not liable for any indirect, special, or consequential losses including lost profits, contracts, goodwill, or data.",
            "By using this website, you agree that the limitations of liability are reasonable. If not, you must discontinue usage.",
          ]}
        />

        <Section
          title="Intellectual Property"
          content={[
            "All layout, design, original artwork, and other intellectual property remain the property of Stock WiseIQ.",
            "They may not be used or reproduced without express written permission.",
          ]}
        />

        <Section
          title="Jurisdiction"
          content={[
            "Your use of this website is subject to the laws of India.",
            "You consent to the exclusive jurisdiction of courts in Mumbai or Navi Mumbai, Maharashtra, India.",
            "Use of this website is unauthorized in jurisdictions that do not enforce these terms.",
          ]}
        />






          <h1 className="text-4xl font-bold mb-8 text-white text-center">
          Privacy Policy
        </h1>

        {/* Intro */}
        <p className="mb-6 text-lg leading-relaxed text-white/90">
          Your privacy is important to <strong>Stock Wise IQ</strong>. This
          privacy statement provides information about the personal information
          that Stock Wise IQ Services collects, and the ways in which Stock Wise
          IQ uses that information.
        </p>

        {/* Sections */}
        <Section
          title="Personal Information Collection"
          content={[
            "Stock Wise IQ may collect and use the following kinds of personal information:",
            "• Information about your use of this website.",
            "• Information you provide during registration on the Website.",
            "• Information about transactions carried out on this Website.",
            "• Information provided for subscribing to our services.",
            "• Any other information that you send to Stock Wise IQ.",
          ]}
        />

        <Section
          title="Using Personal Information"
          content={[
            "Stock Wise IQ may use your personal information to:",
            "• Administer this Website.",
            "• Personalize the Website for you.",
            "• Enable your access to and use of Website services.",
            "• Publish information about you on the Website.",
            "• Send products or services that you purchase.",
            "• Send statements, invoices, and collect payments.",
            "• Send you marketing communications.",
            "Where required, we may disclose personal information to employees/agents or subcontractors strictly for these purposes, bound by confidentiality obligations.",
            "We may also contact you for promotions unless you specifically request not to receive such communications.",
            "Additionally, Stock Wise IQ may disclose your personal information if required by law or legal proceedings.",
          ]}
        />

        <Section
          title="Securing Your Data"
          content={[
            "We take reasonable technical and organizational precautions to prevent the loss, misuse, or alteration of your personal information.",
            "Stock Wise IQ stores personal information on secure servers.",
            "Electronic transactions entered via this Website are protected by encryption technology.",
          ]}
        />

        <Section
          title="Cross-Border Data Transfers"
          content={[
            "Information collected may be stored and processed in other countries where Stock Wise IQ operates, in compliance with this Privacy Policy.",
            "Information submitted for publication on the website may be published on the internet and be accessible worldwide.",
          ]}
        />

        <Section
          title="Updating This Statement"
          content={[
            "Stock Wise IQ may update this Privacy Policy by posting a new version on this Website.",
            "We recommend checking this page occasionally to stay informed about changes.",
          ]}
        />

        <Section
          title="Other Websites"
          content={[
            "This Website may contain links to other websites.",
            "Stock Wise IQ is not responsible for the privacy policies or practices of any third-party sites.",
          ]}
        />

        <Section
          title="Contact"
          content={[
            "For questions regarding this Privacy Policy or the treatment of your personal information, contact us via email: ",
            "📧 info@stockwiseiq.in",
          ]}
        />

        {/* Additional Legal Sections */}
        <Section
          title="Agreement to Privacy Policy"
          content={[
            "By visiting our site http://stockwiseiq.in/, you agree to be bound by the terms of this Privacy Policy and any modifications made over time.",
            "If you do not agree, you should exit the site immediately.",
          ]}
        />

        <Section
          title="Registration / Enrolment and Termination"
          content={[
            "By registering for our services, you agree that Stock Wise IQ reserves the right, at its sole discretion, to deny you access to the Website without notice for reasons including:",
            "• Unauthorized access or use.",
            "• Attempted transfer of rights granted under this Agreement.",
            "• Violation of terms and conditions.",
            "Termination does not affect any rights Stock Wise IQ may have in law or equity.",
          ]}
        />

        <Section
          title="License"
          content={[
            "Stock Wise IQ grants you a limited, non-exclusive, non-transferable license to access the Website.",
            "Your access and use of the Website are strictly governed by the terms of this Privacy Policy and User Agreement.",
          ]}
        />






          <Section
          title="SECURITY"
          content={[
            "Unauthorized use of this Website and systems, including, but not limited to, unauthorized entry into Stock Wise IQ’s systems, online accounts, Client Desks, Partners& Distributor Desks, misuse of passwords or misuse of any other information, is strictly prohibited. You may not use this Website in any manner that could damage, disable, overburden, or impair this Website or service or interfere with any other party’s use and enjoyment of this Website or service. You may not attempt to gain unauthorized access to any of our site or service and computer systems or networks connected to it, through hacking. You agree that you will not engage in any activities related to this web site that are contrary to the applicable laws or regulations in force. The users have the primary responsibility to keep their login-ids and passwords secure and to not display such crucial, important information to any third person. In case of any such leak of login-id& password, Easy Share Services cannot be responsible for the loss of such information, or for any act, omission, damages, claims, loss of personal information, etc. arising from the use of such leakage of login-ids and passwords. Stock Wise IQ may, at its own discretion, use certain technology on its web sites to collect information from visitors and may compile aggregate statistical information about how visitors use its web sites, including information relating to the frequency of visits, the average length of visits, which pages are viewed during a visit. No individually identifiable information is collected for this purpose and Stock WiseIQ Services does not monitor individual visitor behaviour.",
          ]}
        />



         <Section
          title="SERVICE DELAYS"
          content={[
            "Stock Wise IQ reserves its right, in its sole discretion, without any obligation and without any notice requirement, to change, improve or correct the information, materials and descriptions on this web site and to suspend and/or deny access to this web site for scheduled or unscheduled maintenance, upgrades, improvements or corrections. Easy Share Services may discontinue or change any service described in or offered on this web site or in any modules or parts thereof at any time if deemed fit and proper. Stock Wise IQ (including its owner, directors, employees, affiliates, agents, representatives or subcontractors) shall not be liable for any loss or liability resulting, directly or indirectly, from delays or interruptions due to electronic or mechanical equipment failures, telephone interconnect problems, defects, weather, strikes, walkouts, fire, riots, armed conflicts, acts of war, pandemic situations or other like causes. Stock Wise IQ shall have no responsibility to provide you access to the Website while interruption of the Website is due to any such cause shall continue.",
          ]}
        />




           <Section
          title="PRODUCTS OFFERED ON THE WEBSITE"
          content={[
            "With respect to the data from Capital Markets and the products made available on the Website by Stock Wise IQ including but not limited to stocks, reports etc.",
          ]}
        />




          <Section
          title="YOU HEREBY AGREE THAT: –"
          content={[
            "You confirm that the details provided by you are true and correct.You hereby declare that the amount being transferred by you for the purpose of subscribing to any of Stock Wise IQ research services is derived through legitimate sources and is not held or designed for the purpose of contravention of any Act, Rules, Regulations or any statute or legislation or any other applicable laws or any Notifications, Directions issued by any governmental, regulatory or statutory authority/Lies from time to time.You agree that Stock Wise IQ sources the data from the Capital Markets and is/are therefore not responsible and/or should be held liable by you for the correctness or accuracy of any information received in that regard from the Capital Markets.You agree that the National Stock Exchange (“NSE”) data displayed on the site is always delayed by five (5) minutes whereas the Bombay Stock Exchange (“BSE”) data displayed on the site is delayed by fifteen (15) minutes; and technical glitches if any, may further delay the data at times and that you will not hold Stock Wise IQ responsible for any such delays in receiving the data / feeds from time to time.You agree that the authenticity of the data received from Capital Markets is not guaranteed by Stock Wise IQ and that Stock WiseIQ Services shall assume no responsibility or liability in any manner whatsoever for such data and your subsequent trade, action etc. acting upon such data.",
          ]}
        />



        <Section
  title="LIABILITY"
  content={[
    "You agree that, Stock Wise IQ (including its owner, officers, directors, employees, affiliates, group companies, agents, representatives or subcontractors) shall not be, in any event, be liable, whether in contract or tort, for any direct, special, indirect, consequential or incidental damages or other damages of any kind whatsoever arising out of the use or inability to use Stock WiseIQ Services (“the Website”) for any purpose whatsoever even if Stock WiseIQ Services or any other such party has been advised of the possibility thereof.",
    "Stock Wise IQ and its owner, officers, directors, employees and agents shall have no liability in tort, contract, or otherwise to the user and/or any third party.",
    "This limitation on liability includes, but is not limited to, the transmission of any viruses which may infect a user’s equipment, failure of mechanical or electronic equipment or communication lines, telephone or other interconnect problems, unauthorized access, theft, operator errors, strikes or other labor problems or any force majeure.",
    "Stock Wise IQ cannot and does not guarantee continuous, uninterrupted or secure access to this website."
  ]}
/>

<Section
  title="LINKS TO THIRD PARTY SITES"
  content={[
    "The links in this site will allow you to leave the Website. The linked sites are not under the control of the Website.",
    "The Website has not reviewed, nor approved these sites and is not responsible for the contents or omissions of any linked site or any links contained in a linked site.",
    "The inclusion of any linked site does not imply endorsement by Stock Wise IQ (“the Website”)."
  ]}
/>

<Section
  title="INDEMNIFICATION"
  content={[
    "You shall indemnify, defend and hold harmless Stock Wise IQ (including its owner, officers, directors, employees, affiliates, group companies, agents, representatives or subcontractors) from any and all claims and losses imposed on, incurred by or asserted as a result of or related to:",
    "(a) your access and use of Stock Wise IQ (“the Website”) of Stock Wise IQ firm,",
    "(b) any non-compliance by user with the terms and conditions hereof; or",
    "(c) any third party actions related to users receipt and use of the information, whether authorized or unauthorized.",
    "Any clause declared invalid shall be deemed severable and not affect the validity or enforceability of the remainder.",
    "These terms may only be amended in a writing signed by Stock Wise IQ.",
    "If Stock Wise IQ takes action to enforce any of the provisions of this User Agreement, including collection of any amounts due hereunder, Stock Wise IQ shall be entitled to recover from you reasonable and necessary attorney’s fees and any costs of any litigation."
  ]}
/>

<Section
  title="ENTIRE AGREEMENT"
  content={[
    "This User Agreement constitutes the entire agreement between the parties and is inclusive of any other written agreement existing between you and Stock Wise IQ and Research Services.",
    "By using the information on http://stockwiseiq.in/ (“the Website”) of Stock Wise IQ and Research Services firm, you assume full responsibility for any gains and losses, financial, emotional, or otherwise, experienced, suffered, or incurred by you.",
    "The Website does not guarantee the accuracy, completeness or timeliness of, or otherwise endorse in any way, the views, opinions, or recommendations expressed in the Information, does not give investment advice and does not advocate the purchase or sale of any security or investment.",
    "The Information is not intended to provide tax, legal, or investment advice, which you should obtain from your professional advisor before making any investment.",
    "The service is provided “as is,” without warranty of any kind, either express or implied.",
    "Stock Wise IQ disclaims any warranties, including, but not limited to, availability, accuracy, usefulness, or content of information, products or services, or warranties of title, non-infringement, merchantability, or fitness for a particular purpose."
  ]}
/>

<Section
  title="JURISDICTION"
  content={[
    "The terms of this agreement are exclusively based on and subject to Indian law.",
    "You consent to the exclusive jurisdiction and venue of courts in Thane, Maharashtra, India in all disputes arising out of or relating to the use of this website.",
    "Use of this website is unauthorized in any jurisdiction that does not give effect to all provisions of these terms and conditions."
  ]}
/>

<Section
  title="CODE OF ETHICS AND CONDUCT"
  content={[
    "Copyright © 2022 Stock Wise IQ and Research Services.",
    "Ownership of copyright: The copyright in this website and the material on this website (including text, artwork, photographs, images, music, audio, video, and audiovisual material) is owned by Stock Wise IQ and Research Services and its licensors."
  ]}
/>

<Section
  title="COPYRIGHT LICENSE"
  content={[
    "Stock Wise IQ and Research Services grant you a non-exclusive royalty-free revocable license to:",
    "View this website and its material on a computer or mobile device via a web browser.",
    "Copy and store this website and its material in your web browser cache memory.",
    "Print pages from this website for personal non-commercial use.",
    "All other rights are reserved. You must not adapt, edit, change, transform, republish, redistribute, broadcast, or display this website or its material without prior written permission."
  ]}
/>

<Section
  title="DATA MINING"
  content={[
    "The automated and/or systematic collection of data from this website is prohibited."
  ]}
/>

<Section
  title="ENFORCEMENT OF COPYRIGHT"
  content={[
    "Stock Wise IQ and Research Services take the protection of copyright materials seriously.",
    "If Stock Wise IQ discovers that you have used copyright materials in contravention of the license, they may bring legal proceedings against you for an injunction or monetary damages, including legal costs.",
    "If you become aware of any use that contravenes the license, please notify via info@stockwiseiq.in"
  ]}
/>

<Section
  title="INFRINGING MATERIAL"
  content={[
    "If you become aware of any material on the website that you believe infringes your or any other person’s copyright, please notify via info@stockwiseiq.in"
  ]}
/>

<Section
  title="BEFORE YOU START TRADING"
  content={[
    "Users should read all terms, conditions, and disclaimers before engaging in any trading or investing activity based on information from Stock Wise IQ."
  ]}
/>






{/*
<section>
  <h2>DO’s and DON’Ts</h2>

  <h3>DO’s</h3>
  <ul>
    <li>Assess the risk-return profile of the investment as well as the liquidity and safety aspects before making and/or acting upon your investment decision.</li>
    <li>Make investments based on sound reasoning, after taking into account all publicly available information. You may access the websites of Companies and Regulators for this information.</li>
    <li>Make all payments in the form of cheque/online transfer in the name of Stock Wise IQ and Research Services only.</li>
  </ul>

  <h3>DON’Ts</h3>
  <ul>
    <li>Don’t trade in any product without knowing and/or understanding the associated risks and rewards.</li>
    <li>Don’t get influenced by information that does not originate from an appropriate source.</li>
    <li>Don’t get influenced into buying fundamentally unsound companies (penny stocks) based on sudden spurts in trading volumes or prices or non-authentic favourable looking articles/stories.</li>
    <li>Don’t match/synchronize trades with any other person for any thinly traded shares.</li>
    <li>Don’t indulge in any trading activity which results in the disturbance of market equilibrium in any manner including manipulation of the price of any scripts.</li>
    <li>Don’t get carried away by luring advertisements, if any.</li>
    <li>Don’t make a cash payment or issue a cheque in the name of any employee of Stock Wise IQ and Research Services or any other person in respect of the transactions.</li>
    <li>Don’t issue blank/bearer cheques to anyone.</li>
  </ul>
</section>*/}







<Section
  title="Secure Fund Transfer"
  content={[
    "Payment for all research services should be made in the current account of Stock Wise IQ and Research Services only. No payment should be made in any account of an employee/associate of Stock Wise IQ Services and Research Services or any other individual under any condition.",
    "In case of payment through Pay Order, Demand Draft, Banker’s Cheque, NEFT, or RTGS, provide the following proof of payment:",
    "• Certificate from the issuing bank on its letterhead or a plain paper with the seal of the issuing bank.",
    "• Certified copy of the requisition slip (portion which is retained by the bank) to issue the instrument.",
    "• Certified copy of the passbook/bank statement for the account debited to issue the instrument.",
    "• Authentication of the bank account number debited and name of the account holder by the issuing bank on the reverse of the instrument.",
    "• Track your ledger regularly to check the credit for payment of funds."
  ]}
/>




{/*<Section
  title="GENERAL PRACTICE WHILE YOU TRADE"
  content={[
    <>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>#</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>DO’s</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>DON’Ts</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>1</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Give unambiguous instructions to your broker while placing orders over the phone with your broker.
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              In any circumstance, do not reveal your login credentials to any other person, not even a Stock Wise IQ and Research Services representative.
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>2</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              You will be solely responsible for all transactions effected by internet trading. Therefore, change your password every fortnight.
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}></td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>3</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Be aware of the risk associated with the asset classes you are trading in the market and margin calls on them. In case of inadequate margin or non-payment of margin in your account, your positions will be squared off by the Risk Management team of your broker.
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}></td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>4</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Maintain adequate margins at all points of time. In case of margin shortfall or delay in payments, your outstanding position will be squared up by your broker.
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}></td>
          </tr>
        </tbody>
      </table>
    </>
  ]}
/>*/}








{/*<Section
  title="HOW CAN YOU STAY PROTECTED AT ALL TIMES?"
  content={[
    <>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>#</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>DO’s</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>DON’Ts</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>1</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Forward suspicious emails asking for sensitive information to compliance@easyshareservices.co.in
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Do not reveal your personal information such as Customer IDs, Passwords, and One Time Passwords (OTP) to anybody over the phone, on the internet, or via email.
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>2</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Write to us at compliance@easyshareservices.co.in, if you notice a duplicate Stock Wise IQ and Research Services or webpage.
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Do not open or click on attachments included in emails from organizations or people you don’t know.
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>3</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Call us on 9076144048 right away, if you’ve provided sensitive account information to an unauthorized person, or to report a fraud.
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Do not enable the ‘Auto Run’ feature in Windows systems.
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>4</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Install and update good-quality antivirus software.
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Install and update good-quality antivirus software.
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>5</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Use only devices (like USBs, external hard drives, and smartphones) that you completely trust.
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Use an outdated web browser or one that isn’t up to date.
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>6</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Exercise caution when using the internet in public places such as internet cafes and airport lounges.
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Do not divulge personal information on social media.
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>7</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Type the entire Stock Wise IQ and Research Services address (http://stockwiseiq.in/) into your browser to avoid being misdirected to a bogus site when you use the search option.
            </td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Do not disclose personal or business information via a website link attached to an email.
            </td>
          </tr>
          <tr>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>8</td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}></td>
            <td style={{ border: "1px solid #ccc", padding: "8px" }}>
              Do not trust a site appearing to belong to Stock Wise IQ and Research Services if it doesn’t start with the ‘HTTPS’ prefix and doesn’t have a padlock symbol.
            </td>
          </tr>
        </tbody>
      </table>
    </>
  ]}
/>*/}





<Section
  title="CUSTOMER AWARENESS OF SECURITY"
  content={[
    "Let’s face it, hackers are smart, and they’re only getting better by the minute. So, while we work hard to keep the bad guys at bay, here’s what you can do to stay protected at all times.",
    "Beware of fraud:",
    "• Don’t provide personal information such as Customer IDs, Passwords, and One Time Passwords (OTP) to anybody over the phone, on the internet, or via email.",
    "• Don’t open or click on attachments included in emails from organizations or people you don’t know.",
    "How to detect a fake email or website:",
    "• A message stating that your account may have been compromised, and asking for personal information.",
    "• An email promising prize money for completing a survey or answering questions that compel you to reveal personal information.",
    "• An email directing you to a fake website designed to look like the real thing.",
    "How fraudsters may try to trick you:",
    "• Phishing: Fake emails appearing to be sent by a credible source to compel you to reveal personal information.",
    "• Vishing: Phone calls by people pretending to work for Easy Share Services or another legitimate business, asking you to reveal personal information.",
    "• Trojan / Virus: Programs inadvertently installed on your computer to steal sensitive information or spy on you.",
    "• Ransomware: Malware that infects your computer, blocks access to files, and demands money to regain access.",
    "• Spyware: Software that secretly monitors activity on your computer and reports back to the fraudster.",
    "How you can secure your passwords:",
    "• Ignore requests from organizations or individuals requesting you to verify your passwords or PINs.",
    "• Memorize your passwords instead of writing them down, and don’t share them with anybody.",
    "• Change your passwords every 90 days or less.",
    "• Use a combination of letters, numbers, and special characters with a mix of upper- and lower-case letters.",
    "• Avoid using family names, pets’ names, important dates, common names, or words in foreign languages.",
    "How we’re working to keep you safe:",
    "• Security Implementations: All systems are secured using firewalls, intrusion detection/prevention systems, and anti-malware solutions.",
    "• Website Certificate: The SSL Certificate provides visual indicators (green address bar/padlock) verifying the website’s authenticity. Do not log in if the padlock or address bar turns red or appears broken."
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
