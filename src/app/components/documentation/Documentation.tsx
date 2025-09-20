import UserConsentForm from "../ConsentForm"

export const Documentation = () => {
    return (
        <div className="bg-body-bg md:pt-0 pt-12">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) p-6 lg:pt-44 pt-16">
                <div className="grid grid-cols-12 gap-6">

                    {/* User Consent & Terms Section */}
                    <div className="lg:col-span-12 col-span-12 mb-10">
                        <h2 className="text-2xl font-semibold mb-6">User Consent & Terms</h2>
                        <div className="bg-lightblue/10 p-6 rounded-2xl max-h-[500px] overflow-y-auto text-white text-sm space-y-4">

                            <p>By visiting/Using/accessing our website stockwiseiq.in and by making payment for a subscription of any of our research services, you are agreeing to be bound by the following terms and conditions and all other terms and conditions, Legal Disclaimer, Disclosures, Policies and User Consent of Stock Wise IQ firm mentioned on our official website stockwiseiq.in.</p>

                            <p>We may change these terms and conditions and all other terms and conditions, Legal Disclaimer, Disclosures, Policies, and User Consent, at any time. Your continued use of our website and subscription to any of our research services means that you accept any new or modified terms and conditions and all other terms and conditions, Legal Disclaimer, Disclosures, Policies, and User Consent that we come up with. Please re-visit the Terms and Conditions, ‘Legal Disclaimer’, ‘Disclosure’, ‘User Consent, ‘Refund Policy’, and ‘Privacy Policy’ Links on our website from time to time to stay abreast of any changes that we may introduce.</p>

                            <p>The term Stock Wise IQ firm (stockwiseiq.in) is used throughout this entire document to refer to the website and its owners/proprietor, and the employees and associates of the owner. The words ‘You’ refer to the viewer/user/subscriber of Stock Wise IQ firm website /research services.</p>

                            <p>You hereby declare that the details provided by you at the time of subscription to our services are true and correct to the best of your knowledge and belief and you undertake to inform you of any changes therein. In case any of the above information is found to be false or misleading, you are aware that you may be held liable for it.</p>

                            <p>You understand and accept that trading is a risky activity that involves the risk of Loss of partial or complete capital and that there is no guarantee of profits or returns after subscribing to any of Stock Wise IQ research alerts services.</p>

                            <p>You understand and accept that the service provided by Stock Wise IQ is general trading technical analysis research and is not investment advice. The final decision to take or not to take any trade is completely yours. Also, the decision to trade the quantity of stocks/ FNO lots to be traded by referring to our research reports/alerts will also be completely yours. You accept the entire responsibility for any gains or losses that arise out of your trading activities.</p>

                            <p>You understand and accept that the service provided by Stock Wise IQ is purely based on the market research and analysis and pertains to the opinion of the research analyst based on prevalent market conditions. The service is only a research recommendation service and not an investment advisory service. The final decision to take or not to take any trade based on the provided research recommendations is completely yours. Also, the decision to trade the number of stocks/F&O lots by referring to our research reports/alerts will also be completely yours. You accept the entire responsibility for any gains or losses that arise out of your trading activities.</p>

                            <p>You understand and agree that Stock Wise IQ Research Analyst firm and/or its owner/proprietor/managers/employees/associates do not provide any assurance or guarantee of accuracy or consistency of any our research alerts/service. Any accuracy level communicated to the user either in written or verbal or in our advertisements/website is merely for indicative purpose only.</p>

                            <p>You understand and agree that the accuracy level/percentage of any of our research services/alerts may vary from time to time and there is no commitment from Stock Wise IQ Research Analyst firm and/or its owner/proprietor/managers/employees/associates to deliver you research services/alerts with a fixed accuracy level/percentage.</p>

                            <p>You understand that for all trades taken by you based on our research recommendations, you will be held responsible for the outcome of the trade/investment either resulting in a gain or loss. You agree to take complete responsibility for the outcome of all the trades placed in your Demat account/trading account (Broker Account) based on our research recommendations during your tenure of your subscription period with Stock Wise IQ.</p>

                            <p>You understand that the service provided by Stock Wise IQ firm is only a research service and is meant only for reference. You understand and accept that the service provided by Stock Wise IQ firm is not an Investment Advice and all decisions to trade/invest in any stock are solely yours and any loss/ gain that may arise out of such trades/ investments are solely your responsibility/ liability.</p>

                            <p>You agree to all Terms and Conditions, Disclosures, Disclaimers, Policies, and User Consent of Stock Wise IQ firm and you know very well about the risk associated with trading & investing in the stock market and still you wish to subscribe to the research services of Stock Wise IQ. You have been informed completely about all the aspects of the services provided by Stock Wise IQ firm including the risks associated with trading and investing in the Stock Market. You confirm and agree that you have taken the subscription of research services of Stock Wise IQ firm after fully understanding the risks involved in Trading and Investing. You confirm and accept that you do not expect a fixed return or a guaranteed return from the research alerts service subscribed by you and you fully understand that you might lose your partial or entire capital in trading & investing by referring to research services/ reports/ alerts of Stock Wise IQ Firm.</p>

                            <p>You have read and accepted all terms & conditions, legal disclaimer, Refund Policy, Privacy Policy, and User Consent of Stock Wise IQ firm mentioned on our official website having domain name stockwiseiq.in.</p>

                            <p>Both parties agree to engage in online conciliation and/or arbitration through participation in the ODR Portal, or by adhering to the dispute resolution process outlined in SEBI circular no. SEBI/HO/OIAE/OIAE_IAD-1/P/CIR/2023/131 dated July 31, 2023, concerning the "Online Resolution of Disputes in the Indian Securities Market".</p>

                            <p>To prevent fraud, identity theft, money laundering, or client duplication, we may obtain your basic KYC documents from an Authorized KRA (KYC Registration Agency) for official purposes and records. By signing this user consent, you are giving your agreement to this practice.</p>

                            <p>We request you to acknowledge and confirm all the terms and conditions mentioned above in this document by clicking on the “Yes I Agree” button below in this document. Stock Wise IQ Firm will consider these details and your consent/ acceptance of all the above terms and conditions to be final and will be taken on an as-is basis for all our services and products to which you may subscribe with us.  On receipt or non-receipt of your confirmation to the Terms and Conditions of the above document, the above consent/ confirmation will be considered true and will be used in all our active records.</p>

                        </div>
                    </div>

                    {/* User Consent Form */}
                    <div className="lg:col-span-12 col-span-12">
                        <UserConsentForm />
                    </div>

                </div>
            </div>
        </div>
    )
}
