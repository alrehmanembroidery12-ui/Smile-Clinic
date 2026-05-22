import React, { useState, useLayoutEffect, useRef, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import CoreLogicBranding from './components/CoreLogicBranding'
import BeforeAfterSlider from './components/BeforeAfterSlider'
import CalendarBooking from './components/CalendarBooking'
import InteriorGallery from './components/InteriorGallery'
import WhatsAppButton from './components/WhatsAppButton'
import SchemaMarkup from './components/SchemaMarkup'

gsap.registerPlugin(ScrollTrigger)

// --- 1. NEW PAGE: PATIENT FORM PAGE (Surgical Design) ---
const PatientFormPage = () => {
  const [currentTab, setCurrentTab] = useState('patient_info')
  
  // State for all 7 detailed forms
  const [formData, setFormData] = useState({
    // Tab 1: Patient Information
    firstName: '',
    middleInitial: '',
    lastName: '',
    suffix: '',
    preferredName: '',
    title: '',
    gender: '',
    dob: '',
    ssn: '',
    maritalStatus: '',
    address: '',
    aptSuite: '',
    city: '',
    state: '',
    zip: '',
    cellPhone: '',
    homePhone: '',
    workPhone: '',
    email: '',
    emergencyName: '',
    emergencyRelationship: '',
    emergencyPhone: '',

    // Tab 2: Insurance Information
    hasPrimaryInsurance: 'no',
    primaryCarrier: '',
    primaryPhone: '',
    primaryAddress: '',
    primaryPolicyId: '',
    primaryGroupNumber: '',
    primarySubscriberName: '',
    primarySubscriberDob: '',
    primarySubscriberSsn: '',
    primaryEmployerName: '',
    primaryRelationship: 'Self',

    hasSecondaryInsurance: 'no',
    secondaryCarrier: '',
    secondaryPhone: '',
    secondaryAddress: '',
    secondaryPolicyId: '',
    secondaryGroupNumber: '',
    secondarySubscriberName: '',
    secondarySubscriberDob: '',
    secondarySubscriberSsn: '',
    secondaryEmployerName: '',
    secondaryRelationship: 'Self',

    // Tab 3: Medical History
    physicianName: '',
    physicianPhone: '',
    physicianAddress: '',
    lastPhysicalDate: '',
    underPhysicianCare: 'No',
    physicianCareReason: '',
    hasMedications: 'No',
    medicationList: '',
    usesTobacco: 'No',
    isPregnant: 'N/A',
    
    // Conditions (3-column layout checkboxes)
    highBP: false,
    heartDisease: false,
    diabetes: false,
    asthma: false,
    hepatitis: false,
    bleedingDisorders: false,
    jointReplacement: false,
    pacemaker: false,
    epilepsy: false,
    kidneyDisease: false,
    stroke: false,
    cancer: false,
    tuberculosis: false,
    nervousDisorders: false,

    // Allergies Checkboxes
    allergyPenicillin: false,
    allergyLatex: false,
    allergyAnesthetics: false,
    allergyAspirin: false,
    allergyCodeine: false,
    allergySulfa: false,
    allergyAcrylic: false,
    allergyMetal: false,
    otherAllergies: '',

    // Tab 4: Dental Health
    lastDentalVisit: '',
    lastDentalCleaning: '',
    lastDentalXrays: '',
    reasonForVisit: '',
    inPainToday: 'No',
    
    // Dental Checklist
    gumsBleed: 'No',
    teethSensitive: 'No',
    jawClickPain: 'No',
    clenchGrind: 'No',
    dryMouth: 'No',
    gumDiseaseHistory: 'No',
    happyWithSmile: 'No',
    changeSmileVeneers: false,
    changeSmileAlign: false,
    changeSmileWhitening: false,
    changeSmileImplants: false,
    changeSmileOther: '',

    // Tab 5: Consent For Use & Disclosure
    agreeHIPAA: false,
    agreeTreatment: false,
    signatureName: '',
    signatureDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),

    // Tab 6: Financial Options
    preferredPayment: '',
    billingAddressSame: true,
    billingStreet: '',
    billingCity: '',
    billingState: '',
    billingZip: '',
    agreeFinancialPolicy: false,

    // Tab 7: Apnea Risk Evaluation (STOP-BANG screening)
    apneaSnore: 'No',
    apneaTired: 'No',
    apneaObserved: 'No',
    apneaPressure: 'No',
    apneaBmi: 'No',
    apneaAge: 'No',
    apneaNeck: 'No',
    apneaGenderMale: 'No',
  })

  const tabOrder = [
    'patient_info',
    'insurance_info',
    'medical_history',
    'dental_health',
    'consent',
    'financial',
    'apnea_risk'
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleCheckboxChange = (field) => {
    setFormData(prev => ({ ...prev, [field]: !prev[field] }))
  }

  const handleNext = (e) => {
    e.preventDefault()
    const currentIndex = tabOrder.indexOf(currentTab)
    if (currentIndex < tabOrder.length - 1) {
      setCurrentTab(tabOrder[currentIndex + 1])
      window.scrollTo(0, 0)
    }
  }

  const handleBack = () => {
    const currentIndex = tabOrder.indexOf(currentTab)
    if (currentIndex > 0) {
      setCurrentTab(tabOrder[currentIndex - 1])
      window.scrollTo(0, 0)
    }
  }

  const handleFinalSubmit = (e) => {
    e.preventDefault()
    if (!formData.agreeHIPAA || !formData.agreeTreatment) {
      alert("Please complete the Consent section and agree to the HIPAA / Treatment policies first.")
      setCurrentTab('consent')
      return
    }
    if (!formData.signatureName.trim()) {
      alert("Please type your electronic signature in the Consent section first.")
      setCurrentTab('consent')
      return
    }
    if (!formData.agreeFinancialPolicy) {
      alert("Please agree to the Financial Policy in the Financial Options section first.")
      setCurrentTab('financial')
      return
    }
    alert("Smile Clinic: Your comprehensive Patient Onboarding Registration Form has been submitted successfully!")
  }

  // STOP-BANG score calculation for Sleep Apnea Risk
  const calculateStopBangScore = () => {
    let score = 0
    if (formData.apneaSnore === 'Yes') score++
    if (formData.apneaTired === 'Yes') score++
    if (formData.apneaObserved === 'Yes') score++
    if (formData.apneaPressure === 'Yes') score++
    if (formData.apneaBmi === 'Yes') score++
    if (formData.apneaAge === 'Yes') score++
    if (formData.apneaNeck === 'Yes') score++
    if (formData.apneaGenderMale === 'Yes') score++
    return score
  }

  const getApneaRiskClassification = (score) => {
    if (score <= 2) return { label: 'Low Risk', color: '#16a34a' }
    if (score <= 4) return { label: 'Intermediate Risk', color: '#ea580c' }
    return { label: 'High Risk', color: '#dc2626' }
  }

  const apneaScore = calculateStopBangScore()
  const apneaRisk = getApneaRiskClassification(apneaScore)

  return (
    <div className="tf-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Outfit:wght@400;600;700&display=swap');
        
        .tf-container {
          background-color: #edf2f7;
          min-height: 100vh;
          font-family: 'Inter', sans-serif;
          color: #1a2530;
          display: flex;
          flex-direction: column;
        }

        /* Top Bar Header */
        .tf-top-bar {
          background-color: #0c1a30;
          height: 65px;
          padding: 0 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #142847;
          box-sizing: border-box;
          z-index: 1000;
        }

        .tf-logo-block {
          display: flex;
          align-items: center;
          text-decoration: none;
        }

        .tf-tru-logo {
          font-family: 'Outfit', sans-serif;
          font-size: 21px;
          color: #ffffff;
          letter-spacing: -0.5px;
        }

        .tf-tru-logo .bold-text {
          font-weight: 700;
        }

        .tf-tru-by {
          font-size: 11px;
          color: #60a5fa;
          font-weight: 600;
          margin-left: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .tf-download-btn {
          background-color: #104975;
          color: #ffffff;
          border: 1px solid #1a5e95;
          border-radius: 4px;
          padding: 5px 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          transition: all 0.2s;
          text-decoration: none;
          height: 42px;
          box-sizing: border-box;
        }

        .tf-download-btn:hover {
          background-color: #155c94;
        }

        .tf-download-btn svg {
          margin-bottom: 2px;
          color: #ffffff;
        }

        /* Horizontal Tabbed Navigation Bar */
        .tf-nav-bar {
          background-color: #11233e;
          border-bottom: 2px solid #0d1a2d;
          display: flex;
          overflow-x: auto;
          scrollbar-width: none;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
        }

        .tf-nav-bar::-webkit-scrollbar {
          display: none;
        }

        .tf-nav-tab {
          flex: 1;
          min-width: 150px;
          text-align: center;
          padding: 18px 14px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #94a3b8;
          border-right: 1px solid #1a2e4c;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1.3;
          user-select: none;
        }

        .tf-nav-tab:last-of-type {
          border-right: none;
        }

        .tf-nav-tab.active {
          background-color: #1a345c;
          color: #ffffff;
          font-weight: 700;
          box-shadow: inset 0 -3px 0 0 #3b82f6;
        }

        .tf-nav-tab:hover:not(.active) {
          color: #ffffff;
          background-color: #152946;
        }

        /* Blue Gradient Welcome Banner */
        .tf-welcome-banner {
          background: linear-gradient(90deg, #1d4ed8 0%, #1e40af 50%, #1e3a8a 100%);
          padding: 24px 20px;
          text-align: center;
          color: #ffffff;
          border-bottom: 4px solid #0f294a;
        }

        .tf-welcome-banner h2 {
          font-family: 'Playfair Display', serif;
          font-size: 24px;
          font-weight: 700;
          letter-spacing: 0.5px;
          margin: 0;
          text-shadow: 0 2px 4px rgba(0,0,0,0.15);
        }

        /* Content Wrapper and Card */
        .tf-wrapper {
          max-width: 1050px;
          margin: 40px auto;
          padding: 0 20px;
          width: 100%;
          box-sizing: border-box;
        }

        .tf-card {
          background-color: #ffffff;
          border-radius: 6px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          border: 1px solid #d1d5db;
          overflow: hidden;
        }

        .tf-section-body {
          padding: 40px;
        }

        /* Form Controls */
        .tf-section-title {
          font-family: 'Outfit', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: #0f294a;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 2px solid #e5e7eb;
          padding-bottom: 12px;
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .tf-sub-section-title {
          font-size: 12px;
          font-weight: 700;
          color: #475569;
          margin: 30px 0 15px 0;
          text-transform: uppercase;
          border-left: 3px solid #0f294a;
          padding-left: 8px;
          letter-spacing: 0.5px;
        }

        .tf-label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          color: #0f294a;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin-bottom: 6px;
        }

        .tf-input {
          width: 100%;
          padding: 10px 14px;
          border: 1.5px solid #cbd5e1;
          border-radius: 4px;
          font-size: 14px;
          color: #1e293b;
          background-color: #ffffff;
          outline: none;
          transition: all 0.2s ease;
          box-sizing: border-box;
        }

        .tf-input:focus {
          border-color: #0f294a;
          box-shadow: 0 0 0 3px rgba(15, 41, 74, 0.08);
        }

        .tf-select {
          width: 100%;
          padding: 10px 14px;
          border: 1.5px solid #cbd5e1;
          border-radius: 4px;
          font-size: 14px;
          color: #1e293b;
          background-color: #ffffff;
          outline: none;
          transition: all 0.2s ease;
          box-sizing: border-box;
          height: 43px;
        }

        .tf-select:focus {
          border-color: #0f294a;
        }

        /* Layout Grids */
        .grid-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 20px;
        }

        .grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 20px;
        }

        .grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 20px;
        }

        @media (max-width: 768px) {
          .grid-2, .grid-3, .grid-4 {
            grid-template-columns: 1fr !important;
            gap: 15px;
          }
          .tf-section-body {
            padding: 24px;
          }
        }

        /* Toggle Radio Groups */
        .tf-radio-group {
          display: flex;
          gap: 10px;
        }

        .tf-radio-btn {
          flex: 1;
          text-align: center;
          padding: 10px;
          border: 1.5px solid #cbd5e1;
          border-radius: 4px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          background-color: #ffffff;
          color: #64748b;
          transition: all 0.15s ease;
          user-select: none;
        }

        .tf-radio-btn:hover {
          border-color: #0f294a;
          color: #0f294a;
        }

        .tf-radio-btn.selected {
          background-color: #0f294a;
          color: #ffffff;
          border-color: #0f294a;
        }

        /* Checkbox Layouts */
        .tf-checkbox-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 20px;
        }

        @media (max-width: 768px) {
          .tf-checkbox-grid {
            grid-template-columns: 1fr;
          }
        }

        .tf-checkbox-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          border: 1.5px solid #cbd5e1;
          border-radius: 4px;
          background-color: #ffffff;
          cursor: pointer;
          transition: all 0.2s;
          user-select: none;
        }

        .tf-checkbox-card:hover {
          border-color: #0f294a;
        }

        .tf-checkbox-card.selected {
          border-color: #0f294a;
          background-color: rgba(15, 41, 74, 0.04);
          color: #0f294a;
          font-weight: 600;
        }

        .tf-checkbox-card input[type="checkbox"] {
          accent-color: #0f294a;
          width: 16px;
          height: 16px;
        }

        /* Consent & Signing styling */
        .tf-consent-box {
          border: 1.5px solid #cbd5e1;
          background-color: #f8fafc;
          border-radius: 4px;
          padding: 20px;
          height: 150px;
          overflow-y: scroll;
          font-size: 12px;
          color: #475569;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .tf-signature-preview {
          font-family: 'Great Vibes', cursive;
          font-size: 38px;
          color: #0f294a;
          border-bottom: 2px dashed #cbd5e1;
          padding: 5px 0;
          margin-bottom: 10px;
          min-height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Action Buttons footer */
        .tf-footer-buttons {
          background-color: #f8fafc;
          border-top: 1px solid #e2e8f0;
          padding: 24px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .tf-btn {
          padding: 12px 28px;
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
          box-sizing: border-box;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .tf-btn-back {
          background-color: #ffffff;
          border: 1.5px solid #cbd5e1;
          color: #475569;
        }

        .tf-btn-back:hover {
          border-color: #475569;
          color: #1e293b;
        }

        .tf-btn-next {
          background-color: #0f294a;
          border: none;
          color: #ffffff;
          margin-left: auto;
        }

        .tf-btn-next:hover {
          background-color: #0b1e36;
        }

        .tf-btn-submit {
          background-color: #16a34a;
          border: none;
          color: #ffffff;
          margin-left: auto;
        }

        .tf-btn-submit:hover {
          background-color: #15803d;
        }

        /* Apnea Screen results style */
        .tf-apnea-result-box {
          margin-top: 30px;
          background-color: #f8fafc;
          border: 1.5px solid #cbd5e1;
          border-radius: 6px;
          padding: 24px;
          text-align: center;
        }

        .tf-apnea-score {
          font-size: 48px;
          font-weight: 800;
          color: #0f294a;
          margin: 10px 0;
        }

        .tf-apnea-indicator {
          display: inline-block;
          padding: 6px 16px;
          color: #ffffff;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          border-radius: 50px;
          letter-spacing: 1px;
        }

        /* Side-by-Side truForm Row Layout */
        .tf-row {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 24px;
          padding: 16px 0;
          border-bottom: 1.5px solid #f1f5f9;
          align-items: center;
        }

        .tf-row:last-of-type {
          border-bottom: none;
        }

        .tf-row-label {
          font-size: 11px;
          font-weight: 700;
          color: #0f294a;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          margin: 0;
          user-select: none;
        }

        .tf-row-content {
          width: 100%;
        }

        /* Nested content grid wrappers */
        .tf-content-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }

        .tf-content-grid-3 {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 15px;
        }

        .tf-content-grid-4 {
          display: grid;
          grid-template-columns: 2fr 1fr 2fr 1fr;
          gap: 15px;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .tf-row {
            grid-template-columns: 1fr;
            gap: 8px;
            padding: 12px 0;
          }
          .tf-row-label {
            padding-bottom: 2px;
          }
          .tf-content-grid-2, .tf-content-grid-3, .tf-content-grid-4 {
            grid-template-columns: 1fr !important;
            gap: 12px;
          }
        }
      `}</style>

      {/* TOP HEADER BAR (Replica of truForm style) */}
      <header className="tf-top-bar">
        <Link to="/" className="tf-logo-block">
          {/* Feather & Stack of papers SVG Logo */}
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px', color: '#60a5fa' }}>
            <path d="M12 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <path d="M10 9H8" />
            {/* Feather Diagonal overlay */}
            <path d="M20 2L10 12" stroke="#60a5fa" strokeWidth="2" />
            <path d="M13 5h3M15 7h2" stroke="#60a5fa" strokeWidth="1.5" />
          </svg>
          <div className="tf-tru-logo">
            tru<span className="bold-text">Form</span>
          </div>
          <div className="tf-tru-by">by SMILE CLINIC</div>
        </Link>

        {/* Square Download button matched to reference */}
        <div className="tf-download-btn" onClick={() => window.print()}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          DOWNLOAD
        </div>
      </header>

      {/* 7 HORIZONTAL TABS NAVIGATION BAR */}
      <nav className="tf-nav-bar">
        {[
          { id: 'patient_info', label: 'Patient Information' },
          { id: 'insurance_info', label: 'Insurance Information' },
          { id: 'medical_history', label: 'Medical History' },
          { id: 'dental_health', label: 'Dental Health' },
          { id: 'consent', label: 'Consent For Use & Disclosure' },
          { id: 'financial', label: 'Financial Options' },
          { id: 'apnea_risk', label: 'Apnea Risk Evaluation' },
        ].map((tab) => (
          <div
            key={tab.id}
            className={`tf-nav-tab ${currentTab === tab.id ? 'active' : ''}`}
            onClick={() => setCurrentTab(tab.id)}
          >
            {tab.label}
          </div>
        ))}
      </nav>

      {/* BLUE GRADIENT WELCOME BANNER */}
      <section className="tf-welcome-banner">
        <h2>Welcome to Smile Clinic</h2>
      </section>

      {/* WIZARD CONTENT CONTAINER */}
      <div className="tf-wrapper">
        <div className="tf-card">
          <form onSubmit={currentTab === 'apnea_risk' ? handleFinalSubmit : handleNext}>
            
            {/* TAB 1: PATIENT INFORMATION */}
            {currentTab === 'patient_info' && (
              <div className="tf-section-body" style={{ animation: 'fadeIn 0.3s ease' }}>
                <div className="tf-section-title">
                  <span>01.</span> Patient Personal Information
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Patient Name</div>
                  <div className="tf-row-content">
                    <div className="tf-content-grid-4">
                      <input 
                        type="text" 
                        placeholder="First Name"
                        className="tf-input" 
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        required 
                      />
                      <input 
                        type="text" 
                        placeholder="M.I."
                        maxLength="1"
                        className="tf-input" 
                        value={formData.middleInitial}
                        onChange={(e) => handleInputChange('middleInitial', e.target.value)}
                      />
                      <input 
                        type="text" 
                        placeholder="Last Name"
                        className="tf-input" 
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        required 
                      />
                      <input 
                        type="text" 
                        placeholder="Suffix"
                        className="tf-input" 
                        value={formData.suffix}
                        onChange={(e) => handleInputChange('suffix', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Title / Preferred</div>
                  <div className="tf-row-content">
                    <div className="tf-content-grid-2">
                      <select 
                        className="tf-select"
                        value={formData.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                      >
                        <option value="">Select Title</option>
                        <option value="Mr.">Mr.</option>
                        <option value="Mrs.">Mrs.</option>
                        <option value="Ms.">Ms.</option>
                        <option value="Dr.">Dr.</option>
                      </select>
                      <input 
                        type="text" 
                        placeholder="Preferred Name / Nickname"
                        className="tf-input" 
                        value={formData.preferredName}
                        onChange={(e) => handleInputChange('preferredName', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Gender / Marital</div>
                  <div className="tf-row-content">
                    <div className="tf-content-grid-2">
                      <select 
                        className="tf-select"
                        value={formData.gender}
                        onChange={(e) => handleInputChange('gender', e.target.value)}
                        required
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                      <select 
                        className="tf-select"
                        value={formData.maritalStatus}
                        onChange={(e) => handleInputChange('maritalStatus', e.target.value)}
                        required
                      >
                        <option value="">Select Marital Status</option>
                        <option value="Single">Single</option>
                        <option value="Married">Married</option>
                        <option value="Divorced">Divorced</option>
                        <option value="Widowed">Widowed</option>
                        <option value="Separated">Separated</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">DOB / SSN</div>
                  <div className="tf-row-content">
                    <div className="tf-content-grid-2">
                      <input 
                        type="date" 
                        placeholder="Date of Birth"
                        className="tf-input" 
                        value={formData.dob}
                        onChange={(e) => handleInputChange('dob', e.target.value)}
                        required 
                      />
                      <input 
                        type="text" 
                        placeholder="Social Security Number (XXX-XX-XXXX)"
                        maxLength="11"
                        className="tf-input" 
                        value={formData.ssn}
                        onChange={(e) => handleInputChange('ssn', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="tf-sub-section-title">Home Address</div>

                <div className="tf-row">
                  <div className="tf-row-label">Street Address</div>
                  <div className="tf-row-content">
                    <div className="tf-content-grid-2" style={{ gridTemplateColumns: '3fr 1fr' }}>
                      <input 
                        type="text" 
                        placeholder="Street Address"
                        className="tf-input" 
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        required 
                      />
                      <input 
                        type="text" 
                        placeholder="Apt / Suite"
                        className="tf-input" 
                        value={formData.aptSuite}
                        onChange={(e) => handleInputChange('aptSuite', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">City, State, Zip</div>
                  <div className="tf-row-content">
                    <div className="tf-content-grid-3">
                      <input 
                        type="text" 
                        placeholder="City"
                        className="tf-input" 
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        required 
                      />
                      <input 
                        type="text" 
                        placeholder="State (e.g. FL)"
                        maxLength="2"
                        className="tf-input" 
                        value={formData.state}
                        onChange={(e) => handleInputChange('state', e.target.value)}
                        required 
                      />
                      <input 
                        type="text" 
                        placeholder="Zip Code"
                        maxLength="5"
                        className="tf-input" 
                        value={formData.zip}
                        onChange={(e) => handleInputChange('zip', e.target.value)}
                        required 
                      />
                    </div>
                  </div>
                </div>

                <div className="tf-sub-section-title">Contact Information</div>

                <div className="tf-row">
                  <div className="tf-row-label">Contact Numbers</div>
                  <div className="tf-row-content">
                    <div className="tf-content-grid-2">
                      <input 
                        type="tel" 
                        placeholder="Cell Phone: (305) 555-0100"
                        className="tf-input" 
                        value={formData.cellPhone}
                        onChange={(e) => handleInputChange('cellPhone', e.target.value)}
                        required 
                      />
                      <input 
                        type="tel" 
                        placeholder="Home Phone: (305) 555-0200"
                        className="tf-input" 
                        value={formData.homePhone}
                        onChange={(e) => handleInputChange('homePhone', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Email Address</div>
                  <div className="tf-row-content">
                    <input 
                      type="email" 
                      placeholder="Email Address (patient@example.com)"
                      className="tf-input" 
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required 
                    />
                  </div>
                </div>

                <div className="tf-sub-section-title">Emergency Contact Details</div>

                <div className="tf-row">
                  <div className="tf-row-label">Emergency Contact</div>
                  <div className="tf-row-content">
                    <input 
                      type="text" 
                      placeholder="Emergency Contact Full Name"
                      className="tf-input" 
                      value={formData.emergencyName}
                      onChange={(e) => handleInputChange('emergencyName', e.target.value)}
                      required 
                    />
                  </div>
                </div>

                <div className="tf-row" style={{ borderBottom: 'none' }}>
                  <div className="tf-row-label">Relation / Phone</div>
                  <div className="tf-row-content">
                    <div className="tf-content-grid-2">
                      <input 
                        type="text" 
                        placeholder="Relationship (e.g. Spouse, Parent)"
                        className="tf-input" 
                        value={formData.emergencyRelationship}
                        onChange={(e) => handleInputChange('emergencyRelationship', e.target.value)}
                        required 
                      />
                      <input 
                        type="tel" 
                        placeholder="Emergency Contact Phone: (305) 555-0300"
                        className="tf-input" 
                        value={formData.emergencyPhone}
                        onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
                        required 
                      />
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: INSURANCE INFORMATION (Highly detailed, full Primary & Secondary Insurance) */}
            {currentTab === 'insurance_info' && (
              <div className="tf-section-body" style={{ animation: 'fadeIn 0.3s ease' }}>
                <div className="tf-section-title">
                  <span>02.</span> Dental Insurance Information
                </div>

                {/* PRIMARY INSURANCE SELECTION */}
                <div className="tf-row">
                  <div className="tf-row-label">Primary Dental Insurance?</div>
                  <div className="tf-row-content">
                    <div className="tf-radio-group" style={{ maxWidth: '300px' }}>
                      {['yes', 'no'].map(val => (
                        <div 
                          key={val} 
                          className={`tf-radio-btn ${formData.hasPrimaryInsurance === val ? 'selected' : ''}`}
                          onClick={() => handleInputChange('hasPrimaryInsurance', val)}
                        >
                          {val === 'yes' ? 'Yes' : 'No'}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {formData.hasPrimaryInsurance === 'yes' && (
                  <div style={{ animation: 'fadeIn 0.4s ease', padding: '24px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '4px', marginBottom: '30px', marginTop: '10px' }}>
                    <div className="tf-sub-section-title" style={{ marginTop: '0', borderLeftColor: '#3b82f6' }}>Primary Insurance Plan</div>
                    
                    <div className="tf-row">
                      <div className="tf-row-label">Insurance Carrier</div>
                      <div className="tf-row-content">
                        <div className="tf-content-grid-2">
                          <input 
                            type="text" 
                            placeholder="Insurance Company Name"
                            className="tf-input" 
                            value={formData.primaryCarrier}
                            onChange={(e) => handleInputChange('primaryCarrier', e.target.value)}
                            required 
                          />
                          <input 
                            type="tel" 
                            placeholder="Carrier Phone Number"
                            className="tf-input" 
                            value={formData.primaryPhone}
                            onChange={(e) => handleInputChange('primaryPhone', e.target.value)}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="tf-row">
                      <div className="tf-row-label">Mailing Address</div>
                      <div className="tf-row-content">
                        <input 
                          type="text" 
                          placeholder="Insurance Carrier Mailing Address (Street, City, State, Zip)"
                          className="tf-input" 
                          value={formData.primaryAddress}
                          onChange={(e) => handleInputChange('primaryAddress', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="tf-row">
                      <div className="tf-row-label">Policy / Group ID</div>
                      <div className="tf-row-content">
                        <div className="tf-content-grid-2">
                          <input 
                            type="text" 
                            placeholder="Policy ID / Member ID"
                            className="tf-input" 
                            value={formData.primaryPolicyId}
                            onChange={(e) => handleInputChange('primaryPolicyId', e.target.value)}
                            required 
                          />
                          <input 
                            type="text" 
                            placeholder="Group Number (Optional)"
                            className="tf-input" 
                            value={formData.primaryGroupNumber}
                            onChange={(e) => handleInputChange('primaryGroupNumber', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="tf-sub-section-title" style={{ borderLeftColor: '#3b82f6' }}>Primary Subscriber Details</div>

                    <div className="tf-row">
                      <div className="tf-row-label">Subscriber Details</div>
                      <div className="tf-row-content">
                        <div className="tf-content-grid-3">
                          <input 
                            type="text" 
                            placeholder="Subscriber Full Name"
                            className="tf-input" 
                            value={formData.primarySubscriberName}
                            onChange={(e) => handleInputChange('primarySubscriberName', e.target.value)}
                            required 
                          />
                          <input 
                            type="date" 
                            placeholder="Subscriber DOB"
                            className="tf-input" 
                            value={formData.primarySubscriberDob}
                            onChange={(e) => handleInputChange('primarySubscriberDob', e.target.value)}
                            required 
                          />
                          <input 
                            type="text" 
                            placeholder="Subscriber SSN / Member ID"
                            className="tf-input" 
                            value={formData.primarySubscriberSsn}
                            onChange={(e) => handleInputChange('primarySubscriberSsn', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="tf-row" style={{ borderBottom: 'none' }}>
                      <div className="tf-row-label">Employer / Relation</div>
                      <div className="tf-row-content">
                        <div className="tf-content-grid-2">
                          <input 
                            type="text" 
                            placeholder="Employer Name"
                            className="tf-input" 
                            value={formData.primaryEmployerName}
                            onChange={(e) => handleInputChange('primaryEmployerName', e.target.value)}
                          />
                          <select 
                            className="tf-select"
                            value={formData.primaryRelationship}
                            onChange={(e) => handleInputChange('primaryRelationship', e.target.value)}
                            required
                          >
                            <option value="Self">Self (Patient is Subscriber)</option>
                            <option value="Spouse">Spouse</option>
                            <option value="Child">Child</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SECONDARY INSURANCE SELECTION */}
                <div className="tf-row" style={{ borderBottom: 'none' }}>
                  <div className="tf-row-label">Secondary Dental Insurance?</div>
                  <div className="tf-row-content">
                    <div className="tf-radio-group" style={{ maxWidth: '300px' }}>
                      {['yes', 'no'].map(val => (
                        <div 
                          key={val} 
                          className={`tf-radio-btn ${formData.hasSecondaryInsurance === val ? 'selected' : ''}`}
                          onClick={() => handleInputChange('hasSecondaryInsurance', val)}
                        >
                          {val === 'yes' ? 'Yes' : 'No'}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {formData.hasSecondaryInsurance === 'yes' && (
                  <div style={{ animation: 'fadeIn 0.4s ease', padding: '24px', backgroundColor: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '4px', marginTop: '10px' }}>
                    <div className="tf-sub-section-title" style={{ marginTop: '0', borderLeftColor: '#10b981' }}>Secondary Insurance Plan</div>
                    
                    <div className="tf-row">
                      <div className="tf-row-label">Insurance Carrier</div>
                      <div className="tf-row-content">
                        <div className="tf-content-grid-2">
                          <input 
                            type="text" 
                            placeholder="Secondary Insurance Company"
                            className="tf-input" 
                            value={formData.secondaryCarrier}
                            onChange={(e) => handleInputChange('secondaryCarrier', e.target.value)}
                            required 
                          />
                          <input 
                            type="tel" 
                            placeholder="Carrier Phone Number"
                            className="tf-input" 
                            value={formData.secondaryPhone}
                            onChange={(e) => handleInputChange('secondaryPhone', e.target.value)}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="tf-row">
                      <div className="tf-row-label">Mailing Address</div>
                      <div className="tf-row-content">
                        <input 
                          type="text" 
                          placeholder="Mailing Address, City, State, Zip"
                          className="tf-input" 
                          value={formData.secondaryAddress}
                          onChange={(e) => handleInputChange('secondaryAddress', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="tf-row">
                      <div className="tf-row-label">Policy / Group ID</div>
                      <div className="tf-row-content">
                        <div className="tf-content-grid-2">
                          <input 
                            type="text" 
                            placeholder="Policy ID / Member ID"
                            className="tf-input" 
                            value={formData.secondaryPolicyId}
                            onChange={(e) => handleInputChange('secondaryPolicyId', e.target.value)}
                            required 
                          />
                          <input 
                            type="text" 
                            placeholder="Group Number"
                            className="tf-input" 
                            value={formData.secondaryGroupNumber}
                            onChange={(e) => handleInputChange('secondaryGroupNumber', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="tf-sub-section-title" style={{ borderLeftColor: '#10b981' }}>Secondary Subscriber Details</div>

                    <div className="tf-row">
                      <div className="tf-row-label">Subscriber Details</div>
                      <div className="tf-row-content">
                        <div className="tf-content-grid-3">
                          <input 
                            type="text" 
                            placeholder="Subscriber Full Name"
                            className="tf-input" 
                            value={formData.secondarySubscriberName}
                            onChange={(e) => handleInputChange('secondarySubscriberName', e.target.value)}
                            required 
                          />
                          <input 
                            type="date" 
                            placeholder="Subscriber DOB"
                            className="tf-input" 
                            value={formData.secondarySubscriberDob}
                            onChange={(e) => handleInputChange('secondarySubscriberDob', e.target.value)}
                            required 
                          />
                          <input 
                            type="text" 
                            placeholder="Subscriber SSN / Member ID"
                            className="tf-input" 
                            value={formData.secondarySubscriberSsn}
                            onChange={(e) => handleInputChange('secondarySubscriberSsn', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="tf-row" style={{ borderBottom: 'none' }}>
                      <div className="tf-row-label">Employer / Relation</div>
                      <div className="tf-row-content">
                        <div className="tf-content-grid-2">
                          <input 
                            type="text" 
                            placeholder="Employer Name"
                            className="tf-input" 
                            value={formData.secondaryEmployerName}
                            onChange={(e) => handleInputChange('secondaryEmployerName', e.target.value)}
                          />
                          <select 
                            className="tf-select"
                            value={formData.secondaryRelationship}
                            onChange={(e) => handleInputChange('secondaryRelationship', e.target.value)}
                            required
                          >
                            <option value="Self">Self (Patient is Subscriber)</option>
                            <option value="Spouse">Spouse</option>
                            <option value="Child">Child</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: MEDICAL HISTORY */}
            {currentTab === 'medical_history' && (
              <div className="tf-section-body" style={{ animation: 'fadeIn 0.3s ease' }}>
                <div className="tf-section-title">
                  <span>03.</span> Medical History
                </div>

                <div className="tf-sub-section-title" style={{ marginTop: '0' }}>Physician Information</div>

                <div className="tf-row">
                  <div className="tf-row-label">Primary Care Physician</div>
                  <div className="tf-row-content">
                    <div className="tf-content-grid-2">
                      <input 
                        type="text" 
                        placeholder="Physician Name / Medical Clinic"
                        className="tf-input" 
                        value={formData.physicianName}
                        onChange={(e) => handleInputChange('physicianName', e.target.value)}
                      />
                      <input 
                        type="tel" 
                        placeholder="Physician Phone: (305) 555-0400"
                        className="tf-input" 
                        value={formData.physicianPhone}
                        onChange={(e) => handleInputChange('physicianPhone', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Last Physical Date</div>
                  <div className="tf-row-content">
                    <input 
                      type="text" 
                      placeholder="Date of Last Physical Exam (e.g. March 2026)"
                      className="tf-input" 
                      value={formData.lastPhysicalDate}
                      onChange={(e) => handleInputChange('lastPhysicalDate', e.target.value)}
                    />
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Under physician care?</div>
                  <div className="tf-row-content">
                    <div className="tf-radio-group" style={{ maxWidth: '280px', marginBottom: '10px' }}>
                      {['Yes', 'No'].map(val => (
                        <div 
                          key={val} 
                          className={`tf-radio-btn ${formData.underPhysicianCare === val ? 'selected' : ''}`}
                          onClick={() => handleInputChange('underPhysicianCare', val)}
                        >
                          {val}
                        </div>
                      ))}
                    </div>
                    {formData.underPhysicianCare === 'Yes' && (
                      <input 
                        type="text" 
                        placeholder="Please describe physician care reason..."
                        className="tf-input" 
                        value={formData.physicianCareReason}
                        onChange={(e) => handleInputChange('physicianCareReason', e.target.value)}
                        required
                        style={{ marginTop: '10px' }}
                      />
                    )}
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Tobacco Products?</div>
                  <div className="tf-row-content">
                    <div className="tf-radio-group" style={{ maxWidth: '280px' }}>
                      {['Yes', 'No'].map(val => (
                        <div 
                          key={val} 
                          className={`tf-radio-btn ${formData.usesTobacco === val ? 'selected' : ''}`}
                          onClick={() => handleInputChange('usesTobacco', val)}
                        >
                          {val}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Prescription Meds?</div>
                  <div className="tf-row-content">
                    <div className="tf-radio-group" style={{ maxWidth: '280px', marginBottom: '10px' }}>
                      {['Yes', 'No'].map(val => (
                        <div 
                          key={val} 
                          className={`tf-radio-btn ${formData.hasMedications === val ? 'selected' : ''}`}
                          onClick={() => handleInputChange('hasMedications', val)}
                        >
                          {val}
                        </div>
                      ))}
                    </div>
                    {formData.hasMedications === 'Yes' && (
                      <textarea 
                        className="tf-input" 
                        rows="3"
                        placeholder="List medications with dosages here..."
                        style={{ resize: 'none', borderRadius: '4px', marginTop: '10px' }}
                        value={formData.medicationList}
                        onChange={(e) => handleInputChange('medicationList', e.target.value)}
                        required
                      />
                    )}
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Pregnant or nursing?</div>
                  <div className="tf-row-content">
                    <div className="tf-radio-group" style={{ maxWidth: '280px' }}>
                      {['Yes', 'No', 'N/A'].map(val => (
                        <div 
                          key={val} 
                          className={`tf-radio-btn ${formData.isPregnant === val ? 'selected' : ''}`}
                          onClick={() => handleInputChange('isPregnant', val)}
                        >
                          {val}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="tf-sub-section-title">Select Medical Conditions that apply to you:</div>

                <div className="tf-row">
                  <div className="tf-row-label">Medical Conditions</div>
                  <div className="tf-row-content">
                    <div className="tf-checkbox-grid">
                      {[
                        { key: 'highBP', label: 'High Blood Pressure' },
                        { key: 'heartDisease', label: 'Heart Disease / Conditions' },
                        { key: 'diabetes', label: 'Diabetes' },
                        { key: 'asthma', label: 'Asthma / Respiratory' },
                        { key: 'hepatitis', label: 'Hepatitis / Liver Disease' },
                        { key: 'bleedingDisorders', label: 'Bleeding Disorders' },
                        { key: 'jointReplacement', label: 'Artificial Joint' },
                        { key: 'pacemaker', label: 'Heart Pacemaker' },
                        { key: 'epilepsy', label: 'Epilepsy / Seizures' },
                        { key: 'kidneyDisease', label: 'Kidney Disease' },
                        { key: 'stroke', label: 'Stroke / TIA' },
                        { key: 'cancer', label: 'Cancer / Tumors' },
                        { key: 'tuberculosis', label: 'Tuberculosis (TB)' },
                        { key: 'nervousDisorders', label: 'Nervous Disorders' },
                      ].map((cond) => (
                        <label 
                          key={cond.key} 
                          className={`tf-checkbox-card ${formData[cond.key] ? 'selected' : ''}`}
                          onClick={() => handleCheckboxChange(cond.key)}
                        >
                          <input type="checkbox" checked={formData[cond.key]} onChange={() => {}} />
                          <span>{cond.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="tf-sub-section-title">Select Allergies that apply to you:</div>

                <div className="tf-row" style={{ borderBottom: 'none' }}>
                  <div className="tf-row-label">Drug / Material Allergies</div>
                  <div className="tf-row-content">
                    <div className="tf-checkbox-grid">
                      {[
                        { key: 'allergyPenicillin', label: 'Penicillin' },
                        { key: 'allergyLatex', label: 'Latex' },
                        { key: 'allergyAnesthetics', label: 'Local Anesthetics' },
                        { key: 'allergyAspirin', label: 'Aspirin' },
                        { key: 'allergyCodeine', label: 'Codeine / Narcotics' },
                        { key: 'allergySulfa', label: 'Sulfa Drugs' },
                        { key: 'allergyAcrylic', label: 'Acrylic' },
                        { key: 'allergyMetal', label: 'Metals (Nickel/Gold)' },
                      ].map((alg) => (
                        <label 
                          key={alg.key} 
                          className={`tf-checkbox-card ${formData[alg.key] ? 'selected' : ''}`}
                          onClick={() => handleCheckboxChange(alg.key)}
                        >
                          <input type="checkbox" checked={formData[alg.key]} onChange={() => {}} />
                          <span>{alg.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 4: DENTAL HEALTH */}
            {currentTab === 'dental_health' && (
              <div className="tf-section-body" style={{ animation: 'fadeIn 0.3s ease' }}>
                <div className="tf-section-title">
                  <span>04.</span> Dental Health Screen
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Last Dental Clean / Xrays</div>
                  <div className="tf-row-content">
                    <div className="tf-content-grid-2">
                      <input 
                        type="text" 
                        placeholder="Date of Last Cleaning (e.g. Nov 2025)"
                        className="tf-input" 
                        value={formData.lastCleaningDate}
                        onChange={(e) => handleInputChange('lastCleaningDate', e.target.value)}
                      />
                      <input 
                        type="text" 
                        placeholder="Date of Last X-Rays (e.g. Nov 2025)"
                        className="tf-input" 
                        value={formData.lastXrayDate}
                        onChange={(e) => handleInputChange('lastXrayDate', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Reason for Visit</div>
                  <div className="tf-row-content">
                    <input 
                      type="text" 
                      placeholder="What is your primary dental goal or reason for visit today?"
                      className="tf-input" 
                      value={formData.visitReason}
                      onChange={(e) => handleInputChange('visitReason', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Active Dental Pain?</div>
                  <div className="tf-row-content">
                    <div className="tf-radio-group" style={{ maxWidth: '280px' }}>
                      {['Yes', 'No'].map(val => (
                        <div 
                          key={val} 
                          className={`tf-radio-btn ${formData.activePain === val ? 'selected' : ''}`}
                          onClick={() => handleInputChange('activePain', val)}
                        >
                          {val}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="tf-sub-section-title">Dental Symptoms Checklist:</div>

                <div className="tf-row" style={{ borderBottom: 'none' }}>
                  <div className="tf-row-label">Check All That Apply</div>
                  <div className="tf-row-content">
                    <div className="tf-checkbox-grid">
                      {[
                        { key: 'bleedingGums', label: 'Gums bleed when brushing' },
                        { key: 'sensitiveTeeth', label: 'Teeth sensitive to hot/cold' },
                        { key: 'jawClicking', label: 'Jaw clicks or pops on opening' },
                        { key: 'grindTeeth', label: 'Grind or clench teeth' },
                        { key: 'dryOuter', label: 'Frequent dry mouth' },
                        { key: 'orthoDone', label: 'Previous orthodontic work' },
                        { key: 'gumDisease', label: 'Treated for Periodontal disease' },
                      ].map((sym) => (
                        <label 
                          key={sym.key} 
                          className={`tf-checkbox-card ${formData[sym.key] ? 'selected' : ''}`}
                          onClick={() => handleCheckboxChange(sym.key)}
                        >
                          <input type="checkbox" checked={formData[sym.key]} onChange={() => {}} />
                          <span>{sym.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 5: CONSENT FOR USE & DISCLOSURE */}
            {currentTab === 'consent' && (
              <div className="tf-section-body" style={{ animation: 'fadeIn 0.3s ease' }}>
                <div className="tf-section-title">
                  <span>05.</span> HIPAA Privacy & Informed Treatment Consent
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">HIPAA Notice of Privacy</div>
                  <div className="tf-row-content">
                    <div className="tf-consent-box">
                      <strong>NOTICE OF PRIVACY PRACTICES (SMILE CLINIC)</strong><br />
                      This notice describes how medical and dental information about you may be used and disclosed and how you can get access to this information. Please review it carefully.<br /><br />
                      <strong>1. Uses and Disclosures:</strong> We use health information about you for treatment, payment, and healthcare operations. We may disclose health information to clinical team members, insurance providers, and billing processors to coordinate your treatment plans.<br /><br />
                      <strong>2. Individual Rights:</strong> You have the right to look at or get copies of your health records, request restrictions on uses of health details, and request confidential communication of health notifications.
                    </div>
                    <label 
                      className={`tf-checkbox-card ${formData.agreeHIPAA ? 'selected' : ''}`}
                      onClick={() => handleCheckboxChange('agreeHIPAA')}
                    >
                      <input type="checkbox" checked={formData.agreeHIPAA} onChange={() => {}} />
                      <span style={{ fontSize: '13px', fontWeight: '500' }}>I acknowledge that I have read or received a copy of the Smile Clinic HIPAA Privacy Notice.</span>
                    </label>
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Informed Consent</div>
                  <div className="tf-row-content">
                    <div className="tf-consent-box" style={{ height: '120px' }}>
                      <strong>INFORMED CONSENT FOR DENTAL TREATMENT</strong><br />
                      I authorize the clinical staff of Smile Clinic to perform dental examinations, X-rays, diagnostic services, local anesthetics, and dental procedures as mutually agreed upon. I understand that clinical treatment carries certain inherent risks (such as temporary numbness, sensitivity, or discomfort) and that results are not unconditionally guaranteed.
                    </div>
                    <label 
                      className={`tf-checkbox-card ${formData.agreeTreatment ? 'selected' : ''}`}
                      onClick={() => handleCheckboxChange('agreeTreatment')}
                    >
                      <input type="checkbox" checked={formData.agreeTreatment} onChange={() => {}} />
                      <span style={{ fontSize: '13px', fontWeight: '500' }}>I consent to dental examinations and clinical diagnostics at Smile Clinic.</span>
                    </label>
                  </div>
                </div>

                <div className="tf-row" style={{ borderBottom: 'none' }}>
                  <div className="tf-row-label">Electronic Signature</div>
                  <div className="tf-row-content">
                    <input 
                      type="text" 
                      placeholder="Type your full legal name to sign electronically"
                      className="tf-input" 
                      value={formData.signatureName}
                      onChange={(e) => handleInputChange('signatureName', e.target.value)}
                      required 
                      style={{ marginBottom: '15px' }}
                    />
                    
                    {formData.signatureName.trim() && (
                      <div style={{ animation: 'fadeIn 0.3s ease', textAlign: 'center' }}>
                        <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#64748b', letterSpacing: '1px', fontWeight: '700', marginBottom: '4px' }}>Live Handwriting Preview</div>
                        <div className="tf-signature-preview">
                          {formData.signatureName}
                        </div>
                        <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                          Signed Electronically on: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 6: FINANCIAL OPTIONS */}
            {currentTab === 'financial' && (
              <div className="tf-section-body" style={{ animation: 'fadeIn 0.3s ease' }}>
                <div className="tf-section-title">
                  <span>06.</span> Financial Responsibility & Policy
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Payment Method</div>
                  <div className="tf-row-content">
                    <select 
                      className="tf-select"
                      value={formData.preferredPayment}
                      onChange={(e) => handleInputChange('preferredPayment', e.target.value)}
                      required
                    >
                      <option value="">Select Preferred Method of Payment</option>
                      <option value="CreditCard">Credit Card (Visa/Mastercard/Amex)</option>
                      <option value="CareCredit">CareCredit Dental Financing</option>
                      <option value="Check">Personal Check</option>
                      <option value="Cash">Cash Payments</option>
                    </select>
                  </div>
                </div>

                <div className="tf-row">
                  <div className="tf-row-label">Billing Address Option</div>
                  <div className="tf-row-content">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>Is your billing address the same as your home address?</span>
                      <div className="tf-radio-group" style={{ maxWidth: '300px' }}>
                        {[
                          { val: true, text: 'Yes' },
                          { val: false, text: 'No' }
                        ].map(item => (
                          <div 
                            key={item.text} 
                            className={`tf-radio-btn ${formData.billingAddressSame === item.val ? 'selected' : ''}`}
                            onClick={() => handleInputChange('billingAddressSame', item.val)}
                          >
                            {item.text}
                          </div>
                        ))}
                      </div>
                    </div>

                    {!formData.billingAddressSame && (
                      <div style={{ animation: 'fadeIn 0.3s ease', marginTop: '20px', border: '1.5px dashed #cbd5e1', padding: '24px', borderRadius: '4px', backgroundColor: '#f8fafc' }}>
                        <div className="tf-sub-section-title" style={{ marginTop: '0', marginBottom: '15px' }}>Billing Address Details</div>
                        
                        <div className="tf-content-grid-2" style={{ marginBottom: '15px' }}>
                          <input 
                            type="text" 
                            placeholder="Billing Street Address"
                            className="tf-input" 
                            value={formData.billingStreet}
                            onChange={(e) => handleInputChange('billingStreet', e.target.value)}
                            required 
                          />
                          <input 
                            type="text" 
                            placeholder="Billing City"
                            className="tf-input" 
                            value={formData.billingCity}
                            onChange={(e) => handleInputChange('billingCity', e.target.value)}
                            required 
                          />
                        </div>

                        <div className="tf-content-grid-2">
                          <input 
                            type="text" 
                            placeholder="Billing State (e.g. FL)"
                            maxLength="2"
                            className="tf-input" 
                            value={formData.billingState}
                            onChange={(e) => handleInputChange('billingState', e.target.value)}
                            required 
                          />
                          <input 
                            type="text" 
                            placeholder="Billing Zip Code"
                            maxLength="5"
                            className="tf-input" 
                            value={formData.billingZip}
                            onChange={(e) => handleInputChange('billingZip', e.target.value)}
                            required 
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="tf-row" style={{ borderBottom: 'none' }}>
                  <div className="tf-row-label">Financial Policy</div>
                  <div className="tf-row-content">
                    <label 
                      className={`tf-checkbox-card ${formData.agreeFinancialPolicy ? 'selected' : ''}`}
                      onClick={() => handleCheckboxChange('agreeFinancialPolicy')}
                    >
                      <input type="checkbox" checked={formData.agreeFinancialPolicy} onChange={() => {}} />
                      <span style={{ fontSize: '13px', fontWeight: '500', lineHeight: '1.4' }}>I acknowledge and agree to take full financial responsibility for all dental treatments rendered at Smile Clinic.</span>
                    </label>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 7: APNEA RISK EVALUATION (STOP-BANG screening) */}
            {currentTab === 'apnea_risk' && (
              <div className="tf-section-body" style={{ animation: 'fadeIn 0.3s ease' }}>
                <div className="tf-section-title">
                  <span>07.</span> Sleep Apnea Risk Evaluation (STOP-BANG Questionnaire)
                </div>

                <p style={{ fontSize: '13px', color: '#475569', lineHeight: '1.6', marginBottom: '25px' }}>
                  The STOP-BANG questionnaire is a highly reliable clinical screening tool used to identify the risk level of Obstructive Sleep Apnea (OSA). Please answer the following screening questions truthfully.
                </p>

                <div style={{ marginTop: '10px' }}>
                  {[
                    { key: 'apneaSnore', label: 'Snoring: Do you snore loudly? (Loud enough to be heard through closed doors)' },
                    { key: 'apneaTired', label: 'Tiredness: Do you often feel tired, fatigued, or sleepy during daytime?' },
                    { key: 'apneaObserved', label: 'Observed: Has anyone observed you stop breathing or gasping/choking during sleep?' },
                    { key: 'apneaPressure', label: 'Pressure: Do you have or are you being treated for High Blood Pressure?' },
                    { key: 'apneaBmi', label: 'Body Mass Index: Is your BMI greater than 35 kg/m²?' },
                    { key: 'apneaAge', label: 'Age: Are you older than 50 years of age?' },
                    { key: 'apneaNeck', label: 'Neck: Is your shirt collar size 16 inches / 40cm or larger?' },
                    { key: 'apneaGenderMale', label: 'Gender: Are you Male?' },
                  ].map((q) => (
                    <div key={q.key} className="tf-row">
                      <div className="tf-row-label" style={{ fontSize: '12px', color: '#1a2530', textTransform: 'none', letterSpacing: 'normal', fontWeight: '500' }}>
                        {q.label}
                      </div>
                      <div className="tf-row-content">
                        <div className="tf-radio-group" style={{ width: '160px' }}>
                          {['Yes', 'No'].map(val => (
                            <div 
                              key={val} 
                              className={`tf-radio-btn ${formData[q.key] === val ? 'selected' : ''}`}
                              style={{ padding: '8px' }}
                              onClick={() => handleInputChange(q.key, val)}
                            >
                              {val}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Live calculated clinical sleep apnea risk dashboard */}
                <div className="tf-row" style={{ borderBottom: 'none' }}>
                  <div className="tf-row-label">Calculated OSA Risk Level</div>
                  <div className="tf-row-content">
                    <div className="tf-apnea-result-box" style={{ marginTop: '0' }}>
                      <div className="tf-apnea-score">{apneaScore} <span style={{ fontSize: '20px', color: '#94a3b8', fontWeight: '400' }}>/ 8</span></div>
                      <div className="tf-apnea-indicator" style={{ backgroundColor: apneaRisk.color }}>
                        {apneaRisk.label}
                      </div>
                      <p style={{ fontSize: '12px', color: '#64748b', marginTop: '15px', lineHeight: '1.5' }}>
                        * Low Risk: 0-2 score | Intermediate Risk: 3-4 score | High Risk: 5-8 score.<br />
                        This evaluation will be reviewed by our clinical practitioners during your consultation.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* ACTION FOOTER BUTTONS */}
            <div className="tf-footer-buttons">
              {currentTab !== 'patient_info' && (
                <button type="button" className="tf-btn tf-btn-back" onClick={handleBack}>
                  ← Back
                </button>
              )}

              {currentTab === 'apnea_risk' ? (
                <button type="submit" className="tf-btn tf-btn-submit">
                  Submit Form ✓
                </button>
              ) : (
                <button type="submit" className="tf-btn tf-btn-next">
                  Next Step →
                </button>
              )}
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}

// --- 2. APPOINTMENT FORM MODAL (Compact & Scrollable) ---
// --- 2. APPOINTMENT FORM MODAL (Glassmorphic & Integrated Calendar) ---
const AppointmentForm = ({ isOpen, onClose, prefilledService }) => {
  const [formState, setFormState] = useState({
    location: 'Aventura',
    name: '',
    phone: '',
    message: ''
  });
  const [selectedDateTime, setSelectedDateTime] = useState({ date: null, time: null });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setSelectedDateTime({ date: null, time: null });
      setFormState({
        location: 'Aventura',
        name: '',
        phone: '',
        message: prefilledService ? `Inquiry regarding: ${prefilledService}` : ''
      });
    }
  }, [isOpen, prefilledService]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.phone) {
      alert("Please enter your name and phone number.");
      return;
    }
    setIsSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 3500);
  };

  const formatDateLabel = (date) => {
    if (!date) return '';
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  if (!isOpen) return null;

  if (isSubmitted) {
    return (
      <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(35, 36, 44, 0.95)', backdropFilter: 'blur(30px)', zIndex: 5000, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter', sans-serif" }}>
        <div style={{ textAlign: 'center', maxWidth: '500px', padding: '40px' }}>
          <div className="success-checkmark">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52" style={{ width: '80px', height: '80px', display: 'block', margin: '0 auto' }}>
              <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
              <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
            </svg>
          </div>
          <h3 style={{ fontFamily: "var(--font-serif)", fontSize: '32px', color: '#ffffff', marginBottom: '15px' }}>Request Confirmed</h3>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', margin: 0 }}>
            Your consultation request for <strong>{selectedDateTime.date ? formatDateLabel(selectedDateTime.date) : ''}</strong> {selectedDateTime.time ? `at ${selectedDateTime.time}` : ''} at our <strong>{formState.location}</strong> clinic has been received. Our VIP concierge team will reach out to you shortly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(35, 36, 44, 0.85)', backdropFilter: 'blur(30px)', zIndex: 5000, display: 'flex', flexDirection: 'column', fontFamily: "'Inter', sans-serif", overflowY: 'auto', overflowX: 'hidden', color: '#ffffff' }}>
      <div style={{ position: 'sticky', top: 0, width: '100%', padding: '30px 50px', display: 'flex', justifyContent: 'flex-end', zIndex: 100, boxSizing: 'border-box' }}>
         <div onClick={onClose} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', padding: '10px 22px', borderRadius: '50px', transition: 'all 0.3s' }}>Close [✕]</div>
      </div>
      
      <div style={{ flexGrow: 1, padding: '0 50px 80px 50px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 10 }}>
          <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', fontWeight: '400', color: '#ffffff', marginBottom: '40px', fontFamily: "'Playfair Display', serif", lineHeight: '1.2' }}>
            Ready to book your private consultation? <br />
            <span style={{ color: 'var(--color-accent-gold)', fontStyle: 'italic' }}>Select your time and details.</span>
          </h2>
          
          <form onSubmit={handleSubmit} style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '50px' }}>
            {/* Left side inputs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'rgba(255,255,255,0.4)', marginBottom: '12px' }}>
                  Select Clinic Location
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                  {['Aventura', 'Bay Harbor', 'Coral Gables'].map((loc) => (
                    <label key={loc} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', color: formState.location === loc ? '#ffffff' : 'rgba(255,255,255,0.6)', border: formState.location === loc ? '1px solid #c5a386' : '1px solid rgba(255,255,255,0.1)', padding: '10px 20px', borderRadius: '30px', backgroundColor: formState.location === loc ? 'rgba(197, 163, 134, 0.15)' : 'rgba(255,255,255,0.02)', transition: 'all 0.3s' }}>
                      <input type="radio" name="modal-location" value={loc} checked={formState.location === loc} onChange={(e) => setFormState({ ...formState, location: e.target.value })} style={{ accentColor: '#c5a386', display: 'none' }} /> {loc}
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'rgba(255,255,255,0.4)', marginBottom: '8px' }}>
                  Your Details
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <input type="text" placeholder="Full Name" required value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} style={{ width: '100%', padding: '18px 25px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.15)', backgroundColor: 'rgba(255,255,255,0.02)', color: '#ffffff', outline: 'none', fontSize: '14px', transition: 'all 0.3s' }} />
                  <input type="tel" placeholder="Phone Number" required value={formState.phone} onChange={(e) => setFormState({ ...formState, phone: e.target.value })} style={{ width: '100%', padding: '18px 25px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.15)', backgroundColor: 'rgba(255,255,255,0.02)', color: '#ffffff', outline: 'none', fontSize: '14px', transition: 'all 0.3s' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'rgba(255,255,255,0.4)', marginBottom: '8px' }}>
                  Additional Notes
                </label>
                <textarea placeholder="Tell us about your dental goals or questions..." rows="3" value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} style={{ width: '100%', padding: '18px 25px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.15)', backgroundColor: 'rgba(255,255,255,0.02)', color: '#ffffff', outline: 'none', fontSize: '14px', resize: 'none', transition: 'all 0.3s' }}></textarea>
              </div>

              <div style={{ marginTop: '10px' }}>
                <button type="submit" className="cta-pill-btn" style={{ width: '100%', justifyContent: 'center', padding: '18px' }}>
                  <span>Request Premium Booking →</span>
                </button>
              </div>
            </div>
            
            {/* Right side CalendarBooking */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <CalendarBooking onSelect={setSelectedDateTime} />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

// --- 3. THE ELITE MENU OVERLAY (Restored Roll Effect) ---
const MenuOverlay = ({ isOpen, closeMenu }) => {
  const overlayRef = useRef()
  const navigate = useNavigate()
  const location = useLocation()

  useLayoutEffect(() => {
    if (isOpen) {
      gsap.to(overlayRef.current, { y: '0%', duration: 1.2, ease: 'expo.inOut' })
      gsap.fromTo(".m-roll", { y: "100%", opacity: 0 }, { y: "0%", opacity: 1, duration: 0.8, stagger: 0.1, delay: 0.5, ease: 'power4.out' })
    } else {
      gsap.to(overlayRef.current, { y: '-100%', duration: 0.8, ease: 'expo.inOut' })
    }
  }, [isOpen])

  const handleLinkClick = (targetId) => {
    closeMenu()
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: targetId } })
    } else {
      setTimeout(() => {
        const element = document.getElementById(targetId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 500)
    }
  }

  const serviceThumbs = [{ n: 'Esthetic', img: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=400' }, { n: 'Restorative', img: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=400' }, { n: 'Preventive', img: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=400' }, { n: 'Beyond', img: 'https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?q=80&w=400' }]
  const links = ['Philosophy', 'Laboratory', 'Technology', 'Contact']

  return (
    <div ref={overlayRef} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', backgroundColor: '#0a0a0a', zIndex: 4000, transform: 'translateY(-100%)', display: 'flex', color: 'white', overflow: 'hidden', fontFamily: "'Inter', sans-serif" }}>
      <div style={{ width: '35%', borderRight: '1px solid #1a1a1a', padding: '80px 60px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '24px', fontWeight: '800', fontFamily: "'Playfair Display', serif" }}>SMILE CLINIC</div>
          <div onClick={closeMenu} style={{ cursor: 'pointer', fontSize: '11px', marginTop: '30px', letterSpacing: '4px', opacity: 0.4 }}>[ CLOSE ]</div>
        </div>
      </div>
      <div style={{ width: '65%', padding: '100px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ marginBottom: '60px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
            {serviceThumbs.map((t, i) => (
              <div key={i} className="m-roll">
                <div style={{ width: '100%', aspectRatio: '4/5', overflow: 'hidden', marginBottom: '10px', borderRadius: '4px' }}><img src={t.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
                <p style={{ fontSize: '9px', fontWeight: 'bold', color: '#555' }}>{t.n}</p>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px 60px' }}>
          {links.map((link, i) => {
            const targetId = 
              link === 'Philosophy' ? 'bespoke-sec' :
              link === 'Laboratory' ? 'artistry-sec' :
              link === 'Technology' ? 'tech-sec' :
              link === 'Contact' ? 'contact-sec' : '';

            return (
              <div key={i} className="m-roll" style={{ overflow: 'hidden', height: '65px' }}>
                <div 
                  className="mega-link-box" 
                  onClick={() => handleLinkClick(targetId)}
                  style={{ textDecoration: 'none', color: 'white', display: 'block', height: '100%', cursor: 'pointer' }}
                >
                  <div className="mega-link-inner" style={{ transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                    <div style={{ fontSize: '42px', fontFamily: "'Playfair Display', serif", lineHeight: '65px', height: '65px' }}>{link}</div>
                    <div style={{ fontSize: '42px', fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#b5a397', lineHeight: '65px', height: '65px' }}>{link}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <style>{`.mega-link-box:hover .mega-link-inner { transform: translateY(-65px); }`}</style>
    </div>
  )
}


// --- 4. THE HOME PAGE (Hero & Cards GSAP Effects) ---
const Home = ({ openMenu, openForm }) => {
  const component = useRef()
  const [activeTechTab, setActiveTechTab] = useState(0)
  const [activeFaq, setActiveFaq] = useState(null)
  const location = useLocation()

  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      const targetId = location.state.scrollTo
      window.history.replaceState({}, document.title)
      setTimeout(() => {
        const element = document.getElementById(targetId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 600)
    }
  }, [location])
  
  // States for unified book a call form
  const [bookingForm, setBookingForm] = useState({
    location: "Aventura",
    name: "",
    phone: "",
    message: ""
  })
  const [bookingStatus, setBookingStatus] = useState("")

  const handleBookingSubmit = (e) => {
    e.preventDefault()
    if (!bookingForm.name || !bookingForm.phone) {
      alert("Please enter both your name and phone number.")
      return
    }
    setBookingStatus("submitting")
    setTimeout(() => {
      setBookingStatus("success")
      setBookingForm({ location: "Aventura", name: "", phone: "", message: "" })
    }, 1200)
  }

  // High-Tech Digital Dentistry diagnostics sequence
  const techTabs = [
    {
      num: "01",
      navTitle: "Digital Smile Design",
      title: "Digital Smile Design (DSD)",
      desc: "Using high-definition photography, 3D face scanners, and intelligent software algorithms, we map and sculpt your ideal smile in virtual real-time before initiating treatment. This ensures complete visual transparency and alignment with your facial dynamics.",
      img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80"
    },
    {
      num: "02",
      navTitle: "Intraoral 3D Scanners",
      title: "High-Speed Intraoral Scanning",
      desc: "We completely eliminate messy, uncomfortable physical impressions. Our advanced high-precision 3D digital scanners map your entire dentition down to 20 microns in less than 60 seconds, creating flawless files for dental restoration.",
      img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"
    },
    {
      num: "03",
      navTitle: "Digital CBCT 3D X-Rays",
      title: "Cone Beam 3D Diagnostics",
      desc: "Our low-radiation CBCT imaging produces high-resolution 3D records of your jaw bone structures, nerves, and soft tissues. This micro-precision data is used to plan highly secure, perfect-placement implant therapies.",
      img: "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&w=800&q=80"
    },
    {
      num: "04",
      navTitle: "CAD/CAM In-Lab Milling",
      title: "Robotic CAD/CAM Precision",
      desc: "We harness high-speed smart ceramic milling robotics directly connected to our digital design workspace. This allows us to cut, glaze, and finish perfect natural crowns, inlays, and veneers in record time.",
      img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80"
    }
  ]

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Split Hero Parallax timeline
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".split-hero",
          start: "top top",
          end: "+=280%",
          scrub: 1.2,
          pin: true,
          pinSpacing: true
        }
      })
      // Slide left panel completely left and fade out its children
      heroTl.to(".split-hero-left", { xPercent: -100, duration: 1.5, ease: "none" }, 0)
      heroTl.to(".split-hero-left > div", { opacity: 0, x: -80, duration: 1.2, ease: "none" }, 0)
      
      // Expand right panel (video) to 100% full screen width
      heroTl.to(".split-hero-right", { width: "100%", left: "0%", duration: 1.5, ease: "none" }, 0)
      
      // Fade out the elegant split overlay title quickly as scroll starts
      heroTl.to(".hero-overlay-title-custom", { 
        opacity: 0, 
        y: -100, 
        duration: 0.4, 
        ease: "power2.out" 
      }, 0)
      
      // Fade out the video bottom taglines quickly
      heroTl.to(".hero-video-bottom-info", { 
        opacity: 0, 
        y: 40, 
        duration: 0.3, 
        ease: "power2.out" 
      }, 0)

      // Pad the timeline slightly so the transition is smooth
      heroTl.to({}, { duration: 0.5 });

      // Page-load entrance animation for the Premium Esthetic Dentistry title
      gsap.fromTo([".premium-word", ".esthetic-word", ".dentistry-word"], 
        { opacity: 0, y: 70 },
        {
          opacity: 1,
          y: 0,
          duration: 2.2,
          ease: "power4.out",
          stagger: 0.2
        }
      );

      // Unified Scroll Reveal for Editorial Sections (Bespoke, Artistry, Tech)
      [".philosophy-sec", ".artistry-lab-sec", ".tech-suite-sec"].forEach((secClass) => {
        gsap.fromTo([`${secClass} .editorial-label`, `${secClass} .editorial-heading`, `${secClass} .editorial-desc`, `${secClass} .card-link-arrow`, `${secClass} .phil-right`, `${secClass} .lab-right`, `${secClass} .tech-right`],
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.4,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: secClass,
              start: "top 80%"
            }
          }
        );
      });

      // Goals left content fade reveal (including heading, desc, and button)
      gsap.fromTo([".goals-title-line", ".goals-desc", ".goals-left .cta-pill-btn"], 
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          stagger: 0.18,
          scrollTrigger: {
            trigger: ".goals-main-grid",
            start: "top 85%"
          }
        }
      );

      // Goals Image Parallax
      gsap.fromTo(".parallax-img", 
        { yPercent: -15, scale: 1.15 },
        {
          yPercent: 15,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".goals-image-wrapper",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2
          }
        }
      );

      // Premium Feature Cards Fade In
      gsap.fromTo(".premium-feature-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.6,
          ease: "expo.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".premium-card-grid",
            start: "top 80%"
          }
        }
      );

      // Testimonial Fade in
      gsap.fromTo(".goals-testimonial-card",
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.8,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".goals-image-wrapper",
            start: "top 60%"
          }
        }
      );

      // Services Item List smooth fade and scale
      gsap.fromTo(".interactive-service-item",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".interactive-services-sec",
            start: "top 75%"
          }
        }
      );

      // Doctors Bio Cards side-by-side transition
      gsap.fromTo(".doctor-fashion-card",
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.8,
          stagger: 0.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".doctors-sec",
            start: "top 75%"
          }
        }
      );

      // Doctors Image Parallax Zoom
      gsap.fromTo(".doctor-image-wrapper img",
        { scale: 1.2 },
        {
          scale: 1,
          duration: 2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".doctors-sec",
            start: "top 75%"
          }
        }
      );

      // Before & After Cards Stagger
      gsap.fromTo(".ba-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.8,
          stagger: 0.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".before-after-sec",
            start: "top 75%"
          }
        }
      );
      
      // Before & After Image Zoom
      gsap.fromTo(".ba-img",
        { scale: 1.15 },
        {
          scale: 1,
          duration: 2.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".before-after-sec",
            start: "top 75%"
          }
        }
      );

      // Statistics Concentric Rings Rotation (Spinning)
      gsap.to(".orbital-ring", {
        rotation: 360,
        transformOrigin: "center center",
        duration: 25,
        ease: "none",
        repeat: -1
      });

      // SVG Canvas Perspective Rotation on Scroll (Horizontal-to-Vertical)
      gsap.fromTo(".stats-svg-canvas",
        { rotationX: 75, rotationY: 10, scale: 0.8, opacity: 0.2 },
        {
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          opacity: 1,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".statistics-sec",
            start: "top 95%",
            end: "bottom 35%",
            scrub: 1.5
          }
        }
      );

      // Wireframe U-Basket reveal path animation
      gsap.fromTo(".stats-basket-path",
        { strokeDashoffset: 1000, strokeDasharray: "6 6" },
        {
          strokeDashoffset: 0,
          duration: 2.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".statistics-sec",
            start: "top 75%",
            toggleActions: "restart none none reset"
          }
        }
      );

      // Ultimate Bouncing Balls Gravity Drop & Settle (Uchal kar settle hona!)
      gsap.fromTo(".stat-bubble",
        { 
          opacity: 0, 
          y: -480, // Drops from the ceiling!
          scale: 0.3,
          rotation: -30
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          duration: 2.5,
          stagger: 0.15,
          ease: "bounce.out(1.4, 0.45)", // Flawless realistic bouncing sphere mechanics
          scrollTrigger: {
            trigger: ".statistics-sec",
            start: "top 70%",
            toggleActions: "restart none none reset"
          }
        }
      );

      // Reliable Count-up Numbers when landing
      const statNumbers = document.querySelectorAll(".bubble-number");
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute("data-target"), 10);
        if (isNaN(target)) return;
        gsap.fromTo(stat, 
          { textContent: 0 },
          {
            textContent: target,
            duration: 2.4,
            ease: "power2.out",
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: ".statistics-sec",
              start: "top 70%",
              toggleActions: "restart none none reset"
            }
          }
        );
      });

      // Testimonials Stagger
      gsap.fromTo(".test-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.8,
          stagger: 0.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".testimonials-grid-sec",
            start: "top 75%"
          }
        }
      );

      // Awards Logos Stagger
      gsap.fromTo(".award-logo", 
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".awards-sec",
            start: "top 95%",
            toggleActions: "play none none none"
          }
        }
      );

      // FAQ Layout Stagger
      gsap.fromTo(".faq-item",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.15,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".faq-sec",
            start: "top 75%"
          }
        }
      );

      // Final Cinematic CTA Reveal
      gsap.fromTo(".final-cta-content",
        { scale: 0.95, opacity: 0, y: 60 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".final-cta-sec",
            start: "top 65%"
          }
        }
      );

      // Cinematic Body Background Transition
      ScrollTrigger.create({
        trigger: ".artistry-lab-sec",
        start: "top center",
        end: "bottom center",
        onEnter: () => gsap.to(component.current, { backgroundColor: "#0a0a0a", duration: 1.2, ease: "power2.inOut" }),
        onLeave: () => gsap.to(component.current, { backgroundColor: "#f4f2ee", duration: 1.2, ease: "power2.inOut" }),
        onEnterBack: () => gsap.to(component.current, { backgroundColor: "#0a0a0a", duration: 1.2, ease: "power2.inOut" }),
        onLeaveBack: () => gsap.to(component.current, { backgroundColor: "#f4f2ee", duration: 1.2, ease: "power2.inOut" })
      });

      // Cinematic Footer Parallax Curtain Reveal
      gsap.fromTo(".footer-parallax-inner",
        { yPercent: -30 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".footer-lux-sec",
            start: "top bottom",
            end: "bottom bottom",
            scrub: true
          }
        }
      );

      // Force recalculation of scroll heights to resolve dynamic rendering issues
      ScrollTrigger.refresh();

      // Reliable timeout fallback for rendering finishes
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 1000);

    }, component)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={component} className="home-shell" style={{ width: '100%', overflowX: 'hidden', backgroundColor: 'var(--color-bg-cream)' }}>
      
      {/* 1. Header / Navigation Overlay */}
      <nav className="navbar-custom">
        <div style={{ display: 'flex', gap: '50px', alignItems: 'center' }}>
          <div style={{ fontSize: '18px', fontWeight: '800', letterSpacing: '2px', color: 'var(--color-text-charcoal)' }}>SMILE CLINIC</div>
          <ul className="nav-links-custom">
            <li onClick={openMenu} className="nav-item-custom">Menu ☰</li>
          </ul>
        </div>
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          <Link to="/patient-form" className="nav-item-custom" style={{ textDecoration: 'none' }}>Patient Form ↗</Link>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '11px', fontWeight: '800', letterSpacing: '1px', fontFamily: 'var(--font-display)' }}>(305) 682-1414</div>
          </div>
          <button onClick={openForm} className="cta-pill-btn">
            <span>Book A Call +</span>
          </button>
        </div>
      </nav>

      {/* 2. Modern Split Screen Hero (Aventura Style) */}
      <section className="split-hero">
        <div className="split-hero-left">
          {/* Background Glows */}
          <div className="hero-glow-container">
            <div className="hero-glow-1"></div>
            <div className="hero-glow-2"></div>
          </div>
          
          {/* Top Info Area */}
          <div className="hero-left-top-container" style={{ position: 'relative', zIndex: 10 }}>
            {/* Google Reviews Badge */}
            <div className="google-reviews-header-badge" style={{ marginBottom: '15px' }}>
              <span className="google-g-logo">G</span>
              <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--color-text-charcoal)' }}>★ 4.9 Rating</span>
              <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', fontWeight: '500' }}>(500+ Reviews)</span>
            </div>

            {/* Elegant Compact Horizontal Locations Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>
              <span>Based in:</span>
              <span style={{ color: 'var(--color-accent-gold-dark)', fontStyle: 'italic', fontFamily: 'var(--font-serif)', fontSize: '13px', textTransform: 'none', letterSpacing: '0' }}>Aventura</span>
              <span>&bull;</span>
              <span style={{ color: 'var(--color-accent-gold-dark)', fontStyle: 'italic', fontFamily: 'var(--font-serif)', fontSize: '13px', textTransform: 'none', letterSpacing: '0' }}>Bay Harbor</span>
              <span>&bull;</span>
              <span style={{ color: 'var(--color-accent-gold-dark)', fontStyle: 'italic', fontFamily: 'var(--font-serif)', fontSize: '13px', textTransform: 'none', letterSpacing: '0' }}>Coral Gables</span>
            </div>
          </div>

          {/* Bottom CTAs Container */}
          <div className="hero-bottom-ctas-container">
            <button onClick={() => openForm()} className="cta-pill-btn hero-card-btn">
              <span>Book Appointment</span>
            </button>
            <button 
              onClick={() => window.open('https://wa.me/13056821414?text=Hello%20Smile%20Clinic%2C%20I%20would%20like%20to%20schedule%20a%20private%20consultation.', '_blank')} 
              className="cta-whatsapp-outline hero-card-btn"
            >
              <span>WhatsApp Consultation</span>
            </button>
          </div>
        </div>
        <div className="split-hero-right">
          <video autoPlay loop muted playsInline>
            <source src="/hero.mp4" type="video/mp4" />
          </video>
        </div>
        
        {/* Elegant Premium Esthetic Dentistry split overlay title centered horizontally & vertically */}
        <div className="hero-overlay-title-custom">
          <div className="hero-title-row-1">
            <span className="premium-word">Premium</span>
          </div>
          <div className="hero-title-row-2">
            <div className="hero-title-left">
              <span className="esthetic-word">Esthetic</span>
            </div>
            <div className="hero-title-right">
              <span className="dentistry-word italic">Dentistry</span>
            </div>
          </div>
        </div>

        {/* Dynamic luxury taglines at the bottom of the video column */}
        <div className="hero-video-bottom-info">
          <div className="video-bottom-left">
            Designing smiles that are as healthy as they are beautiful
          </div>
          <div className="video-bottom-right">
            We combine advanced science<br />with an artist's touch.
          </div>
        </div>
      </section>

      {/* --- Premium Luxury Goals Overlay Section --- */}
      <section className="goals-overlay-sec">
        <div className="goals-top-row">
          <div className="goals-top-text">With decades of combined experience</div>
          <div className="goals-avatars">
            <div className="avatar-item" style={{ backgroundImage: 'url(/dr_alvarez.png)' }}></div>
            <div className="avatar-item" style={{ backgroundImage: 'url(/dr_rostova.png)' }}></div>
            <div className="avatar-item" style={{ backgroundImage: 'url(/dr_prosthodontist.png)' }}></div>
            <div className="avatar-badge">+20</div>
          </div>
        </div>
        
        <div className="goals-main-grid">
          <div className="goals-left">
            <div className="goals-title-wrapper">
              <h2 className="goals-title-line">Our goal is</h2>
              <h2 className="goals-title-line italic-gold">perfection.</h2>
            </div>
            <p className="goals-desc">We deliver world-class dental and aesthetic care through advanced clinical techniques, custom-crafted treatments, and a bespoke level of luxury service designed to make every patient feel valued. By combining cutting-edge dental science with a highly sophisticated aesthetic eye, our elite clinicians ensure that every treatment is a seamless blend of health, structural harmony, and natural elegance.</p>
            <button className="cta-pill-btn btn-outline" onClick={() => document.querySelector('.philosophy-sec')?.scrollIntoView({ behavior: 'smooth' })}>
              <span>The Clinic +</span>
            </button>
          </div>
          
          <div className="goals-right">
            <div className="goals-image-wrapper">
              {/* Parallax Image */}
              <img className="parallax-img" src="/luxury_lobby.png" alt="Clinical Excellence" />
            </div>
            
            {/* Glassmorphism Testimonial Overlay */}
            <div className="goals-testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p>"The pinnacle of modern dentistry. My smile was crafted with absolute precision and artistry."</p>
              <div className="testimonial-author">— Elena R.</div>
            </div>
          </div>
        </div>

        <div className="premium-card-grid">
          {/* Card 1: Bespoke Care */}
          <div className="premium-feature-card lux-img-card" onClick={() => document.getElementById('bespoke-sec')?.scrollIntoView({ behavior: 'smooth' })}>
            <div className="card-image-wrap" style={{ backgroundImage: 'url(/bespoke_care.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
            </div>
            <div className="card-content">
              <h4>Bespoke Care</h4>
              <p>Every treatment plan is exclusively tailored to your unique facial aesthetics and dental structure.</p>
              <span className="card-link-arrow">Explore +</span>
            </div>
          </div>
          
          {/* Card 2: Medical Artistry */}
          <div className="premium-feature-card lux-img-card" onClick={() => document.getElementById('artistry-sec')?.scrollIntoView({ behavior: 'smooth' })}>
            <div className="card-image-wrap" style={{ backgroundImage: 'url(/medical_artistry.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
            </div>
            <div className="card-content">
              <h4>Medical Artistry</h4>
              <p>Master ceramists and elite clinicians collaborate to achieve uncompromised natural beauty.</p>
              <span className="card-link-arrow">The Lab +</span>
            </div>
          </div>
          
          {/* Card 3: Painless Excellence */}
          <div className="premium-feature-card lux-img-card" onClick={() => document.getElementById('tech-sec')?.scrollIntoView({ behavior: 'smooth' })}>
            <div className="card-image-wrap" style={{ backgroundImage: 'url(/painless_excellence.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
            </div>
            <div className="card-content">
              <h4>Painless Excellence</h4>
              <p>State-of-the-art technology ensures your experience is entirely serene and completely comfortable.</p>
              <span className="card-link-arrow">Technology +</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- NEW/UPGRADED DISTINCT SECTIONS --- */}

      {/* 1. BESPOKE CARE SECTION */}
      <section id="bespoke-sec" className="philosophy-sec">
        <div className="phil-grid">
          <div className="phil-left">
            <div className="editorial-label">Bespoke Care</div>
            <h2 className="editorial-heading">A Smile is a <span className="italic-gold">Living Masterpiece</span></h2>
            <p className="editorial-desc">We preserve its natural allure through state-of-the-art biological dentistry, custom-engineered aesthetics, and high-precision digital diagnostics. Our philosophy is rooted in conservative preservation, ensuring that your natural tooth structure is respected while achieving breathtaking, symmetrical, and structurally sound smile enhancements.</p>
            <div style={{ marginTop: '30px' }}>
              <span className="card-link-arrow" style={{ cursor: 'pointer' }} onClick={() => document.getElementById('artistry-sec')?.scrollIntoView({ behavior: 'smooth' })}>Discover Our Philosophy &rarr;</span>
            </div>
          </div>
          <div className="phil-right" style={{ 
            backgroundImage: 'url(https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80)'
          }}>
          </div>
        </div>
      </section>

      {/* 2. MEDICAL ARTISTRY & LAB SECTION */}
      <section id="artistry-sec" className="artistry-lab-sec">
        <div className="lab-grid">
          <div className="lab-left">
            <div className="editorial-label">Medical Artistry</div>
            <h2 className="editorial-heading">The In-House <span className="italic-gold">Master Laboratory</span></h2>
            <p className="editorial-desc">Our masters of ceramic and composite engineering work mere steps away from the clinical chair. This immediate collaboration between doctor and technician ensures that every restoration matches the unique texture, translucency, and life-like character of your natural dentition.</p>
            <div style={{ marginTop: '30px' }}>
              <span className="card-link-arrow" style={{ cursor: 'pointer' }} onClick={() => document.getElementById('tech-sec')?.scrollIntoView({ behavior: 'smooth' })}>Explore the Lab &rarr;</span>
            </div>
          </div>
          <div className="lab-right" style={{ backgroundImage: 'url(/dental_laboratory.png)' }}>
          </div>
        </div>
      </section>

      {/* 3. TECHNOLOGY SUITE SECTION */}
      <section id="tech-sec" className="tech-suite-sec">
        <div className="tech-grid">
          <div className="tech-left">
            <div className="editorial-label">Painless Excellence</div>
            <h2 className="editorial-heading">High-Tech <span className="italic-gold">Digital Diagnostics</span></h2>
            <p className="editorial-desc">We harness the power of AI-driven diagnostics and robotic milling to deliver precision that was previously impossible. From 3D facial scanning to digital bite analysis, every tool in our suite is chosen to maximize your comfort and the longevity of your results.</p>
            <div style={{ marginTop: '30px' }}>
              <span className="card-link-arrow" style={{ cursor: 'pointer' }} onClick={() => document.querySelector('.interactive-services-sec')?.scrollIntoView({ behavior: 'smooth' })}>Our Technology &rarr;</span>
            </div>
          </div>
          <div className="tech-right" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80)' }}>
          </div>
        </div>
      </section>

      {/* Luxury Interior Gallery */}
      <InteriorGallery />

      {/* 4. Interactive Services List Reveal Section */}
      <section className="interactive-services-sec" style={{ padding: '80px 0 20px 0' }}>
        <div className="container">
          <div className="services-panel-header" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '80px', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <span className="hero-location-tag" style={{ color: 'var(--color-accent-gold)' }}>Expertise</span>
              <h3 style={{ fontSize: 'clamp(42px, 5vw, 64px)', lineHeight: '0.9' }}>Esthetic Specialties</h3>
              <p style={{ maxWidth: '400px', fontSize: '15px' }}>Our comprehensive treatments range from minor, subtle aesthetic corrections to high-precision implant restorations and complex full-jaw rehabilitations.</p>
            </div>
            <div style={{ height: '300px', width: '100%', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }}>
              <img src="/luxury_clinic_room.png" alt="Clinical Precision" />
            </div>
          </div>

          <div className="interactive-services-list" style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '0' }}>
            {[
              { num: "01", title: "Smile Designs & Veneers", desc: "Crafting beautiful ultra-thin ceramic shells designed to mimic the translucency, texture, and contour of organic natural enamel." },
              { num: "02", title: "Esthetic Restorative Crowns", desc: "Repairing and strengthening compromised teeth with bio-compatible ceramic materials that blend perfectly into your natural dentition." },
              { num: "03", title: "Sub-Periosteal Implantology", desc: "Full-arch state-of-the-art permanent teeth replacements customized digitally for your bone structures using guided computer navigation." },
              { num: "04", title: "Clinical Preventive Therapy", desc: "Preserving bone density, root stability, and periodontal gum lines through highly customized biological wellness strategies." }
            ].map((service, idx) => (
              <div key={idx} className="interactive-service-item" onClick={() => openForm(service.title)} style={{ padding: '30px 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                <span className="service-item-num">{service.num}</span>
                <h4 className="service-item-title" style={{ fontSize: '28px' }}>{service.title}</h4>
                <p className="service-item-desc" style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>{service.desc}</p>
                <div className="service-item-reveal-container" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span className="service-item-learn-more" style={{ fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--color-accent-gold-dark)', opacity: 0.8, transition: 'all 0.3s' }}>Learn More</span>
                  <div className="service-item-circle-arrow">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Redesigned Editorial Bios Grid (Expert Doctors) */}
      <section className="doctors-sec">
        <div className="container">
          <div className="doctors-header">
            <h3>Elite Practitioners</h3>
            <h2>Our Clinical Directors</h2>
          </div>

          <div className="doctors-layout-grid">
            <div className="doctor-fashion-card">
              <div className="doctor-image-wrapper">
                <div className="doctor-tag-overlay">Aventura Clinical Director</div>
                <img src="/dr_alvarez.png" alt="Dr. Adrian Alvarez, DMD" />
              </div>
              <div className="doctor-meta-block">
                <h4 className="doctor-title-serif">Dr. Adrian Alvarez, DMD</h4>
                <p className="doctor-role-sans">Founder & Lead Esthetic Clinician</p>
                <p className="doctor-bio-short">
                  A pioneer in guided 3D smile reconstructions, Dr. Alvarez has spent over two decades merging advanced digital technology with microscopic cosmetic dentistry, training clinicians globally in dental aesthetics.
                </p>
              </div>
            </div>

            <div className="doctor-fashion-card">
              <div className="doctor-image-wrapper">
                <div className="doctor-tag-overlay">Prosthodontist Specialist</div>
                <img src="/dr_rostova.png" alt="Dr. Elena Rostova, DDS" />
              </div>
              <div className="doctor-meta-block">
                <h4 className="doctor-title-serif">Dr. Elena Rostova, DDS</h4>
                <p className="doctor-role-sans">Co-Director & Master Ceramists Mentor</p>
                <p className="doctor-bio-short">
                  Recognized internationally for complex rehabilitation structures, Dr. Rostova leads our custom in-house ceramic shade-matching laboratory, perfecting dental contours to seamlessly match surrounding natural tissues.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Dental Support Section */}
      <section className="emergency-support-sec">
        <div className="container">
          <div className="emergency-layout">
            <div>
              <span className="hero-location-tag" style={{ color: 'var(--color-accent-gold)', borderColor: 'rgba(212,175,55,0.3)' }}>24/7 Urgent Care</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px, 4vw, 48px)', color: '#ffffff', margin: '15px 0 20px 0', fontWeight: '400' }}>
                Accidental Fracture or Acute Pain?<br />
                <span style={{ color: 'var(--color-accent-gold)', fontStyle: 'italic' }}>We are here for you.</span>
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', lineHeight: '1.6', maxWidth: '560px', margin: 0 }}>
                Dental emergencies don't wait, and neither should you. Our clinical directors are on call round-the-clock to manage acute trauma, broken veneers, or sudden infections with premium biological care.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }}>
              <button onClick={() => openForm('Urgent Dental Emergency')} className="cta-pill-btn" style={{ backgroundColor: 'var(--color-accent-gold)', color: '#1a1b20', border: 'none' }}>
                <span>Request Emergency Care</span>
              </button>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', animation: 'pulse 2s infinite' }}></div>
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', fontWeight: '600', letterSpacing: '0.5px' }}>On-Call Clinicians Available Now</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Transformations Gallery */}
      <section className="before-after-sec">
        <div className="container">
          <div className="section-header-centered">
            <span className="hero-location-tag" style={{ color: 'var(--color-accent-gold)' }}>Results</span>
            <h2>Clinical Transformations</h2>
            <p>Absolute precision yields breathtaking, natural results. Drag the slider to compare.</p>
          </div>
          <div className="before-after-sliders-grid">
            <div className="ba-card">
              <div className="ba-image-wrapper" style={{ height: '400px', overflow: 'hidden', borderRadius: '8px', position: 'relative' }}>
                <BeforeAfterSlider 
                  beforeImage="/smile_transformation.png" 
                  afterImage="/smile_transformation.png" 
                  height="100%"
                />
              </div>
              <div className="ba-meta" style={{ marginTop: '20px' }}>
                <h4>Full Mouth Rehabilitation</h4>
                <p>10 Custom Ceramic Veneers</p>
              </div>
            </div>
            <div className="ba-card">
              <div className="ba-image-wrapper" style={{ height: '400px', overflow: 'hidden', borderRadius: '8px', position: 'relative' }}>
                <BeforeAfterSlider 
                  beforeImage="/aesthetic_veneers.png" 
                  afterImage="/aesthetic_veneers.png" 
                  height="100%"
                />
              </div>
              <div className="ba-meta" style={{ marginTop: '20px' }}>
                <h4>Aesthetic Crown Lengthening</h4>
                <p>Periodontal Surgery + E-Max Crowns</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Statistics / By The Numbers (Why Choose Us - Bubble Smile Physics Basket) */}
      <section className="statistics-sec" id="why-choose-us-sec">
        <div className="container">
          <div className="section-header-centered" style={{ marginBottom: '10px' }}>
            <span className="hero-location-tag" style={{ color: 'var(--color-accent-gold)' }}>Why Smile Clinic</span>
            <h2>Why Choose Us</h2>
            <p>Guided by experience, powered by micro-precision technology, committed to world-class dental artistry.</p>
          </div>
        </div>

        <div className="stats-orb-viewport">
          
          {/* SVG Rotating Physics Canvas Container */}
          <div className="stats-physics-container">
            <svg className="stats-svg-canvas" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Concentric rotating background lines */}
              <circle className="orbital-ring ring-1" cx="400" cy="300" r="280" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" strokeDasharray="4 4" />
              <circle className="orbital-ring ring-2" cx="400" cy="300" r="200" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" strokeDasharray="8 4" />
              
              {/* The dynamic U-shaped wireframe basket path where bubbles land */}
              <path className="stats-basket-path" d="M 80,220 A 320,250 0 0,0 720,220" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="2.5" strokeDasharray="6 6" />
            </svg>
          </div>

          <div className="stats-bubbles-wrapper">
            
            {/* Bubble 1: 3 Locations */}
            <div className="stat-bubble bubble-slate-blue">
              <div className="bubble-content">
                <span className="bubble-number" data-target="3">0</span>
                <span className="bubble-label">Clinics<br/>In Florida</span>
              </div>
            </div>

            {/* Bubble 2: 35 Years */}
            <div className="stat-bubble bubble-dark-slate">
              <div className="bubble-content">
                <span className="bubble-number" data-target="35">0</span>
                <span className="bubble-label">Years of<br/>Excellence</span>
              </div>
            </div>

            {/* Bubble 3: 20k+ Satisfied Patients (Largest, center) */}
            <div className="stat-bubble bubble-light-beige">
              <div className="bubble-content">
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center' }}>
                  <span className="bubble-number" data-target="20">0</span>
                  <span className="bubble-number" style={{ fontStyle: 'normal' }}>K+</span>
                </div>
                <span className="bubble-label">Satisfied<br/>Patients</span>
              </div>
            </div>

            {/* Bubble 4: 15k Veneers */}
            <div className="stat-bubble bubble-pure-white">
              <div className="bubble-content">
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center' }}>
                  <span className="bubble-number" data-target="15">0</span>
                  <span className="bubble-number" style={{ fontStyle: 'normal' }}>K</span>
                </div>
                <span className="bubble-label">Veneers<br/>Placed</span>
              </div>
            </div>

            {/* Bubble 5: 27k Crowns */}
            <div className="stat-bubble bubble-light-beige-medium">
              <div className="bubble-content">
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center' }}>
                  <span className="bubble-number" data-target="27">0</span>
                  <span className="bubble-number" style={{ fontStyle: 'normal' }}>K</span>
                </div>
                <span className="bubble-label">Crowns<br/>Completed</span>
              </div>
            </div>

            {/* Bubble 6: 2k Hours Cont. Ed. */}
            <div className="stat-bubble bubble-medium-slate">
              <div className="bubble-content">
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center' }}>
                  <span className="bubble-number" data-target="2">0</span>
                  <span className="bubble-number" style={{ fontStyle: 'normal' }}>K+</span>
                </div>
                <span className="bubble-label">Hours of<br/>Cont. Ed.</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 11. Testimonials Grid */}
      <section className="testimonials-grid-sec">
        <div className="container">
          <div className="section-header-centered">
            <span className="hero-location-tag" style={{ color: 'var(--color-accent-gold)' }}>Experiences</span>
            <h2>Patient Stories</h2>
          </div>
          <div className="test-masonry" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
            {[
              { name: "Sarah M.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80", text: "The level of detail and artistry here is unmatched. They didn't just fix my teeth; they engineered a smile that completely transformed my confidence." },
              { name: "James L.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80", text: "A truly luxurious, painless experience. From the private consulting room to the master ceramist adjusting shades while I waited, absolute perfection." },
              { name: "Victoria C.", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80", text: "I flew in from New York specifically for Dr. Alvarez. The 3D digital planning meant I saw my exact final result before we even started." }
            ].map((test, i) => (
              <div key={i} className="test-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--color-accent-gold)' }}>
                    <img src={test.avatar} alt={test.name} />
                  </div>
                  <div>
                    <div className="testimonial-author" style={{ marginBottom: '2px' }}>{test.name}</div>
                    <div className="testimonial-stars" style={{ margin: 0, fontSize: '10px' }}>★★★★★</div>
                  </div>
                </div>
                <p>"{test.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Awards & Accreditations */}
      <section className="awards-sec">
        <div className="container">
          <p className="awards-title">Recognized & Accredited By Elite Institutions</p>
          <div className="awards-grid-container">
            {[
              {
                title: "AACD Member",
                subtitle: "American Academy of Cosmetic Dentistry",
                svg: (
                  <svg width="40" height="40" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="30" stroke="var(--color-accent-gold)" strokeWidth="1.5" strokeDasharray="3 3"/>
                    <circle cx="32" cy="32" r="26" stroke="var(--color-accent-gold)" strokeWidth="0.5"/>
                    <path d="M32 14v36M14 32h36" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="1"/>
                    <path d="M32 18l3.5 7h7.5l-5.5 5 1.5 7.5-7-4.5-7 4.5 1.5-7.5-5.5-5h7.5l3.5-7z" fill="var(--color-accent-gold)" opacity="0.9"/>
                  </svg>
                )
              },
              {
                title: "Invisalign Platinum",
                subtitle: "Preferred Elite Provider 2026",
                svg: (
                  <svg width="40" height="40" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="30" stroke="var(--color-accent-gold)" strokeWidth="1.5"/>
                    <path d="M20 28c3 7.5 17 7.5 20 0" stroke="var(--color-accent-gold)" strokeWidth="2.5" strokeLinecap="round"/>
                    <circle cx="18" cy="23" r="1.5" fill="var(--color-accent-gold)"/>
                    <circle cx="42" cy="23" r="1.5" fill="var(--color-accent-gold)"/>
                    <path d="M14 32h36" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="1"/>
                  </svg>
                )
              },
              {
                title: "Top Cosmetic Dentist",
                subtitle: "Peer-Reviewed Medical Excellence '26",
                svg: (
                  <svg width="40" height="40" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="30" stroke="var(--color-accent-gold)" strokeWidth="1.5" strokeDasharray="6 3"/>
                    <path d="M20 40V26l6 5 6-7 6 7 6-5v14H20z" fill="var(--color-accent-gold)" opacity="0.9"/>
                    <line x1="16" y1="44" x2="48" y2="44" stroke="var(--color-accent-gold)" strokeWidth="1.5"/>
                  </svg>
                )
              },
              {
                title: "ICOI Diplomate",
                subtitle: "International Congress of Implantologists",
                svg: (
                  <svg width="40" height="40" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="30" stroke="var(--color-accent-gold)" strokeWidth="1.5"/>
                    <circle cx="32" cy="32" r="22" stroke="var(--color-accent-gold)" strokeWidth="0.75" strokeDasharray="2 2"/>
                    <rect x="25" y="23" width="14" height="18" rx="2" stroke="var(--color-accent-gold)" strokeWidth="1.5"/>
                    <line x1="32" y1="17" x2="32" y2="23" stroke="var(--color-accent-gold)" strokeWidth="1.5"/>
                  </svg>
                )
              },
              {
                title: "Spear Education",
                subtitle: "Advanced Dental Training Graduate",
                svg: (
                  <svg width="40" height="40" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="30" stroke="var(--color-accent-gold)" strokeWidth="1.5"/>
                    <path d="M32 17L18 24.5v13l14 7.5 14-7.5v-13L32 17z" stroke="var(--color-accent-gold)" strokeWidth="1.25"/>
                    <path d="M32 23l8 4v8l-8 4-8-4v-8l8-4z" fill="var(--color-accent-gold)" opacity="0.75"/>
                  </svg>
                )
              }
            ].map((award, i) => (
              <div key={i} className="award-card-premium">
                <div className="award-card-icon-wrapper">
                  {award.svg}
                </div>
                <h4 className="award-card-title">{award.title}</h4>
                <p className="award-card-subtitle">{award.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance & Financing Partners Showcase */}
      <section className="partners-sec">
        <div className="container">
          <p className="awards-title" style={{ marginBottom: '40px', color: 'var(--color-text-muted)' }}>Financing & Insurance Partners</p>
          <div className="partners-logo-grid">
            <div className="partner-logo-item">CareCredit</div>
            <div className="partner-logo-item">Cigna</div>
            <div className="partner-logo-item">Delta Dental</div>
            <div className="partner-logo-item">Aetna</div>
            <div className="partner-logo-item">MetLife</div>
          </div>
        </div>
      </section>

      {/* 13. FAQ Section */}
      <section className="faq-sec">
        <div className="container">
          <div className="faq-layout">
            <div className="faq-left">
              <span className="hero-location-tag" style={{ color: 'var(--color-accent-gold)' }}>Curated Knowledge</span>
              <h2>Common Inquiries</h2>
              <p>Details regarding our private clinic protocols, advanced therapies, and VIP concierge services.</p>
            </div>
            <div className="faq-right">
              {[
                { q: "How long does a bespoke smile design process take?", a: "With our in-house master laboratory, a complete aesthetic reconstruction can often be completed in as little as two to three visits, drastically reducing standard wait times while increasing precision." },
                { q: "Do you offer sedation for complex or lengthy procedures?", a: "Absolutely. We offer complete IV sedation and twilight sleep dentistry administered by board-certified anesthesiologists to ensure you wake up seamlessly with your new smile." },
                { q: "Can I see my final results before the procedure begins?", a: "Yes. Using advanced facial mapping and digital smile design software, we create a 3D physical and digital mock-up that you can 'try on' before any clinical work commences." },
                { q: "Do you accommodate out-of-town or international patients?", a: "Yes, our VIP concierge team assists with private transport, luxury accommodations, and expedited clinical schedules tailored for traveling patients." }
              ].map((faq, i) => (
                <div key={i} className={`faq-item ${activeFaq === i ? 'open' : ''}`} onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
                  <div className="faq-question">
                    <h4>{faq.q}</h4>
                    <span className="faq-icon">{activeFaq === i ? '−' : '+'}</span>
                  </div>
                  <div className="faq-answer" style={{ maxHeight: activeFaq === i ? '200px' : '0', overflow: 'hidden', transition: 'max-height 0.4s ease' }}>
                    <p style={{ paddingTop: '15px' }}>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 14 & 15. Merged Book a Call & Luxury Footer Masterpiece */}
      <footer id="contact-sec" className="lux-footer-sec">

        <div className="lux-footer-container">
          <div className="lux-booking-layout">
            
            {/* Left Column: Heading and Socials */}
            <div className="lux-booking-left">
              <div className="lux-footer-socials">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="lux-social-circle" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="lux-social-circle" aria-label="LinkedIn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
              </div>
              
              <h2 className="lux-booking-heading">
                Ready to Transform Your Smile? <span className="italic-call">Book a call.</span>
              </h2>
            </div>

            {/* Right Column: Booking Form */}
            <div className="lux-booking-right">
              {bookingStatus === "success" ? (
                <div style={{ padding: '40px 30px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', textAlign: 'center', background: 'rgba(255,255,255,0.02)' }}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '20px' }}>
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: '#fff', marginBottom: '10px' }}>Appointment Requested</h4>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.6', margin: 0 }}>
                    Thank you! Our concierge team will reach out to you shortly to finalize your custom consultation details.
                  </p>
                </div>
              ) : (
                <form className="lux-booking-form" onSubmit={handleBookingSubmit}>
                  
                  {/* Location Selector */}
                  <div className="lux-form-location-selector">
                    <span className="lux-location-label">Choose your location:</span>
                    <div className="lux-location-radios">
                      {["Aventura", "Bay Harbor", "Coral Gables"].map((loc) => (
                        <label key={loc} className="lux-radio-option">
                          <input 
                            type="radio" 
                            name="location" 
                            value={loc}
                            checked={bookingForm.location === loc}
                            onChange={(e) => setBookingForm({ ...bookingForm, location: e.target.value })}
                          />
                          <span>{loc}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Name and Phone Number inputs */}
                  <div className="lux-form-row-inputs">
                    <input 
                      type="text" 
                      placeholder="Name" 
                      className="lux-input-styled"
                      required
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                    />
                    <input 
                      type="tel" 
                      placeholder="Phone number" 
                      className="lux-input-styled"
                      required
                      value={bookingForm.phone}
                      onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                    />
                  </div>

                  {/* Message Input */}
                  <textarea 
                    placeholder="Message" 
                    className="lux-textarea-styled"
                    value={bookingForm.message}
                    onChange={(e) => setBookingForm({ ...bookingForm, message: e.target.value })}
                  />

                  {/* Submit Button */}
                  <div className="lux-form-submit-container">
                    <button type="submit" className="lux-submit-circle-btn" aria-label="Submit Appointment Request">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </button>
                  </div>

                </form>
              )}
            </div>

          </div>

          <div className="lux-footer-divider"></div>

          {/* Footer Bottom Directory links */}
          <div className="lux-footer-links-grid">
            
            {/* Services */}
            <div className="lux-footer-col">
              <h4>Services</h4>
              <ul>
                <li>Esthetic Dentistry</li>
                <li>Restorative Dentistry</li>
                <li>Preventive Care</li>
              </ul>
            </div>

            {/* Our Clinic */}
            <div className="lux-footer-col">
              <h4>Our Clinic</h4>
              <ul>
                <li onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</li>
                <li onClick={() => {
                  const el = document.getElementById("directors-sec")
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}>About us</li>
                <li onClick={() => {
                  const el = document.getElementById("tech-sec")
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}>Technology</li>
              </ul>
            </div>

            {/* Locations Directory */}
            <div className="lux-footer-col">
              <h4>Locations</h4>
              <div className="lux-locations-row">
                <div className="lux-loc-block">
                  <h5>Aventura</h5>
                  <p>18851 NE 29th Avenue Suite 301,<br />Aventura, FL 33180</p>
                </div>
                <div className="lux-loc-block">
                  <h5>Bay Harbor</h5>
                  <p>1031 Kane Concourse,<br />Bay Harbor Islands, FL 33154</p>
                </div>
                <div className="lux-loc-block">
                  <h5>Coral Gables</h5>
                  <p>6705 S Red Rd Suite 614,<br />Coral Gables, FL 33143</p>
                </div>
              </div>
            </div>

          </div>

          {/* Real Copyright Row */}
          <div className="lux-footer-copyright-row">
            <span>© {new Date().getFullYear()} Smile Clinic. All Rights Reserved. Co-designed with Aventura Dental Arts inspiration.</span>
            <span style={{ cursor: 'pointer' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to Top ↑</span>
          </div>

        </div>
      </footer>

    </div>
  )
}

// --- 5. MAIN ENTRY Hub ---
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [prefilledService, setPrefilledService] = useState('')

  const openForm = (serviceTitle = '') => {
    setPrefilledService(serviceTitle)
    setFormOpen(true)
  }
  
  useLayoutEffect(() => {
    const lenis = new Lenis({ 
      duration: 1.5, 
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true 
    })
    
    lenis.on('scroll', ScrollTrigger.update)

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
    
    return () => {
      lenis.destroy()
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <Router>
      <SchemaMarkup />
      <WhatsAppButton />
      <MenuOverlay isOpen={menuOpen} closeMenu={() => setMenuOpen(false)} />
      <AppointmentForm 
        isOpen={formOpen} 
        onClose={() => {
          setFormOpen(false);
          setPrefilledService('');
        }} 
        prefilledService={prefilledService} 
      />
      <Routes>
        <Route path="/" element={<Home openMenu={() => setMenuOpen(true)} openForm={openForm} />} />
        <Route path="/patient-form" element={<PatientFormPage />} />
      </Routes>
      <CoreLogicBranding />
    </Router>
  )
}
