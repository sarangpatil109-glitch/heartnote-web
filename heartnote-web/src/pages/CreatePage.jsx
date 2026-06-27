import React, { useState, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import WizardLayout from '../components/wizard/WizardLayout/WizardLayout'
import ProgressBar from '../components/wizard/ProgressBar/ProgressBar'
import NavigationButtons from '../components/wizard/NavigationButtons/NavigationButtons'
import Step1Category from '../components/wizard/steps/Step1Category/Step1Category'
import Step2Template from '../components/wizard/steps/Step2Template/Step2Template'
import Step3Details from '../components/wizard/steps/Step3Details/Step3Details'
import Step4Media from '../components/wizard/steps/Step4Media/Step4Media'
import Step5Music from '../components/wizard/steps/Step5Music/Step5Music'
import Step6Preview from '../components/wizard/steps/Step6Preview/Step6Preview'
import Step7Summary from '../components/wizard/steps/Step7Summary/Step7Summary'
import { apiService } from '../services/api'
import './CreatePage.css'

const TOTAL_STEPS = 7

const INITIAL_STATE = {
  category:    null,
  template:    null,
  details:     { fromName: '', toName: '', message: '', specialDate: '', quote: '' },
  media:       [],
  music:       null,
}

function validateStep(step, state) {
  const errors = {}
  if (step === 1 && !state.category) {
    errors._step = 'Please choose a category to continue.'
  }
  if (step === 2 && !state.template) {
    errors._step = 'Please choose a template to continue.'
  }
  if (step === 3) {
    if (!state.details.fromName.trim()) errors.fromName = 'Your name is required.'
    if (!state.details.toName.trim())   errors.toName   = 'Their name is required.'
    if (!state.details.message.trim())  errors.message  = 'A message is required.'
  }
  return errors
}

export default function CreatePage() {
  const navigate  = useNavigate()
  const [step, setStep]       = useState(1)
  const [state, setState]     = useState(INITIAL_STATE)
  const [errors, setErrors]   = useState({})
  const [stepError, setStepError] = useState('')
  const [generating, setGenerating] = useState(false)
  const [animKey, setAnimKey] = useState(0)   // triggers CSS re-animation on step change

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setStepError('')
    setAnimKey(k => k + 1)
  }, [step])

  const goNext = useCallback(() => {
    const errs = validateStep(step, state)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      setStepError(errs._step || 'Please fill in the required fields.')
      return
    }
    setErrors({})
    setStepError('')
    if (step < TOTAL_STEPS) setStep(s => s + 1)
  }, [step, state])

  const goBack = useCallback(() => {
    if (step > 1) setStep(s => s - 1)
  }, [step])

  const goToStep = useCallback((targetStep) => {
    if (targetStep < step) setStep(targetStep)
  }, [step])

  const handleSaveDraft = () => {
    // Mock draft save
    console.info('[HeartNote] Draft saved:', state)
    // Future: API call
  }

  const handleGenerate = async () => {
    const photos = state.media.filter(m => m.type === 'image')
    const videos = state.media.filter(m => m.type === 'video')

    if (photos.length === 0) {
      setStepError('At least one photo must be uploaded to compile your HeartNote.')
      return
    }
    if (photos.length > 10) {
      setStepError('Maximum 10 photos are allowed. Please remove some photos.')
      return
    }
    if (videos.length > 1) {
      setStepError('Maximum 1 video is allowed.')
      return
    }

    setGenerating(true)
    setStepError('')

    try {
      const formData = new FormData()
      formData.append('from_name', state.details.fromName.trim())
      formData.append('to_name', state.details.toName.trim())
      
      const email = localStorage.getItem('hn_cust_session') || 'priya.sharma@gmail.com'
      const phone = localStorage.getItem('hn_cust_phone') || '9876543210'
      formData.append('email', email.trim().toLowerCase())
      formData.append('phone', phone.trim())

      // Resolve category to a backend product key: sorry, birthday, anniversary, love, thankyou
      let occasion = state.category?.id || 'sorry'
      const supportedOccasions = ['sorry', 'birthday', 'anniversary', 'love', 'thankyou']
      if (!supportedOccasions.includes(occasion)) {
        if (occasion === 'proposal' || occasion === 'wedding') {
          occasion = 'anniversary'
        } else if (occasion === 'thankyou' || occasion === 'farewell' || occasion === 'friendship') {
          occasion = 'thankyou'
        } else {
          occasion = 'sorry'
        }
      }

      formData.append('product_type', occasion)
      formData.append('template_id', state.template?.id || 'template-1')
      formData.append('custom_message', state.details.message.trim())
      
      const todayStr = new Date().toISOString().split('T')[0]
      const eventDate = state.details.specialDate || todayStr
      formData.append('event_date', eventDate >= todayStr ? eventDate : todayStr)

      photos.forEach(p => {
        if (p.file) {
          formData.append('photos', p.file)
        }
      })

      if (videos.length > 0 && videos[0].file) {
        formData.append('videos', videos[0].file)
      }

      const data = await apiService.createOrder(formData)

      // Store metadata needed by checkout and success tracking
      sessionStorage.setItem('hn_order_id', data.order_id)
      sessionStorage.setItem(
        'hn_customer_meta',
        JSON.stringify({ email: email.trim().toLowerCase(), phone: phone.trim() })
      )
      sessionStorage.setItem(
        'hn_order_draft',
        JSON.stringify({
          from_name: state.details.fromName.trim(),
          to_name: state.details.toName.trim(),
          product_type: occasion,
        })
      )

      // Redirect directly to checkout, passing both 'order_id' (expected by checkout.html) and 'order'
      const checkoutUrl = `/checkout.html?order_id=${data.order_id}&order=${data.order_id}`
      window.location.href = checkoutUrl
    } catch (err) {
      console.error('[CreatePage] Order creation failed:', err)
      setStepError(err.message || 'Failed to create order. Please try again.')
    } finally {
      setGenerating(false)
    }
  }

  const updateState = useCallback((patch) => {
    setState(s => ({ ...s, ...patch }))
  }, [])

  const isNextDisabled = () => {
    if (step === 1) return !state.category
    if (step === 2) return !state.template
    return false
  }

  const nextLabel = () => {
    if (step === 6) return 'Review Order'
    if (step === TOTAL_STEPS) return 'Generate Website'
    return 'Continue'
  }

  const renderStep = () => {
    switch (step) {
      case 1: return (
        <Step1Category
          selected={state.category}
          onSelect={(cat) => updateState({ category: cat, template: null })}
        />
      )
      case 2: return (
        <Step2Template
          category={state.category}
          selected={state.template}
          onSelect={(tpl) => updateState({ template: tpl })}
        />
      )
      case 3: return (
        <Step3Details
          data={state.details}
          onChange={(details) => updateState({ details })}
          errors={errors}
        />
      )
      case 4: return (
        <Step4Media
          media={state.media}
          onChange={(media) => updateState({ media })}
        />
      )
      case 5: return (
        <Step5Music
          selected={state.music}
          onSelect={(music) => updateState({ music })}
        />
      )
      case 6: return (
        <Step6Preview wizardData={state} />
      )
      case 7: return (
        <Step7Summary
          wizardData={state}
          onGenerate={handleGenerate}
          generating={generating}
        />
      )
      default: return null
    }
  }

  return (
    <WizardLayout onSaveDraft={handleSaveDraft}>
      <ProgressBar currentStep={step} onStepClick={goToStep} />

      <div className="create-body">
        {/* Step error banner */}
        {stepError && (
          <div className="create-error">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="3" strokeLinecap="round"/>
            </svg>
            {stepError}
          </div>
        )}

        {/* Animated step content */}
        <div className="create-step-wrap" key={animKey}>
          <div className="create-step-inner">
            {renderStep()}
          </div>
        </div>
      </div>

      {/* Navigation (hidden on step 7 since summary has its own CTA) */}
      {step !== TOTAL_STEPS && (
        <NavigationButtons
          step={step}
          totalSteps={TOTAL_STEPS}
          onBack={goBack}
          onNext={goNext}
          onSaveDraft={handleSaveDraft}
          nextDisabled={isNextDisabled()}
          nextLabel={nextLabel()}
          loading={generating}
        />
      )}

      {/* Step 7: show only back button */}
      {step === TOTAL_STEPS && (
        <div className="create-back-only">
          <button className="create-back-btn" onClick={goBack}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back to Preview
          </button>
        </div>
      )}
    </WizardLayout>
  )
}
