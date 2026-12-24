'use client'

import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Shield, Eye, Database, Mail, Cookie, Lock, Smartphone, Server, AlertTriangle, Users } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const sections = [
    {
      icon: Eye,
      title: "INFORMATION_COLLECTION.DAT",
      content: [
        "This privacy policy covers this portfolio website and Mark Duenas mobile applications that use accounts, cloud storage, analytics, or advertising.",
        "Mortimer MD is different and has its own policy. Mortimer MD collects no personal data and does not use Firebase, advertising, or analytics. Read it at /projects/mortlymd/privacy-policy.",
        "Portfolio website collects: contact form submissions (name, email, subject, message) and analytics data (page views, session duration, general geographic location).",
        "Mobile applications may collect: account credentials or linked account details (such as email address and display name when you sign in or link an account), user-generated content (visit schedules, messages, recipes, photos, session notes, etc.), device identifiers, crash reports, performance telemetry, and usage analytics.",
        "Telemetry such as crash reporting and analytics may run automatically in some apps without an in-app opt-out screen. See each app's dedicated policy (for example, /projects/recipeez/privacy-policy) for exact details.",
        "Camera and photo library access (where requested) depends on the app: for example, QR code scanning in some apps, or capturing and uploading recipe photos and scanning recipes (OCR) in Recipeez."
      ]
    },
    {
      icon: Server,
      title: "THIRD_PARTY_SERVICES.CFG",
      content: [
        "Many of our mobile applications use Firebase (Google LLC) for authentication, cloud data storage, analytics, and crash reporting. Firebase may collect device identifiers, IP addresses, and usage data. See Google's privacy policy at https://policies.google.com/privacy, Firebase privacy documentation at https://firebase.google.com/support/privacy, and Google Cloud compliance documentation at https://cloud.google.com/security/compliance.",
        "Firebase Authentication supports email/password accounts in some apps and anonymous authentication with optional Google or Apple account linking (Apple sign-in unavailable on Android) in Recipeez. Linking a Google or Apple account provides account details such as your email address and display name.",
        "Firebase Firestore stores app-specific data (e.g., visit schedules, messages, recipes, collections, meal plans, and grocery lists) in Google's cloud infrastructure. Firebase Cloud Storage stores uploaded files such as recipe photos.",
        "Firebase Analytics collects app usage events and device/OS metadata to help improve app experience. In Recipeez, Android advertising ID permissions (AD_ID, ACCESS_ADSERVICES_AD_ID, and ACCESS_ADSERVICES_ATTRIBUTION) are explicitly removed, and Recipeez does not serve ads.",
        "Firebase Crashlytics automatically collects crash logs, stack traces, device model, OS version, and app state at the time of a crash to help diagnose and fix bugs. For Recipeez specifically, released store builds 1.0.121 (Android) / 1.10 (14) (iOS) and earlier send Firebase Auth UID and certain user-content strings (such as recipe, report, or collection titles and ingredients) and raw exception messages to Crashlytics; versions released after those stop sending UID and user-content titles/ingredients, redact exception messages, and drop collection names, error messages, and stack traces from Analytics events.",
        "Recipeez also uses Firebase Performance Monitoring (startup, rendering, and network telemetry), Firebase App Check (device/app attestation such as Play Integrity on Android to protect backend services), and Firebase Remote Config (configuration and feature flags).",
        "Apps that display advertisements use Google AdMob, which may collect your device advertising ID (IDFA on iOS, GAID on Android) to serve personalized ads. You can opt out via your device's advertising settings. Recipeez does not display ads and explicitly removes Android AD_ID permissions.",
        "In-app purchases (including in Recipeez) are processed by Apple (App Store) or Google (Google Play). We receive purchase/subscription status metadata from the stores and do not receive or store your payment card details."
      ]
    },
    {
      icon: Database,
      title: "DATA_USAGE.CFG",
      content: [
        "Contact form information is used solely to respond to your inquiries and project discussions.",
        "App account and content data is used to provide, synchronize, and improve app functionality, including optional account transfer or recovery.",
        "Analytics, crash, and performance data are used to understand usage patterns, diagnose issues, protect backend services, and improve app stability and performance.",
        "Your information will never be sold, rented, or shared with third parties for marketing purposes.",
        "Recipeez-specific visibility note: recipes can be shared publicly via the Share dialog and listed in discovery. On current Recipeez builds, manually created recipes can default to PUBLIC visibility even if the public toggle is off (while OCR imports set PRIVATE), and current Firestore rules allow signed-in users (including anonymous accounts) to read PUBLIC and LINK_ONLY recipes. When another user copies a public recipe, their copy retains originalRecipeId and originalAuthor (the creator's user ID) for attribution. A copy made from a shared link can keep the original's visibility, including PUBLIC. Anyone with a Recipeez photo link can view it, and current Storage rules allow signed-in users to read recipe photos under recipe_images/. Deleting a shared recipe does not automatically remove its copy from public/shared listings (public_recipes) or delete underlying Storage photo bytes immediately — set a shared recipe back to PRIVATE before deleting, or email markduenas@gmail.com to request removal of a lingering public copy or photo file. Cloud AI / BYOK features are not enabled yet in released Recipeez builds. Optional failure reports in Recipeez (when available in a future app update) will be opt-in per report with an unticked-by-default EXIF-stripped photo option, ~30-day Cloud Storage lifecycle deletion, and ~7-day local cache."
      ]
    },
    {
      icon: Smartphone,
      title: "MOBILE_APP_PERMISSIONS.SYS",
      content: [
        "Camera & Photo Library: Used for QR code scanning (e.g., visitor check-in) or photo capture and OCR scanning (e.g., Recipeez recipe photos). When you attach a photo to a cloud-synced feature like Recipeez, it is uploaded to Firebase Cloud Storage.",
        "Face ID / Touch ID: Biometric authentication is handled entirely by the device operating system. We never access, store, or transmit biometric data.",
        "Notifications: Used to deliver visit reminders, approval updates, and other app-relevant alerts. You can disable notifications at any time in device settings.",
        "All permission requests include a clear explanation of purpose at the time of request."
      ]
    },
    {
      icon: Cookie,
      title: "COOKIES_TRACKING.SYS",
      content: [
        "This website may use cookies and similar technologies for analytics and functionality.",
        "Essential cookies ensure proper website operation and user experience.",
        "Analytics cookies (if used) help understand website performance and visitor behavior.",
        "Mobile apps do not use browser cookies. Device identifiers used by Firebase (and AdMob in ad-supported apps) are governed by those services' respective privacy policies.",
        "You can control cookie preferences through your browser settings, and advertising ID tracking through your device's privacy settings."
      ]
    },
    {
      icon: Lock,
      title: "DATA_SECURITY.EXE",
      content: [
        "All data transmissions use secure HTTPS/TLS encryption.",
        "Google Cloud / Firebase infrastructure encrypts cloud-stored app data at rest and provides security controls described at https://firebase.google.com/support/privacy.",
        "Sensitive local data (such as authentication tokens) is stored using platform-secure storage where supported (iOS Keychain, Android EncryptedSharedPreferences / Keystore).",
        "We implement appropriate technical measures to protect your data, though no electronic storage or transmission method is completely secure.",
        "Data retention is limited to the period necessary to provide the service or as required by law. You may request deletion of your account and associated data at any time by emailing markduenas@gmail.com."
      ]
    },
    {
      icon: Users,
      title: "CHILDREN_PRIVACY.DAT",
      content: [
        "None of our applications are directed at children under the age of 13.",
        "We do not knowingly collect personal information from children under 13.",
        "If you believe a child under 13 has provided personal information through one of our apps, please contact us at markduenas@gmail.com and we will delete that information promptly."
      ]
    },
    {
      icon: AlertTriangle,
      title: "CCPA_RIGHTS.LOG",
      content: [
        "California residents have additional rights under the California Consumer Privacy Act (CCPA).",
        "You have the right to know what personal information is collected, used, shared, or sold.",
        "You have the right to delete personal information we have collected about you.",
        "You have the right to opt out of the sale of personal information. We do not sell personal information.",
        "You have the right to non-discrimination for exercising your CCPA rights.",
        "To exercise these rights, contact us at markduenas@gmail.com."
      ]
    },
    {
      icon: Mail,
      title: "CONTACT_RIGHTS.LOG",
      content: [
        "You have the right to access, update, or delete your personal information.",
        "You can request information about what data has been collected about you.",
        "To request account or data deletion for a specific app (including Recipeez, where self-service in-app account deletion is not yet available), contact us at markduenas@gmail.com with the app name and any registered/linked email address or user ID.",
        "You may opt out of any communications by contacting us directly.",
        "For privacy-related questions or requests, use the contact form below or email markduenas@gmail.com."
      ]
    },
    {
      icon: Shield,
      title: "POLICY_UPDATES.BIN",
      content: [
        "This privacy policy applies to markduenas.com and mobile applications published under the Mark Duenas developer account, except where an app provides its own standalone policy (such as Mortimer MD).",
        "This policy may be updated to reflect changes in practices, app features, or legal requirements.",
        "Material changes will be communicated through website notifications or in-app notices, and the last updated date below will be revised.",
        "Continued use of the website or apps after updates constitutes acceptance of the revised policy.",
        "Last updated: December 24, 2026"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gray-900 scanlines">
      {/* Retro Background */}
      <div className="absolute inset-0 retro-grid opacity-10"></div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 retro-card border-b-2 border-gray-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-end items-center h-20">
              <Link
                href="/"
                className="retro-card px-6 py-3 bg-black hover:bg-gray-700 transition-colors font-mono text-sm tracking-wider text-gray-300 hover:text-blue-400"
              >
                &lt;&lt; BACK_TO_PORTFOLIO.EXE
              </Link>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="pt-32 pb-20" ref={ref}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-wider">
                <span className="tech-text">PRIVACY</span> <span className="tech-accent">POLICY</span>
              </h1>
              <div className="retro-card p-6">
                <p className="text-xl text-white font-mono leading-relaxed">
                  &gt;&gt;&gt; LOADING PRIVACY_PROTOCOL.EXE<br />
                  &gt;&gt;&gt; DATA PROTECTION PRACTICES FOR PORTFOLIO WEBSITE AND MOBILE APPLICATIONS
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mb-8 rounded-xl border border-blue-500/40 bg-slate-800 p-6 text-left"
            >
              <p className="text-gray-200 font-mono leading-relaxed mb-4">
                Mortimer MD users: that app collects no personal data. It does not use Firebase, ads, or analytics, so the sections below do not describe it.
              </p>
              <Link
                href="/projects/mortlymd/privacy-policy"
                className="inline-flex text-blue-400 hover:text-blue-300 font-mono tracking-wider"
              >
                MORTIMER MD PRIVACY POLICY
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-12 rounded-xl border border-orange-500/40 bg-slate-800 p-6 text-left"
            >
              <p className="text-gray-200 font-mono leading-relaxed mb-4">
                Recipeez users: Recipeez removes Android AD_ID permissions and does not serve ads, uses Firebase services (Authentication, Firestore, Storage, Analytics, Crashlytics, Performance Monitoring, App Check, and Remote Config), and supports optional Google/Apple account linking.
              </p>
              <Link
                href="/projects/recipeez/privacy-policy"
                className="inline-flex text-orange-400 hover:text-orange-300 font-mono tracking-wider"
              >
                RECIPEEZ PRIVACY POLICY
              </Link>
            </motion.div>

            {/* Privacy Sections */}
            <div className="space-y-12">
              {sections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="retro-card p-8"
                >
                  <div className="flex items-center mb-6">
                    <div className="retro-card p-3 bg-black mr-4">
                      <section.icon className="w-6 h-6 tech-text" />
                    </div>
                    <h2 className="text-2xl font-black text-white font-mono tracking-wider">
                      {section.title}
                    </h2>
                  </div>
                  <div className="space-y-4">
                    {section.content.map((paragraph, pIndex) => (
                      <p key={pIndex} className="text-gray-300 font-mono leading-relaxed">
                        &gt;&gt;&gt; {paragraph}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contact for Privacy */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="mt-16 retro-card p-8 text-center"
            >
              <h3 className="text-2xl font-black text-white mb-4 font-mono tracking-wider">
                PRIVACY_CONTACT.EXE
              </h3>
              <p className="text-gray-300 font-mono mb-6">
                &gt;&gt;&gt; FOR PRIVACY-RELATED QUESTIONS, DATA REQUESTS, OR CONCERNS
              </p>
              <Link
                href="/#contact"
                className="retro-btn"
              >
                CONTACT FORM
              </Link>
            </motion.div>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="mt-16 text-center"
            >
              <div className="terminal p-6">
                <div className="green-text font-mono text-sm">
                  &gt; PRIVACY_STATUS.EXE<br />
                  &gt; POLICY LOADED: <span className="tech-text">SUCCESS</span><br />
                  &gt; TRANSPORT_ENCRYPTION: <span className="tech-accent">TLS</span><br />
                  &gt; LAST_MODIFIED: <span className="amber-text">DECEMBER 2026</span><br />
                  &gt; CONTACT: <span className="green-text">markduenas@gmail.com</span>
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}
