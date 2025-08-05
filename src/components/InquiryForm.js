'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { industryOptions, interestCategories } from '@/data/getStartedData'
import { sanitizeInput, validateEmail, validatePhone, validateName } from '@/utils/validation'
import { logger } from '@/utils/logger'
import GetStartedIcon from './GetStartedIcon'

export default function InquiryForm({ isVisible, onClose }) {
  // --- Reset form state when modal is opened ---
  useEffect(() => {
    if (isVisible) {
      setStep(1);
      setGroupedStep(0);
      setFormData({
        industry: '',
        interest: '',
        otherIndustry: '',
        otherInterest: '',
        name: '',
        email: '',
        phone: '',
        company: '',
        communication: [],
      });
      setErrors({});
      setIsSubmitting(false);
    }
  }, [isVisible]);
  const [groupedStep, setGroupedStep] = useState(0);
  // Three grouped steps for the multi-step form
  const groupedSteps = [
    [ // Step 2: business info
      {
        name: 'businessDescription',
        label: "Can you briefly describe your business and what you offer?",
        type: 'textarea',
      },
      {
        name: 'projectGoals',
        label: "What are your main goals for this project?",
        type: 'textarea',
        placeholder: "e.g. increase visibility, generate leads, modernise online presence"
      },
      {
        name: 'targetAudience',
        label: "Who is your target audience or ideal customer?",
        type: 'textarea',
      },
      {
        name: 'previousExperience',
        label: "Have you previously worked with a freelancer/agency for this type of service?",
        type: 'textarea',
        sublabel: "(If so, what did/didn't work?)"
      },
    ],
    [ // Step 3: branding/content/inspiration/platforms
      {
        name: 'branding',
        label: "Do you have existing branding (logo, colours, fonts) you'd like us to follow?",
        type: 'textarea',
      },
      {
        name: 'contentReady',
        label: "Do you have content ready, or would you need help creating it?",
        type: 'textarea',
        sublabel: "(text, images, videos, product info, etc.)"
      },
      {
        name: 'inspiration',
        label: "Are there any examples or competitors’ websites/socials you like for inspiration?",
        type: 'textarea',
      },
      {
        name: 'existingPlatforms',
        label: "Do you have access to any existing platforms you'd like us to work with?",
        type: 'textarea',
        sublabel: "(e.g. your current website, social media accounts, Google Analytics/Search Console)"
      },
    ],
    [ // Step 4: dates/budget/communication/notes
      {
        name: 'dates',
        label: "What’s your preferred start date and ideal launch/completion date?",
        type: 'input',
        placeholder: "Start date, launch date, etc."
      },
      {
        name: 'budget',
        label: "Do you have a budget range in mind for this project?",
        type: 'currency',
        placeholder: "e.g. 5000"
      },
      {
        name: 'communication',
        label: "What’s your preferred method of communication?",
        type: 'checkbox',
        options: [
          { value: 'Email', label: 'Email' },
          { value: 'Phone', label: 'Phone' },
          { value: 'Zoom', label: 'Zoom' },
          { value: 'Microsoft Teams', label: 'Microsoft Teams' },
          { value: 'WhatsApp', label: 'WhatsApp' },
          { value: 'Other', label: 'Other' },
        ]
      },
      {
        name: 'additionalNotes',
        label: "Is there anything else you'd like us to know before we get started?",
        type: 'textarea',
      },
    ],
  ];
  const currentGroup = groupedSteps[groupedStep];

  const handleGroupedInput = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => {
        let next = Array.isArray(prev.communication) ? [...prev.communication] : [];
        if (checked) {
          if (!next.includes(value)) next.push(value);
        } else {
          next = next.filter(v => v !== value);
        }
        return { ...prev, communication: next };
      });
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = (e) => {
    e.preventDefault();
    const newErrors = {};
    currentGroup.forEach(q => {
      if (
  q.type === 'checkbox' ?
    (!formData[q.name] || formData[q.name].length === 0)
  :
    (!formData[q.name] || (typeof formData[q.name] === 'string' && formData[q.name].trim().length === 0))
) {
        newErrors[q.name] = 'This field is required';
      }
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    if (groupedStep < groupedSteps.length - 1) {
      setGroupedStep(gs => gs + 1);
    } else {
      setStep(3); // advance to main step 3
    }
  };

  const handleBack = (e) => {
    e.preventDefault();
    if (groupedStep > 0) {
      setGroupedStep(gs => gs - 1);
    } else {
      setStep(1); // go back to previous main step
    }
  };


  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    industry: '',
    interest: '',
    otherIndustry: '',
    otherInterest: '',
    name: '',
    email: '',
    phone: '',
    company: '',
    communication: [],
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  // Local state for service input in step 2
  const [serviceInput, setServiceInput] = useState('');

  const otherIndustryRef = useRef(null)
  const otherInterestRef = useRef(null)

  // Add validation for 'Other' industry before proceeding to step 2
  const [showOtherIndustryInput, setShowOtherIndustryInput] = useState(false)

  useEffect(() => {
    // Auto focus the other industry field when step 2 is shown and industry is 'other'
    if (step === 2 && formData.industry === 'other' && otherIndustryRef.current) {
      otherIndustryRef.current.focus()
    }
  }, [step, formData.industry])

  useEffect(() => {
    // Auto focus the other interest field on mobile when it appears
    if (formData.interest === 'Other' && otherInterestRef.current) {
      otherInterestRef.current.focus()
      // Smooth scroll to the input field on mobile
      if (window.innerWidth <= 768) {
        otherInterestRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [formData.interest])

  const handleChange = (e) => {
    const { name, value } = e.target
    // Only sanitize on form submission, allow free text input
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Sanitize all inputs before submission
    const sanitizedData = {
      ...formData,
      industry: Array.isArray(formData.industry) ? formData.industry[0] : formData.industry,
      interest: Array.isArray(formData.interest) ? formData.interest.join(', ') : formData.interest,
      preferredTime: Array.isArray(formData.preferredTime)
        ? formData.preferredTime.filter(Boolean)
        : formData.preferredTime,
      communication: Array.isArray(formData.communication) ? formData.communication.join(', ') : formData.communication,
      name: sanitizeInput(formData.name),
      email: sanitizeInput(formData.email),
      phone: sanitizeInput(formData.phone),
      company: sanitizeInput(formData.company),
      jobTitle: sanitizeInput(formData.jobTitle),
      otherIndustry: sanitizeInput(formData.otherIndustry),
      otherInterest: sanitizeInput(formData.otherInterest),
      message: sanitizeInput(formData.message),
    }

    // Validate required fields
    const newErrors = {}
    if (!validateName(sanitizedData.name)) {
      newErrors.name = 'Please enter a valid name (minimum 2 characters)'
    }
    if (!validateEmail(sanitizedData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    if (sanitizedData.phone && !validatePhone(sanitizedData.phone)) {
      newErrors.phone = 'Please enter a valid phone number'
    }

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) {
      logger.warning('Form validation failed', { errors: newErrors })
      return
    }

    setIsSubmitting(true)

    try {
      // Use sanitized data for submission
      logger.info('Form submitted', { data: sanitizedData })

      // Send to API route for email delivery
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(sanitizedData)
      })
      const result = await response.json()
      if (!response.ok) {
        setErrors({ submit: result.error || 'Failed to submit form. Please try again later.' })
        logger.error('API submission failed', { error: result.error })
        setIsSubmitting(false)
        return
      }

      setStep(4)
    } catch (error) {
      logger.error('Form submission failed', { error: error.message })
      setErrors({
        submit: 'Failed to submit form. Please try again later.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleIndustrySelect = (industry) => {
    if (industry === 'other') {
      setFormData(prev => ({ ...prev, industry: industry }))
      setShowOtherIndustryInput(true)
    } else {
      setFormData(prev => ({ ...prev, industry: industry }))
      setShowOtherIndustryInput(false)
      setStep(2)
      logger.info('Industry selected', { industry })
    }
  }

  const handleOtherIndustryContinue = (e) => {
    e.preventDefault()
    const trimmed = formData.otherIndustry.trim()
    let newErrors = { ...errors }
    if (!trimmed) {
      newErrors.otherIndustry = 'Please specify your industry.'
    } else if (trimmed.length > 50) {
      newErrors.otherIndustry = 'Industry must be 50 characters or less.'
    } else {
      delete newErrors.otherIndustry
    }
    setErrors(newErrors)
    if (!newErrors.otherIndustry) {
      setStep(2)
      setShowOtherIndustryInput(false)
      logger.info('Other industry specified', { otherIndustry: trimmed })
    }
  }

  const handleInterestSelect = (interest) => {
    setFormData(prev => ({ 
      ...prev, 
      interest: interest
    }))
    if (interest !== 'Other') {
      setStep(3)
    }
  }

  const handleOtherInterestSubmit = (e) => {
    e.preventDefault()
    const trimmed = formData.otherInterest.trim()
    let newErrors = { ...errors }
    if (!trimmed) {
      newErrors.otherInterest = 'Please specify your interest.'
    } else if (trimmed.length > 500) {
      newErrors.otherInterest = 'Interest must be 500 characters or less.'
    } else {
      delete newErrors.otherInterest
    }
    setErrors(newErrors)
    if (!newErrors.otherInterest) {
      setStep(3)
    }
  }

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
<motion.div
  initial={{ opacity: 0, scale: 0.98 }}
  animate={{ opacity: 1, scale: 1 }}
  exit={{ opacity: 0, scale: 0.98 }}
  transition={{ duration: 0.28, ease: 'easeInOut' }}
  className="space-y-6"
>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Which service are you interested in?</h2>
            {/* Reset 'Something Else' lock if returning to this step */}
            {typeof step !== 'undefined' && step === 1 && Array.isArray(formData.interest) && formData.interest[0] === 'Something Else' && formData.interest.length === 1 && (
              (() => { setTimeout(() => setFormData(prev => ({ ...prev, interest: [] })), 0); return null; })()
            )}
            <div className="flex flex-col gap-4 max-w-2xl mx-auto">
              {[
                { title: "Website Design", desc: "Beautiful, modern websites that engage and convert." },
                { title: "SEO Optimization", desc: "Boost your visibility and reach your audience." },
                { title: "Social Media Management", desc: "Grow your brand and connect with customers." },
              ].map((service) => {
                // If 'Something Else' is selected, dim/disable all other options
                const somethingElseSelected = Array.isArray(formData.interest) && formData.interest[0] === 'Something Else';
                const selected = Array.isArray(formData.interest) && formData.interest.includes(service.title);
                return (
                  <motion.button
                    key={service.title}
                    type="button"
                    tabIndex={0}
                    whileHover={!somethingElseSelected ? { scale: 1.02 } : {}}
                    whileTap={!somethingElseSelected ? { scale: 0.98 } : {}}
                    aria-pressed={selected}
                    onClick={() => {
                      if (somethingElseSelected) return;
                      setFormData(prev => {
                        const current = Array.isArray(prev.interest) ? prev.interest : [];
                        if (current.includes(service.title)) {
                          return { ...prev, interest: current.filter(s => s !== service.title) };
                        } else {
                          return { ...prev, interest: [...current, service.title] };
                        }
                      });
                    }}
                    disabled={somethingElseSelected}
                    className={`relative group w-full rounded-xl border-2 px-5 py-4 flex flex-col items-start shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all duration-300 bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900
                      ${selected ? 'border-gradient-to-r border-primary bg-gradient-to-br from-blue-100/70 to-indigo-100/80 dark:from-primary/10 dark:to-primary/30 shadow-lg scale-[1.01]' : 'border-gray-200 dark:border-gray-700 hover:border-primary hover:shadow-md hover:bg-gradient-to-br hover:from-blue-50/40 hover:to-indigo-50/40 dark:hover:from-primary/5 dark:hover:to-primary/10'}
                      ${somethingElseSelected ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                  >
                    <span className={`absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center bg-gradient-to-br from-primary to-indigo-500 shadow-md transition-opacity duration-200 ${selected ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
                      <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <div className="flex items-center mb-2">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-primary to-indigo-400 shadow text-white mr-3">
                        <GetStartedIcon name="lightbulb" className="w-5 h-5" />
                      </span>
                      <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 leading-snug">{service.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-1 min-h-[32px]">{service.desc}</p>
                  </motion.button>
                );
              })}
              {/* Divider for Something Else */}
              <div className="my-2 border-t border-gray-200 dark:border-gray-700 w-full" />
              {(() => {
                const otherSelected = Array.isArray(formData.interest) && formData.interest[0] === 'Something Else';
                const anyOtherSelected = Array.isArray(formData.interest) && formData.interest.length > 0 && formData.interest[0] !== 'Something Else';
                return (
                  <motion.button
                    key="Something Else"
                    type="button"
                    tabIndex={0}
                    whileHover={!anyOtherSelected ? { scale: 1.02 } : {}}
                    whileTap={!anyOtherSelected ? { scale: 0.98 } : {}}
                    aria-pressed={otherSelected}
                    onClick={() => {
                      if (anyOtherSelected) return;
                      setFormData(prev => ({ ...prev, interest: ["Something Else"] }));
                      handleIndustrySelect(["Something Else"]);
                    }}
                    disabled={anyOtherSelected}
                    className={`relative group w-full rounded-xl border-2 px-5 py-4 flex flex-col items-start shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all duration-300 bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900
                      ${otherSelected ? 'border-gradient-to-r border-primary bg-gradient-to-br from-blue-100/70 to-indigo-100/80 dark:from-primary/10 dark:to-primary/30 shadow-lg scale-[1.01]' : 'border-gray-200 dark:border-gray-700 hover:border-primary hover:shadow-md hover:bg-gradient-to-br hover:from-blue-50/40 hover:to-indigo-50/40 dark:hover:from-primary/5 dark:hover:to-primary/10'}
                      ${anyOtherSelected ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                  >
                    <div className="flex items-center mb-2">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-primary to-indigo-400 shadow text-white mr-3">
                        <GetStartedIcon name="lightbulb" className="w-5 h-5" />
                      </span>
                      <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 leading-snug">Something Else</h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-1 min-h-[32px]">Have another service in mind? Let us know.</p>
                    <span className="text-xs text-gray-400 mt-1">Selecting this will skip other options.</span>
                  </motion.button>
                );
              })()}
            </div>
            <button
              type="button"
              className="mt-8 w-full py-4 px-8 rounded-full bg-gradient-to-r from-primary to-indigo-500 text-white text-xl font-semibold shadow-lg hover:scale-[1.03] hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/70 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!Array.isArray(formData.interest) || formData.interest.length === 0}
              onClick={() => handleIndustrySelect(formData.interest)}
            >
              Continue
            </button>
            {showOtherIndustryInput && (
              <form onSubmit={handleOtherIndustryContinue} className="mt-6 max-w-2xl mx-auto">
                <label className="block text-lg font-medium text-gray-700 dark:text-gray-200 mb-2">What industry are you from?</label>
                <input
                  ref={otherIndustryRef}
                  type="text"
                  name="otherIndustry"
                  value={formData.otherIndustry}
                  onChange={handleChange}
                  className="w-full rounded-lg py-3 px-4 text-lg border-2 border-gray-700 dark:border-gray-400 shadow-sm focus:ring-primary focus:border-primary bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  placeholder="Please specify your industry"
                  required
                  maxLength={50}
                />
                {errors.otherIndustry && (
                  <p className="mt-2 text-sm text-red-600">{errors.otherIndustry}</p>
                )}
                <button
                  type="submit"
                  className="mt-4 w-full bg-primary text-white py-3 px-6 rounded-lg text-lg font-medium hover:bg-primary-dark transition-colors duration-300 disabled:opacity-50"
                  disabled={!formData.otherIndustry.trim() || formData.otherIndustry.trim().length > 50}
                >
                  Continue
                </button>
              </form>
            )}
          </motion.div>
        )

      case 2:
        return (
          <motion.div
            key="step-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="space-y-6"
            >
              {Array.isArray(formData.interest) && formData.interest[0] === 'Something Else' ? (
                <motion.form
                  key="something-else-form"
                  onSubmit={handleOtherInterestSubmit}
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
                >
                  <div>
                    <label className="block text-lg font-medium text-gray-700 dark:text-gray-200 mb-2">
                      What can we help you with?
                    </label>
                    <textarea
                      name="otherInterest"
                      value={formData.otherInterest}
                      onChange={handleChange}
                      className="block w-full rounded-lg py-3 px-4 text-lg border-2 border-gray-700 dark:border-gray-400 shadow-sm focus:ring-primary focus:border-primary bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                      placeholder="Please describe your needs or project details (max 500 characters)"
                      rows={5}
                      required
                      maxLength={500}
                    />
                    {errors.otherInterest && (
                      <p className="mt-2 text-sm text-red-600">{errors.otherInterest}</p>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 pt-6">
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="w-full sm:w-1/3 py-3 px-6 border border-2 border-gray-700 dark:border-gray-400 rounded-lg text-lg font-medium text-gray-700 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-300"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="w-full sm:w-2/3 bg-primary text-white py-3 px-6 rounded-lg text-lg font-medium hover:bg-primary-dark transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Continue
                    </button>
                  </div>
                </motion.form>
              ) : (
                // Default: multi-question step 2 for other interests
                <>
                  <div className="text-black">You're enquiring about: <span className="font-semibold text-black">{Array.isArray(formData.interest) ? formData.interest.join(', ') : ''}</span></div>
                  <AnimatePresence mode="wait" initial={false}>
  <motion.form
    key={groupedStep}
    onSubmit={handleNext}
    className="space-y-6"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.36, ease: 'easeInOut' }}
  >
                    <div>
                      <label className="block text-lg font-medium text-gray-700 dark:text-gray-200 mb-2"></label>
                        {/* Render all questions in the current grouped step */}
                        {currentGroup.map(q => (
                          <div key={q.name} className="mb-6">
                            <label className="block text-lg font-medium text-gray-700 dark:text-gray-200 mb-2">
                              {q.label} {q.sublabel && <span className="text-sm text-gray-400 ml-2">{q.sublabel}</span>}
                            </label>
                            {q.type === 'textarea' ? (
                              <textarea
                                name={q.name}
                                value={formData[q.name] || ''}
                                onChange={handleGroupedInput}
                                className="block w-full rounded-lg py-3 px-4 text-lg border-2 border-gray-700 dark:border-gray-400 shadow-sm focus:ring-primary focus:border-primary bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                                placeholder={q.placeholder || ''}
                                rows={4}
                                required
                              >
                              </textarea>
                            ) : q.type === 'currency' ? (
                              <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400">$</span>
                                <input
                                  type="number"
                                  name={q.name}
                                  value={formData[q.name] || ''}
                                  onChange={e => {
                                    // Only allow numbers (no negative, no decimals)
                                    let val = e.target.value.replace(/[^0-9]/g, '');
                                    if (val.length > 9) val = val.slice(0,9);
                                    handleGroupedInput({ target: { name: q.name, value: val, type: 'number' } });
                                  }}
                                  className="block w-full rounded-lg py-3 pl-10 pr-4 text-lg border-2 border-gray-700 dark:border-gray-400 shadow-sm focus:ring-primary focus:border-primary bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-ms-input-placeholder]:appearance-none"
                                  style={{ MozAppearance: 'textfield' }}
                                  placeholder={q.placeholder || ''}
                                  min={0}
                                  step={1}
                                  required
                                />
                              </div>
                            ) : q.type === 'input' ? (
                              <input
                                type="text"
                                name={q.name}
                                value={formData[q.name] || ''}
                                onChange={handleGroupedInput}
                                className="block w-full rounded-lg py-3 px-4 text-lg border-2 border-gray-700 dark:border-gray-400 shadow-sm focus:ring-primary focus:border-primary bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                                placeholder={q.placeholder || ''}
                                required
                              />
                            ) : q.type === 'select' ? (
                              <select
                                name={q.name}
                                value={formData[q.name] || ''}
                                onChange={handleGroupedInput}
                                className="block w-full rounded-lg py-3 px-4 text-lg border-2 border-gray-700 dark:border-gray-400 shadow-sm focus:ring-primary focus:border-primary bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                                required
                              >
                                {q.options.map(opt => (
                                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                              </select>
                            ) : q.type === 'checkbox' ? (
                              <div className="flex flex-col gap-2">
                                {q.options.map(opt => (
                                  <label key={opt.value} className="inline-flex items-center text-lg text-gray-700 dark:text-gray-200">
                                    <input
                                      type="checkbox"
                                      name={q.name}
                                      value={opt.value}
                                      checked={Array.isArray(formData[q.name]) ? formData[q.name].includes(opt.value) : false}
                                      onChange={handleGroupedInput}
                                      className="mr-2 accent-primary"
                                    />
                                    {opt.label}
                                  </label>
                                ))}
                              </div>
                            ) : null}
                            {errors[q.name] && (
                              <p className="mt-2 text-sm text-red-600">{errors[q.name]}</p>
                            )}
                          </div>
                        ))}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 pt-6">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="w-full sm:w-1/3 py-3 px-6 border border-2 border-gray-700 dark:border-gray-400 rounded-lg text-lg font-medium text-gray-700 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-300"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="w-full sm:w-2/3 bg-primary text-white py-3 px-6 rounded-lg text-lg font-medium hover:bg-primary-dark transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {groupedStep < groupedSteps.length - 1 ? 'Continue' : 'Next'}
                      </button>
                    </div>
                  </motion.form>
                </AnimatePresence>
                </>
              )}
            </motion.div>
          
        )

      case 3:
        return (
          <motion.div
            key="step-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Your Details</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-lg font-medium text-gray-700 dark:text-gray-200 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-lg py-3 px-4 text-lg border-2 border-gray-700 dark:border-gray-400 shadow-sm focus:ring-primary focus:border-primary bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    placeholder="Your full name"
                    required
                  />
                  {errors.name && (
                    <p className="mt-2 text-sm text-red-600">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label className="block text-lg font-medium text-gray-700 dark:text-gray-200 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="block w-full rounded-lg py-3 px-4 text-lg border-2 border-gray-700 dark:border-gray-400 shadow-sm focus:ring-primary focus:border-primary bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    placeholder="Your email address"
                    required
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label className="block text-lg font-medium text-gray-700 dark:text-gray-200 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="block w-full rounded-lg py-3 px-4 text-lg border-2 border-gray-700 dark:border-gray-400 shadow-sm focus:ring-primary focus:border-primary bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    placeholder="Your phone number (optional)"
                  />
                  {errors.phone && (
                    <p className="mt-2 text-sm text-red-600">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <label className="block text-lg font-medium text-gray-700 dark:text-gray-200 mb-2">Business Name</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-lg py-3 px-4 text-lg border-2 border-gray-700 dark:border-gray-400 shadow-sm focus:ring-primary focus:border-primary bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    placeholder="Your business name (optional)"
                  />
                </div>
                {errors.submit && (
                  <div className="p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-400 rounded-lg">
                    <p className="text-sm text-red-600 dark:text-red-400">{errors.submit}</p>
                  </div>
                )}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="w-full sm:w-1/3 py-3 px-6 border border-2 border-gray-700 dark:border-gray-400 rounded-lg text-lg font-medium text-gray-700 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-300"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-2/3 bg-primary text-white py-3 px-6 rounded-lg text-lg font-medium hover:bg-primary-dark transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                  </button>
                </div>
              </form>
            </motion.div>
          
        )


      case 4:
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="text-center space-y-4"
          >
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Thank you!</h2>
            <p className="text-gray-600 dark:text-gray-300">
              We'll be in touch soon to confirm your consultation time.
            </p>
            <button
              onClick={onClose}
              className="mt-6 text-primary hover:text-primary-dark"
            >
              Close
            </button>
          </motion.div>
        )
    }
  }

  // Modal overlay logic
  useEffect(() => {
    if (!isVisible) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        className="fixed inset-0 z-50 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          aria-hidden="true"
          onClick={onClose}
        />
        {/* Modal */}
        <motion.div
          key="modal"
          className="relative z-10 w-full max-w-[95vw] sm:max-w-xl md:max-w-2xl mx-auto p-2 sm:p-6 md:p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800"
          style={{ maxHeight: '90vh', overflowY: 'auto' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: 'easeInOut' }}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-500 dark:text-gray-300 dark:hover:text-gray-100"
            aria-label="Close Contact Form"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {step < 4 && (() => {
  // Check if 'Something Else' is selected
  const somethingElseSelected = Array.isArray(formData.interest) && formData.interest[0] === 'Something Else';
  if (somethingElseSelected) {
    // 3-step bar: 1 (service), 2 (something else details), 3 (final details)
    let currentIdx = 0;
    if (step === 1) {
      currentIdx = 0;
    } else if (step === 2) {
      currentIdx = 1;
    } else if (step === 3) {
      currentIdx = 2;
    }
    return (
      <div className="mb-8">
        <div className="flex justify-between items-center">
          {[0,1,2].map(idx => (
            <div
              key={idx}
              className={`h-1 rounded-full flex-1 mx-0.5 ${idx <= currentIdx ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}
              style={{ minWidth: 8 }}
            />
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
          {[0,1,2].map(idx => (
            <span key={idx} className={`flex-1 text-center ${idx === currentIdx ? 'font-semibold text-primary' : ''}`}>{idx + 1}</span>
          ))}
        </div>
      </div>
    );
  }
  // Unified progress bar for regular flow
  const totalSteps = 1 + groupedSteps.length + 1;
  let currentIdx = 0;
  if (step === 1) {
    currentIdx = 0;
  } else if (step === 2) {
    currentIdx = 1 + groupedStep;
  } else if (step === 3) {
    currentIdx = totalSteps - 1;
  }
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center">
        {Array.from({ length: totalSteps }).map((_, idx) => (
          <div
            key={idx}
            className={`h-1 rounded-full flex-1 mx-0.5 ${idx <= currentIdx ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}
            style={{ minWidth: 8 }}
          />
        ))}
      </div>
      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
        {Array.from({ length: totalSteps }).map((_, idx) => (
          <span key={idx} className={`flex-1 text-center ${idx === currentIdx ? 'font-semibold text-primary' : ''}`}>{idx + 1}</span>
        ))}
      </div>
    </div>
  );
})()}


          <AnimatePresence mode="wait">
            <AnimatePresence mode="wait" initial={false}>
  <motion.div
    key={step}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.36, ease: 'easeInOut' }}
  >
    {renderStep()}
  </motion.div>
</AnimatePresence>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
