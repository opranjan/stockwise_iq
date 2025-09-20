import { NextResponse } from 'next/server'

import { FaqType } from '@/app/types/faq'
import { FeatureType } from '@/app/types/features'
import { FooterType } from '@/app/types/footerlink'
import { Footerlinklegal } from '@/app/types/footerlinklegal'
import { HeaderItem } from '@/app/types/menu'
import { SocialType } from '@/app/types/sociallink'
import { WorkType } from '@/app/types/work'

const Headerdata: HeaderItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#features-section' },
  { label: 'Packages', href: '/#features-section' },
  { label: 'FAQs', href: '/#faq-section' },
  { label: 'Contact Us', href: '/#contact' },
  { label: 'User Consent', href: '/user-consent' },
]

const Companiesdata: { imgSrc: string }[] = [
  {
    imgSrc: '/images/companies/birdseye.svg',
  },
  {
    imgSrc: '/images/companies/break.svg',
  },
  {
    imgSrc: '/images/companies/keddar.svg',
  },
  {
    imgSrc: '/images/companies/shield.svg',
  },
  {
    imgSrc: '/images/companies/tandov.svg',
  },
  {
    imgSrc: '/images/companies/tree.svg',
  },
]

const workdata: WorkType[] = [
  {
    imgSrc: '/images/work/icon-one.svg',
    heading: 'Complete Support on Daily Basis',
    subheading: 'Get 24/7 support for all your trading needs.',
  },
  {
    imgSrc: '/images/work/icon-two.svg',
    heading: 'SEBI Registered',
    subheading: 'We are fully SEBI registered to ensure secure and compliant trading.',
  },
  {
    imgSrc: '/images/work/icon-three.svg',
    heading: 'Risk Managed Calls with Target and Stop Loss',
    subheading: 'Our calls come with clear risk management guidelines to protect your investment.',
  },
];


const Featuresdata: FeatureType[] = [
  {
    imgSrc: '/images/features/featureOne.svg',
    heading: 'Professional Insights',
    subheading:
      'Backed by years of industry experience and actionable data to help you make informed trading decisions.',
  },
  {
    imgSrc: '/images/features/featureTwo.svg',
    heading: 'Trusted Platform',
    subheading:
      'User-friendly trading tools for seamless decision-making and managing your investments effectively.',
  },
  {
    imgSrc: '/images/features/featureThree.svg',
    heading: 'Community of Traders',
    subheading:
      'Join a growing network of traders achieving consistent success and sharing valuable market insights.',
  },
]


const Faqdata: FaqType[] = [
  {
    heading: '1. What is stock advisory?',
    subheading:
      'Stock advisory services provide expert recommendations, research reports, and insights to help investors make informed decisions in the stock market.',
  },
  {
    heading: '2. How do I use stock recommendations?',
    subheading:
      'You can follow the stock calls and recommendations provided by our experts to make investment decisions. Always assess your risk profile and investment goals before taking action.',
  },
  {
    heading: '3. How long should I hold the recommended stocks?',
    subheading:
      'The holding period depends on the target and stop-loss provided in the advisory. Some calls are short-term for quick gains, while others are long-term investments. Follow the guidance provided with each recommendation.',
  },
]


const Sociallinkdata: SocialType[] = [
  { imgsrc: '/images/footer/insta.svg', href: 'https://instagram.com/' },
  { imgsrc: '/images/footer/dribble.svg', href: 'https://dribble.com/' },
  { imgsrc: '/images/footer/twitter.svg', href: 'https://twitter.com/' },
  { imgsrc: '/images/footer/youtube.svg', href: 'https://youtube.com/' },
]

const Footerlinkdata: FooterType[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#exchange-section' },
  { label: 'Packages', href: '/#features-section' },
  { label: 'FAQ', href: '/#faq-section' },
  { label: 'Contact Us', href: '/#contact' },
]




// ⚖️ Legal & Compliance links
const Footerlinklegaldata: Footerlinklegal[] = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { label: 'Disclosure', href: '/disclosure' },
  { label: 'Redressal Grievances', href: '/grievances' },
  { label: 'Legal Disclaimer', href: '/legal-disclaimer' },
  { label: 'Refund Policy', href: '/refund-policy' },
  { label: 'Investor Charter', href: '/investor-charter' },
  { label: "Do's & Don’t", href: '/dos-and-donts' },
  { label: 'Ad Disclaimer', href: '/ad-disclaimer' },
]
export const GET = async () => {
  return NextResponse.json({
    Headerdata,
    Companiesdata,
    workdata,
    Featuresdata,
    Faqdata,
    Sociallinkdata,
    Footerlinkdata,
    Footerlinklegaldata
  })
}
