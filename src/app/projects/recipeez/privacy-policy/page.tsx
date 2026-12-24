'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, Shield, Download, Mail, CheckCircle, Clock } from 'lucide-react'
import Link from 'next/link'

interface PolicySection {
  title: string
  content: string[]
  isHighlighted?: boolean
}

const policySections: PolicySection[] = [
  {
    title: "Data Ownership",
    content: [
      "All recipes, photos, notes, and content you create or import into Recipeez remain your intellectual property. We do not claim ownership of your recipes or photos. You may use your content commercially without restriction from us."
    ],
    isHighlighted: true
  },
  {
    title: "Account Authentication & Optional Linking",
    content: [
      "Recipeez starts you on a Firebase anonymous account, so no name, email address, or phone number is required to start using the app.",
      "From the account transfer screen (accessible from the Home banner), you may optionally link a Google account, or an Apple account on iOS (Apple sign-in is unavailable on Android). Linking sends Firebase Authentication account details from that provider, such as your email address and display name (or an Apple Hide My Email address if you choose)."
    ]
  },
  {
    title: "Information We Collect & Firebase Services",
    content: [
      "Data you provide: recipes (titles, ingredients, instructions, notes, collections, meal plans, grocery lists, favorites, and metadata), photos captured with the camera or selected from your photo library (including OCR scanning), and support emails you send us.",
      "Firebase services: Recipeez uses Firebase Authentication, Cloud Firestore, Cloud Storage, Analytics, Crashlytics, Performance Monitoring, App Check (device/app attestation such as Play Integrity on Android), and Remote Config. In current builds, Firebase Analytics and Crashlytics operate automatically without an in-app opt-out screen.",
      "No advertising IDs on Android: Recipeez does not serve ads and explicitly removes Android AD_ID, ACCESS_ADSERVICES_AD_ID, and ACCESS_ADSERVICES_ATTRIBUTION permissions.",
      "In-app purchases: Subscriptions and purchases are processed by Google Play (Android) or the Apple App Store (iOS). We receive purchase/subscription status metadata, not your payment card details.",
      "Google documentation: See https://policies.google.com/privacy, https://firebase.google.com/support/privacy, and https://cloud.google.com/security/compliance for Google Cloud and Firebase privacy and security documentation."
    ]
  },
  {
    title: "Crashlytics & Analytics Telemetry",
    content: [
      "Released store builds 1.0.121 (Android) / 1.10 (14) (iOS) and earlier send your Firebase Auth user ID (UID), raw exception messages, and certain user-content strings (such as recipe, report, or collection titles and ingredients) to Firebase Crashlytics.",
      "Versions released after 1.0.121 / 1.10 (14) stop sending your Auth UID and user-content titles/ingredients to Crashlytics, redact exception messages (recording exception type names instead), and drop collection names, error messages, and stack traces from Analytics events."
    ]
  },
  {
    title: "Recipe & Photo Visibility and Sharing",
    content: [
      "Recipes can be shared publicly via the recipe detail Share dialog and listed in discovery. When another user copies a public recipe, their copy retains originalRecipeId and originalAuthor (the creator's user ID) for attribution. A copy made from a shared link can keep the original's visibility, including PUBLIC.",
      "On current app builds, manually created recipes can default to PUBLIC visibility even if the public toggle is turned off, while OCR-imported recipes are saved as PRIVATE. Current Firestore security rules allow any signed-in user (including anonymous accounts) to read PUBLIC and LINK_ONLY recipes (and entries in public_recipes). Fixing that manual-creation default is tracked for a future update.",
      "Anyone with a recipe photo's download link can view it, and the app's current Firebase Storage rules allow any signed-in user (including anonymous accounts) to read recipe photos stored under recipe_images/.",
      "Deleting a shared recipe removes your recipe document from Firestore, but does not automatically remove its shared copy from public/shared listings (public_recipes) and does not necessarily remove the underlying Storage photo file immediately. Set a shared recipe back to PRIVATE before deleting it, or email markduenas@gmail.com to request removal of a lingering public copy or stored photo file."
    ]
  },
  {
    title: "Cloud AI, BYOK & Optional Failure Reports",
    content: [
      "Cloud AI and bring-your-own-key (BYOK) parsing features are not enabled yet in released builds of Recipeez.",
      "When available in a future app update, optional failure reports will be opt-in per report, include an unticked-by-default option to attach an EXIF-stripped photo, use a ~30-day Cloud Storage lifecycle deletion policy (diagnostics/ prefix), and keep an on-device local failure cache for approximately 7 days."
    ]
  },
  {
    title: "Data Security",
    content: [
      "Data is transmitted using HTTPS/TLS encryption, and Google Cloud / Firebase encrypts stored data at rest under Google's standard infrastructure controls. Firebase Authentication and App Check help verify authorized requests and protect backend endpoints.",
      "No method of electronic storage or transmission is completely secure, so please avoid putting sensitive personal information inside recipe text or photos."
    ]
  },
  {
    title: "Data Sharing",
    content: [
      "We do not sell your personal information or recipes. Data is shared with service providers (Google Firebase / Google Cloud, and Apple/Google app stores for purchases and optional sign-in), publicly when content is marked PUBLIC/LINK_ONLY or a photo link is shared, or if required by law or valid legal process."
    ]
  },
  {
    title: "Data Retention & Account Deletion",
    content: [
      "Your data (whether on an anonymous or linked account) is retained while your account remains active or until you request deletion.",
      "Self-service in-app account deletion is not yet available. To request permanent deletion of your account and associated Firestore/Storage data (including any public_recipes copies), email markduenas@gmail.com. Deletion requests are processed within 30 days.",
      "Deleting a shared recipe in the app does not automatically remove its copy from public_recipes or delete underlying Storage photo bytes immediately. Set a shared recipe back to PRIVATE before deleting, or email markduenas@gmail.com."
    ]
  },
  {
    title: "Your Privacy Rights",
    content: [
      "You may request access to, correction of, or deletion of personal information associated with your account by emailing markduenas@gmail.com.",
      "California residents have rights under the California Consumer Privacy Act (CCPA), including the right to know what personal information is collected, used, or disclosed, the right to delete personal information, the right to opt out of the sale of personal information (we do not sell personal information), and the right to non-discrimination for exercising those rights."
    ]
  },
  {
    title: "Children's Privacy",
    content: [
      "Recipeez is intended for users 13 and older. We do not knowingly collect personal information from children under 13. If you believe a child under 13 has provided personal information through Recipeez, please contact markduenas@gmail.com so we can promptly delete it."
    ]
  },
  {
    title: "Changes to This Policy",
    content: [
      "We may update this policy to reflect changes in Recipeez, its services, or legal requirements. When we make updates, we will revise the Last Updated date below and provide notice in the app or on our website for material changes."
    ]
  }
]

