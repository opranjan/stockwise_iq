'use client'
import React, { useState, useEffect } from 'react'

const UserConsentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phnumber: '',
    agentName: '',
    panFile: null as File | null,
    aadhaarFront: null as File | null,
    aadhaarBack: null as File | null,
    consent: false,
  })
  const [submitted, setSubmitted] = useState(false)
  const [showThanks, setShowThanks] = useState(false)
  const [loader, setLoader] = useState(false)
  const [isFormValid, setIsFormValid] = useState(false)

  useEffect(() => {
    const isValid =
      formData.name.trim() !== '' &&
      formData.email.trim() !== '' &&
      formData.phnumber.trim() !== '' &&
      formData.agentName.trim() !== '' &&
      formData.consent
    setIsFormValid(isValid)
  }, [formData])

  // ✅ Single universal change handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement // narrow to input

    const { name, value, type } = target

    if (type === 'checkbox') {
      setFormData((prev) => ({ ...prev, [name]: target.checked }))
    } else if (type === 'file') {
      setFormData((prev) => ({ ...prev, [name]: target.files?.[0] || null }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const reset = () => {
    setFormData({
      name: '',
      email: '',
      phnumber: '',
      agentName: '',
      panFile: null,
      aadhaarFront: null,
      aadhaarBack: null,
      consent: false,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoader(true)
    try {
      const formPayload = new FormData()
      formPayload.append('Name', formData.name)
      formPayload.append('Email', formData.email)
      formPayload.append('PhoneNo', formData.phnumber)
      formPayload.append('AgentName', formData.agentName)
      if (formData.panFile) formPayload.append('PAN', formData.panFile)
      if (formData.aadhaarFront) formPayload.append('AadhaarFront', formData.aadhaarFront)
      if (formData.aadhaarBack) formPayload.append('AadhaarBack', formData.aadhaarBack)
      formPayload.append('Consent', formData.consent ? 'Yes' : 'No')

      const res = await fetch('https://formsubmit.co/ajax/bhainirav772@gmail.com', {
        method: 'POST',
        body: formPayload,
      })
      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
        setShowThanks(true)
        reset()
        setTimeout(() => setShowThanks(false), 5000)
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoader(false)
    }
  }

  return (
    <section id='user-consent' className='scroll-mt-14'>
      <div className='container'>
        <div className='relative'>
          <h2 className='mb-9 capitalize text-2xl font-semibold'>User Consent Form</h2>
          <div className='relative border border-lightblue/35 px-6 py-8 rounded-2xl'>
            <form onSubmit={handleSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              {/* Name */}
              <div>
                <label className='pb-2 inline-block text-base text-lightpurple'>Name *</label>
                <input
                  type='text'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  placeholder='Enter your name'
                  className='w-full text-base px-4 rounded-2xl py-2.5 border-lightblue/35 border focus:border-primary focus:outline-0 placeholder:text-lightsky/40 text-white'
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className='pb-2 inline-block text-base text-lightpurple'>Email *</label>
                <input
                  type='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  placeholder='Enter your email'
                  className='w-full text-base px-4 rounded-2xl py-2.5 border-lightblue/35 border focus:border-primary focus:outline-0 placeholder:text-lightsky/40 text-white'
                  required
                />
              </div>

              {/* Phone Number */}
              <div>
                <label className='pb-2 inline-block text-base text-lightpurple'>Phone Number *</label>
                <input
                  type='tel'
                  name='phnumber'
                  value={formData.phnumber}
                  onChange={handleChange}
                  placeholder='Your Phone Number'
                  className='w-full text-base px-4 rounded-2xl py-2.5 border-lightblue/35 border focus:border-primary focus:outline-0 placeholder:text-lightsky/40 text-white'
                  required
                />
              </div>

              {/* Agent Name */}
              <div>
                <label className='pb-2 inline-block text-base text-lightpurple'>Agent's Name *</label>
                <input
                  type='text'
                  name='agentName'
                  value={formData.agentName}
                  onChange={handleChange}
                  placeholder="Agent's Name"
                  className='w-full text-base px-4 rounded-2xl py-2.5 border-lightblue/35 border focus:border-primary focus:outline-0 placeholder:text-lightsky/40 text-white'
                  required
                />
              </div>

              {/* File Uploads */}
              <div>
                <label className='pb-2 inline-block text-base text-lightpurple'>Upload PAN Card</label>
                <input type='file' name='panFile' onChange={handleChange} className='text-white w-full' />
              </div>

              <div>
                <label className='pb-2 inline-block text-base text-lightpurple'>Upload Aadhaar Front</label>
                <input type='file' name='aadhaarFront' onChange={handleChange} className='text-white w-full' />
              </div>

              <div>
                <label className='pb-2 inline-block text-base text-lightpurple'>Upload Aadhaar Back</label>
                <input type='file' name='aadhaarBack' onChange={handleChange} className='text-white w-full' />
              </div>

              <div className='flex items-center'>
                <input
                  type='checkbox'
                  name='consent'
                  checked={formData.consent}
                  onChange={handleChange}
                  required
                  className='mr-2'
                />
                <span className='text-white/80 text-sm'>
                  Yes, I agree with all the policies, Privacy Policy, and Terms & Conditions.
                </span>
              </div>

              <div className='md:col-span-2'>
                <p className='text-xs text-white/50 mb-2'>
                  Note: Our Research alerts will be provided only after successful acceptance of User Consent.
                </p>
                <button
                  type='submit'
                  disabled={!isFormValid || loader}
                  className={`w-full border leading-none px-6 text-lg font-medium py-4 rounded-full ${
                    !isFormValid || loader
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-primary border-primary text-white hover:bg-transparent hover:text-primary cursor-pointer'
                  }`}
                >
                  {loader ? 'Submitting...' : 'Submit'}
                </button>
              </div>
            </form>
          </div>

          {showThanks && (
            <div className='text-white bg-primary rounded-full px-4 text-lg mb-4.5 mt-4 flex items-center gap-2'>
              Thank you for submitting your consent! We will get back to you soon.
              <div className='w-3 h-3 rounded-full animate-spin border-2 border-lightblue border-t-transparent'></div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default UserConsentForm
