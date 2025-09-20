'use client'

import { FooterType } from '@/app/types/footerlink'
import { Footerlinklegal } from '@/app/types/footerlinklegal'
import { SocialType } from '@/app/types/sociallink'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { saveAs } from "file-saver";
import { Document, Packer, Paragraph, TextRun } from "docx";


const Footer = () => {
  const [sociallink, setSociallink] = useState<SocialType[]>([])
  const [footerlink, setFooterlink] = useState<FooterType[]>([])
   const [footerlinklegaldata, setFooterlinklegaldata] = useState<Footerlinklegal[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/page-data')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setSociallink(data.Sociallinkdata)
        setFooterlink(data.Footerlinkdata)
        setFooterlinklegaldata(data.Footerlinklegaldata)
      } catch (error) {
        console.error('Error fetching service', error)
      }
    }
    fetchData()
  }, [])




const handleLegalClick = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
  if (href === '/disclosure') {
    e.preventDefault(); // Prevent navigation
    const link = document.createElement('a');
    link.href = '/doc/Standard Disclosures.docx';
    link.download = 'Standard Disclosures.docx';
    link.click();
  } else if (href === '/grievances') {
    e.preventDefault(); // Prevent navigation
    const link = document.createElement('a');
    link.href = '/doc/Redressal Grievances SWIQ.docx';
    link.download = 'Redressal Grievances SWIQ.docx';
    link.click();
  } else if(href==='/investor-charter'){
      e.preventDefault(); // Prevent navigation
    const link = document.createElement('a');
    link.href = '/doc/INVESTOR CHARTER.pdf';
    link.download = 'INVESTOR CHARTER.pdf';
    link.click();
  }
  // Else, allow normal navigation for other links
};


  return (
    <footer className='bg-body-bg relative pt-10'>
      <div className='bg-linear-to-r from-primary to-secondary hidden lg:block absolute w-full h-full top-0 -left-1/2 blur-390'></div>
      <div className='container relative z-10 pb-16'>
        <div className='grid grid-cols-1 gap-y-10 md:gap-x-16 sm:grid-cols-2 lg:grid-cols-12 xl:gap-x-8'>
          <div className='lg:col-span-4 sm:col-span-2'>
            <img
              className='block h-30 w-50px mb-4'
              src={'/images/logo/stockwiselogo.png'}
              alt='Crypto-Logo'
            />
            <p className='text-white/60 text-sm font-normal max-w-96 leading-7 mb-7'>
              {' '}
              Stock Wise IQ offers expert insights and tailored strategies for navigating the financial markets. Our team is dedicated to providing you with the tools and knowledge you need to make informed investment decisions and achieve your financial goals.

Investments in securities market are subject to market risks. Read all the related documents carefully before investing. Registration granted by SEBI, membership of BSE and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors


            </p>
            <div className='flex gap-4'>
              {sociallink.map((items, i) => (
                <Link href={items.href} key={i}>
                  <img
                    src={items.imgsrc}
                    alt={items.imgsrc}
                    className='hover:opacity-70'
                  />
                </Link>
              ))}
            </div>
          </div>
          <div className='group relative lg:col-span-2'>
            <p className='text-white text-xl font-medium mb-9'>Useful Links</p>
            <ul>
              {footerlink.map((product, i) => (
                <li key={i} className='mb-5'>
                  <Link
                    href={product.href}
                    className='text-white/60 text-sm font-normal mb-6 space-links hover:text-primary'>
                    {product.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        






             <div className='group relative lg:col-span-2'>
            <p className='text-white text-xl font-medium mb-9'>Support</p>
            <ul>
              {footerlinklegaldata.map((product, i) => (
                <li key={i} className='mb-5'>
                  <Link
                    href={product.href}
                     onClick={(e) => handleLegalClick(product.href, e)}
                    className='text-white/60 text-sm font-normal mb-6 space-links hover:text-primary'>
                    {product.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>



            <div className='lg:col-span-4'>
            <p className='text-white text-xl font-medium mb-9'>Contact Us</p>
            <Link
              href={'tel:(406) 555-012'}
              className='text-white/60 hover:text-primary text-sm font-normal mb-6 flex gap-2 w-fit'>
              <Image
                src={'/images/footer/number.svg'}
                alt='number-icon'
                width={20}
                height={20}
              />
              (406) 555-012
            </Link>
            <Link
              href={'mailto:tim.jennings@example.com'}
              className='text-white/60 hover:text-primary text-sm font-normal mb-6 flex gap-2 w-fit'>
              <Image
                src={'/images/footer/email.svg'}
                alt='email-icon'
                width={20}
                height={20}
              />
              tim.jennings@example.com
            </Link>
            <div className='text-white/60 text-sm font-normal mb-6 flex gap-2'>
              <Image
                src={'/images/footer/address.svg'}
                alt='address-icon'
                width={20}
                height={20}
              />
              Elgin St. Celina, Delaware 10299
            </div>
          </div>
      





        </div>
      </div>
      <div className='py-8 px-4 border-t border-t-lightblue'>
        <p className='text-center text-white'>
          @2025 - All Rights Reserved by{' '}
          <Link
            href='https://stockwiseiq.com/'
            target='_blank'
            className='hover:text-primary'>
            {' '}
            stockwiseiq
          </Link>
        </p>
      </div>
    </footer>
  )
}

export default Footer