export default function RecipeezPrivacyPolicyPage() {
  return (
    <div className="min-h-screen py-32 relative overflow-hidden">
      {/* Recipeez-themed background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Link
            href="/projects/recipeez"
            className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-orange-200 text-orange-700 hover:bg-orange-50 hover:border-orange-300 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 py-2 px-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Recipeez
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="bg-white/90 backdrop-blur-sm border-2 border-orange-200 rounded-2xl shadow-xl p-8 mb-8">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-orange-600" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4 text-orange-600">
              Recipeez Privacy Policy
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Your recipes belong to you. Learn how Recipeez collects, uses, stores, and shares data.
            </p>
          </div>
        </motion.div>

        <div className="space-y-8">
          {/* Key Rights Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="bg-white/90 backdrop-blur-sm border-2 border-orange-200 rounded-2xl shadow-xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-6 h-6 text-orange-600" />
              <h2 className="text-2xl font-black text-orange-600">At a Glance</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-bold text-orange-600 mb-3">Available Now:</h3>
                <ul className="space-y-2">
                  {[
                    "You retain ownership of your recipes and photos",
                    "Start anonymously; optional Google/Apple linking (Apple iOS only)",
                    "No ads and Android AD_ID permissions removed",
                    "Delete individual recipes anytime",
                    "Request full account deletion via markduenas@gmail.com"
                  ].map((right, index) => (
                    <li key={index} className="text-gray-700">• {right}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-amber-600 mb-3">In Development / Future Updates:</h3>
                <ul className="space-y-2">
                  {[
                    "One-click data export",
                    "Fix for manual recipe creation defaulting to PUBLIC visibility",
                    "Optional opt-in failure reports (~30-day Storage lifecycle)",
                    "In-app self-service account deletion"
                  ].map((feature, index) => (
                    <li key={index} className="text-gray-700">• {feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Data Export Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/90 backdrop-blur-sm border-2 border-amber-200 rounded-2xl shadow-xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Download className="w-6 h-6 text-amber-600" />
              <h2 className="text-2xl font-black text-amber-600">Data Export</h2>
            </div>
            <p className="text-gray-700 mb-4">
              Automated one-click data export is currently in development.
            </p>
            <p className="text-gray-600 text-sm">
              Until then, you can request a manual export by contacting{' '}
              <a href="mailto:markduenas@gmail.com" className="text-orange-600 underline">
                markduenas@gmail.com
              </a>
              .
            </p>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-white/90 backdrop-blur-sm border-2 border-orange-200 rounded-2xl shadow-xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <Mail className="w-6 h-6 text-orange-600" />
              <h2 className="text-2xl font-black text-orange-600">Contact Us</h2>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-2">Privacy Questions, Data Requests &amp; Support:</h3>
              <p className="text-orange-600 font-medium">
                <a href="mailto:markduenas@gmail.com" className="underline">
                  markduenas@gmail.com
                </a>
              </p>
              <p className="text-gray-600 text-sm mt-2">
                Typical response time: within 7 business days. For deletion or export requests, include any linked email address or Recipeez user ID if available.
              </p>
            </div>
          </motion.div>

          {/* Policy Sections */}
          {policySections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 + index * 0.05 }}
              className={`${
                section.isHighlighted
                  ? 'bg-orange-50 border-2 border-orange-300'
                  : 'bg-white/90 border-2 border-orange-200'
              } backdrop-blur-sm rounded-2xl shadow-xl p-6`}
            >
              <h2 className={`text-xl font-black mb-4 ${
                section.isHighlighted ? 'text-orange-700' : 'text-orange-600'
              }`}>
                {section.title}
              </h2>
              <div className="space-y-3">
                {section.content.map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-gray-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Last Updated */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="bg-white/60 backdrop-blur-sm border border-orange-200 rounded-2xl shadow-lg p-6 text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-orange-500" />
              <span className="text-sm text-gray-600">Last Updated: December 24, 2026</span>
            </div>
            <p className="text-sm text-gray-600">Effective Date: December 24, 2026</p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
