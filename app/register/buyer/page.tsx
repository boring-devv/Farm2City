"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, MapPin, Bell, CreditCard, Shield, CheckCircle2, 
  ArrowRight, ArrowLeft, Upload, Phone 
} from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

export default function BuyerRegisterPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;

  // Form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [state, setState] = useState("");
  const [lga, setLga] = useState("");
  const [primaryAddress, setPrimaryAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [alternateAddress, setAlternateAddress] = useState("");
  const [timeWindow, setTimeWindow] = useState("Morning");

  const [notificationPreference, setNotificationPreference] = useState("SMS");
  const [saveFavSellers, setSaveFavSellers] = useState(true);
  const [saveFavProducts, setSaveFavProducts] = useState(true);

  const [preferredPaymentMethod, setPreferredPaymentMethod] = useState("Card");
  const [savePaymentMethod, setSavePaymentMethod] = useState("no");

  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [otpCode, setOtpCode] = useState("");

  const [agreeEscrow, setAgreeEscrow] = useState(false);
  const [agreeDeliveryPolicy, setAgreeDeliveryPolicy] = useState(false);
  const [agreeReturnPolicy, setAgreeReturnPolicy] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const steps = [
    { number: 1, title: "Basic Info", icon: User, description: "Tell us about yourself" },
    { number: 2, title: "Delivery", icon: MapPin, description: "Where should we deliver?" },
    { number: 3, title: "Preferences", icon: Bell, description: "Customize your experience" },
    { number: 4, title: "Payment", icon: CreditCard, description: "Optional payment setup" },
    { number: 5, title: "Verification", icon: Shield, description: "Secure your account" },
    { number: 6, title: "Agreements", icon: CheckCircle2, description: "Review and agree" },
  ];

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return name.trim() !== "" && phone.trim() !== "" && password.trim() !== "";
      case 2:
        return true; // Optional fields
      case 3:
        return true; // Optional fields
      case 4:
        return true; // Optional fields
      case 5:
        return true; // Optional fields
      case 6:
        return agreeEscrow && agreeDeliveryPolicy && agreeReturnPolicy;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (!validateStep(currentStep)) {
      setError("Please fill in all required fields");
      return;
    }
    setError(null);
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    setError(null);
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!validateStep(6)) {
      setError("Please agree to all policies to continue.");
      return;
    }

    // Additional validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (!phone.trim()) {
      setError("Phone number is required for registration.");
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      // Create a valid email from phone number
      const normalizedPhone = phone.replace(/[^0-9]/g, "");
      
      if (!normalizedPhone) {
        throw new Error("Please enter a valid phone number with digits.");
      }

      const emailAlias = `${normalizedPhone}@f2c.auth`;

      console.log("Attempting registration with:", emailAlias);

      const cred = await createUserWithEmailAndPassword(auth, emailAlias, password);

      console.log("Auth successful, saving user data...");

      await setDoc(doc(db, "users", cred.user.uid), {
        name,
        phone,
        whatsapp,
        email,
        role: "buyer",
        state,
        lga,
        primaryAddress,
        landmark,
        alternateAddress,
        timeWindow,
        notificationPreference,
        saveFavSellers,
        saveFavProducts,
        preferredPaymentMethod,
        savePaymentMethod,
        createdAt: serverTimestamp(),
      });

      console.log("Registration successful!");
      router.push("/buyer");
    } catch (err: any) {
      console.error("Registration error:", err);
      
      // Better error messages
      let errorMessage = "Registration failed. Please try again.";
      
      if (err.code === "auth/email-already-in-use") {
        errorMessage = "This phone number is already registered. Please try logging in instead.";
      } else if (err.code === "auth/weak-password") {
        errorMessage = "Password is too weak. Please use at least 6 characters.";
      } else if (err.code === "auth/invalid-email") {
        errorMessage = "Invalid phone number format. Please check and try again.";
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Basic Information</h2>
              <p className="text-slate-600">Let's start with your essential details</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 XXX XXX XXXX"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+234 XXX XXX XXXX"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a secure password"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  required
                />
                <p className="text-xs text-slate-500">At least 6 characters recommended</p>
              </div>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Delivery Information</h2>
              <p className="text-slate-600">Where should we deliver your fresh produce?</p>
            </div>

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">State</label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="e.g., Lagos"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">LGA</label>
                  <input
                    type="text"
                    value={lga}
                    onChange={(e) => setLga(e.target.value)}
                    placeholder="e.g., Ikeja"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Primary Delivery Address
                </label>
                <textarea
                  value={primaryAddress}
                  onChange={(e) => setPrimaryAddress(e.target.value)}
                  placeholder="Enter your street address..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900 resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Landmark Description
                </label>
                <textarea
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder="e.g., Near the blue gate, opposite the pharmacy..."
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900 resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Alternate Address (Optional)
                </label>
                <textarea
                  value={alternateAddress}
                  onChange={(e) => setAlternateAddress(e.target.value)}
                  placeholder="Office address or secondary location..."
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900 resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Preferred Delivery Time
                </label>
                <select
                  value={timeWindow}
                  onChange={(e) => setTimeWindow(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                >
                  <option>Morning (8am - 12pm)</option>
                  <option>Afternoon (12pm - 4pm)</option>
                  <option>Evening (4pm - 8pm)</option>
                </select>
              </div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Account Preferences</h2>
              <p className="text-slate-600">Customize how you interact with Farm2City</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  How should we notify you?
                </label>
                <select
                  value={notificationPreference}
                  onChange={(e) => setNotificationPreference(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                >
                  <option>SMS</option>
                  <option>WhatsApp</option>
                  <option>Email</option>
                </select>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700">
                  Save Favorites
                </label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-slate-200 cursor-pointer hover:border-emerald-300 transition-colors">
                    <input
                      type="checkbox"
                      checked={saveFavSellers}
                      onChange={(e) => setSaveFavSellers(e.target.checked)}
                      className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <div className="flex-1">
                      <span className="block font-medium text-slate-900">Save favorite sellers</span>
                      <span className="text-sm text-slate-600">Quick access to trusted sellers</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-4 rounded-xl border-2 border-slate-200 cursor-pointer hover:border-emerald-300 transition-colors">
                    <input
                      type="checkbox"
                      checked={saveFavProducts}
                      onChange={(e) => setSaveFavProducts(e.target.checked)}
                      className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <div className="flex-1">
                      <span className="block font-medium text-slate-900">Save favorite products</span>
                      <span className="text-sm text-slate-600">Reorder your favorites faster</span>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Payment Setup</h2>
              <p className="text-slate-600">Optional - You can set this up later at checkout</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Preferred Payment Method
                </label>
                <select
                  value={preferredPaymentMethod}
                  onChange={(e) => setPreferredPaymentMethod(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                >
                  <option>Card</option>
                  <option>Transfer</option>
                  <option>Wallet</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Save Payment Method
                </label>
                <select
                  value={savePaymentMethod}
                  onChange={(e) => setSavePaymentMethod(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                >
                  <option value="no">No, I'll enter each time</option>
                  <option value="yes">Yes, save for faster checkout</option>
                </select>
              </div>

              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 space-y-2">
                <div className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="font-semibold text-slate-900">Escrow Protection</h3>
                    <p className="text-sm text-slate-700">
                      Your funds are held securely in escrow and only released to sellers after you confirm delivery. 
                      No risk to you!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 5:
        return (
          <motion.div
            key="step5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Verification & Security</h2>
              <p className="text-slate-600">Help us keep your account secure</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Profile Photo (Optional)
                </label>
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center">
                    {profilePhoto ? (
                      <img 
                        src={URL.createObjectURL(profilePhoto)} 
                        alt="Profile" 
                        className="h-full w-full rounded-full object-cover"
                      />
                    ) : (
                      <User className="w-10 h-10 text-emerald-600" />
                    )}
                  </div>
                  <label className="cursor-pointer px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition-colors flex items-center gap-2">
                    <Upload className="w-4 h-4" />
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setProfilePhoto(e.target.files?.[0] ?? null)}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Phone Verification (OTP)
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="Enter 6-digit code"
                    className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  />
                  <button
                    type="button"
                    className="px-6 py-3 bg-slate-300 text-slate-500 rounded-xl font-semibold cursor-not-allowed flex items-center gap-2"
                    disabled
                  >
                    <Phone className="w-4 h-4" />
                    Send OTP
                  </button>
                </div>
                <p className="text-sm text-slate-500">
                  In this prototype, we'll verify your phone on your first order
                </p>
              </div>

              <div className="rounded-2xl bg-blue-50 border border-blue-200 p-6 space-y-2">
                <h3 className="font-semibold text-slate-900">Address Confirmation</h3>
                <p className="text-sm text-slate-700">
                  A rider or GPS pin on your first delivery will be used to confirm your address, 
                  so we can route future orders faster and more accurately.
                </p>
              </div>
            </div>
          </motion.div>
        );

      case 6:
        return (
          <motion.div
            key="step6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Terms & Agreements</h2>
              <p className="text-slate-600">Please review and accept our policies</p>
            </div>

            <div className="space-y-4">
              <label className="flex items-start gap-4 p-5 rounded-xl border-2 border-slate-200 cursor-pointer hover:border-emerald-300 transition-colors">
                <input
                  type="checkbox"
                  checked={agreeEscrow}
                  onChange={(e) => setAgreeEscrow(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-0.5 flex-shrink-0"
                />
                <div className="space-y-1">
                  <span className="block font-semibold text-slate-900">Escrow Payment Policy</span>
                  <span className="block text-sm text-slate-600">
                    I understand that my payments go into escrow and are only released to the seller 
                    after I confirm that my order arrived in good condition.
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-4 p-5 rounded-xl border-2 border-slate-200 cursor-pointer hover:border-emerald-300 transition-colors">
                <input
                  type="checkbox"
                  checked={agreeDeliveryPolicy}
                  onChange={(e) => setAgreeDeliveryPolicy(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-0.5 flex-shrink-0"
                />
                <div className="space-y-1">
                  <span className="block font-semibold text-slate-900">Delivery Confirmation Policy</span>
                  <span className="block text-sm text-slate-600">
                    I agree to confirm delivery only after checking quantities and freshness. 
                    Once I confirm, funds can be released to the seller.
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-4 p-5 rounded-xl border-2 border-slate-200 cursor-pointer hover:border-emerald-300 transition-colors">
                <input
                  type="checkbox"
                  checked={agreeReturnPolicy}
                  onChange={(e) => setAgreeReturnPolicy(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-0.5 flex-shrink-0"
                />
                <div className="space-y-1">
                  <span className="block font-semibold text-slate-900">Return & Shortage Policy</span>
                  <span className="block text-sm text-slate-600">
                    I understand the return & shortage policy and will report issues with clear photos 
                    or videos where possible to help resolve disputes fairly.
                  </span>
                </div>
              </label>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-3">
              <h3 className="font-semibold text-slate-900">Activation Requirements</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span className="text-slate-700">Phone verification (completed on first order)</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span className="text-slate-700">Address confirmation (completed on first delivery)</span>
                </div>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 py-12 px-4">
      <div className="mx-auto max-w-4xl">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            {steps.map((step, idx) => (
              <div key={step.number} className="flex items-center">
                <div className="flex flex-col items-center">
                  <motion.div
                    initial={false}
                    animate={{
                      backgroundColor: currentStep >= step.number ? "#059669" : "#e2e8f0",
                      scale: currentStep === step.number ? 1.1 : 1,
                    }}
                    className={`h-12 w-12 rounded-full flex items-center justify-center shadow-lg ${
                      currentStep >= step.number ? "shadow-emerald-500/25" : "shadow-slate-500/10"
                    }`}
                  >
                    {currentStep > step.number ? (
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    ) : (
                      <step.icon
                        className={`w-6 h-6 ${
                          currentStep >= step.number ? "text-white" : "text-slate-400"
                        }`}
                      />
                    )}
                  </motion.div>
                  <div className="mt-2 text-center hidden md:block">
                    <p className={`text-xs font-semibold ${
                      currentStep >= step.number ? "text-emerald-600" : "text-slate-400"
                    }`}>
                      {step.title}
                    </p>
                  </div>
                </div>
                {idx < steps.length - 1 && (
                  <motion.div
                    initial={false}
                    animate={{
                      backgroundColor: currentStep > step.number ? "#059669" : "#e2e8f0",
                    }}
                    className="h-1 w-8 md:w-16 mx-2"
                  />
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <p className="text-sm text-slate-600">
              Step {currentStep} of {totalSteps}
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12">
          <form onSubmit={handleSubmit}>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm"
              >
                {error}
              </motion.div>
            )}

            <AnimatePresence mode="wait">
              {renderStep()}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between gap-4 mt-8 pt-8 border-t border-slate-200">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                  currentStep === 1
                    ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <ArrowLeft className="w-5 h-5" />
                Previous
              </button>

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 transition-all"
                >
                  Next Step
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      Complete Registration
                      <CheckCircle2 className="w-5 h-5" />
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Help Text */}
        <div className="mt-8 text-center">
          <p className="text-sm text-slate-600">
            Need help? <a href="#" className="text-emerald-600 font-semibold hover:text-emerald-700">Contact Support</a>
          </p>
        </div>
      </div>
    </div>
  );
}