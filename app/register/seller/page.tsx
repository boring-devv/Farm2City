"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, MapPin, Package, Shield, CreditCard, Truck, CheckCircle2, 
  ArrowRight, ArrowLeft, Upload, Camera, Video, Clock 
} from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

const productCategoryOptions = [
  "Vegetables",
  "Fruits",
  "Grains",
  "Tubers",
  "Protein",
  "Spices",
  "Processed Foods",
];

const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function SellerRegisterPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  const totalSteps = 7;

  // Form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState("Farmer");

  const [state, setState] = useState("");
  const [lga, setLga] = useState("");
  const [marketName, setMarketName] = useState("");
  const [stallOrAddress, setStallOrAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [gpsPin, setGpsPin] = useState("");
  const [daysOfOperation, setDaysOfOperation] = useState<string[]>([]);
  const [openingTime, setOpeningTime] = useState("");
  const [closingTime, setClosingTime] = useState("");

  const [productCategories, setProductCategories] = useState<string[]>([]);
  const [listingMethod, setListingMethod] = useState("App");
  const [averageDailySupply, setAverageDailySupply] = useState("");
  const [hasSeasonalChanges, setHasSeasonalChanges] = useState("no");
  const [seasonalNote, setSeasonalNote] = useState("");

  const [portraitPhoto, setPortraitPhoto] = useState<File | null>(null);
  const [productPhoto, setProductPhoto] = useState<File | null>(null);
  const [verificationVideo, setVerificationVideo] = useState<File | null>(null);
  const [leaderName, setLeaderName] = useState("");
  const [leaderPhone, setLeaderPhone] = useState("");
  const [ref1Name, setRef1Name] = useState("");
  const [ref1Phone, setRef1Phone] = useState("");
  const [ref2Name, setRef2Name] = useState("");
  const [ref2Phone, setRef2Phone] = useState("");

  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [bankName, setBankName] = useState("");

  const [deliveryOption, setDeliveryOption] = useState("Farm2City Driver");
  const [packingTime, setPackingTime] = useState("10");

  const [agreeAccurateQty, setAgreeAccurateQty] = useState(false);
  const [agreeEscrow, setAgreeEscrow] = useState(false);
  const [agreeShortage, setAgreeShortage] = useState(false);
  const [agreeRating, setAgreeRating] = useState(false);
  const [agreeDeliveryResponse, setAgreeDeliveryResponse] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const openForm = () => {
    setError(null);
    setCurrentStep(1);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
  };

  const steps = [
    { number: 1, title: "Basic Info", icon: User, description: "Your business details" },
    { number: 2, title: "Location", icon: MapPin, description: "Where you operate" },
    { number: 3, title: "Products", icon: Package, description: "What you sell" },
    { number: 4, title: "Verification", icon: Shield, description: "Verify your identity" },
    { number: 5, title: "Payment", icon: CreditCard, description: "Bank account setup" },
    { number: 6, title: "Logistics", icon: Truck, description: "Delivery preferences" },
    { number: 7, title: "Agreements", icon: CheckCircle2, description: "Review and agree" },
  ];

  function toggleDay(day: string) {
    setDaysOfOperation((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  }

  function toggleCategory(cat: string) {
    setProductCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return name.trim() !== "" && phone.trim() !== "" && password.trim() !== "";
      case 2:
        return true; // Optional fields
      case 3:
        return productCategories.length > 0;
      case 4:
        return true; // Optional fields
      case 5:
        return true; // Optional fields
      case 6:
        return true; // Optional fields
      case 7:
        return agreeAccurateQty && agreeEscrow && agreeShortage && agreeRating && agreeDeliveryResponse;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (!validateStep(currentStep)) {
      if (currentStep === 3) {
        setError("Please select at least one product category");
      } else {
        setError("Please fill in all required fields");
      }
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
    
    if (!validateStep(7)) {
      setError("Please agree to all policies to continue.");
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const normalizedPhone = phone.replace(/[^0-9]/g, "");
      const emailAlias = `${normalizedPhone || phone}@f2c.auth`;

      const cred = await createUserWithEmailAndPassword(auth, emailAlias, password);
      const uid = cred.user.uid;

      await setDoc(doc(db, "users", uid), {
        name,
        phone,
        whatsapp,
        email,
        role: "seller",
        accountType,
        createdAt: serverTimestamp(),
      }, { merge: true });

      await setDoc(doc(db, "sellers", uid), {
        ownerUid: uid,
        state,
        lga,
        marketName,
        stallOrAddress,
        landmark,
        gpsPin,
        daysOfOperation,
        openingTime,
        closingTime,
        productCategories,
        listingMethod,
        averageDailySupply,
        hasSeasonalChanges,
        seasonalNote,
        deliveryOption,
        packingTime,
        leaderName,
        leaderPhone,
        ref1Name,
        ref1Phone,
        ref2Name,
        ref2Phone,
        agreeAccurateQty,
        agreeEscrow,
        agreeShortage,
        agreeRating,
        agreeDeliveryResponse,
        createdAt: serverTimestamp(),
      });

      console.log("Seller registration successful!");
      // Mock success - in real app: router.push("/seller");
      // router.push("/seller");
    } catch (err: any) {
      setError(err?.message ?? "Registration failed. Please try again.");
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
              <p className="text-slate-600">Tell us about your business</p>
            </div>

            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Full Name / Business Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name or business name"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Account Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={accountType}
                    onChange={(e) => setAccountType(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  >
                    <option>Farmer</option>
                    <option>Market Seller</option>
                    <option>Distributor</option>
                    <option>Cooperative</option>
                  </select>
                </div>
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
              <h2 className="text-2xl font-bold text-slate-900">Location Details</h2>
              <p className="text-slate-600">Where buyers can find you</p>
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

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Market Name / Farm Community
                  </label>
                  <input
                    type="text"
                    value={marketName}
                    onChange={(e) => setMarketName(e.target.value)}
                    placeholder="e.g., Mile 12 Market"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Stall Number / Farm Address
                  </label>
                  <input
                    type="text"
                    value={stallOrAddress}
                    onChange={(e) => setStallOrAddress(e.target.value)}
                    placeholder="e.g., Stall 45A"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Landmark Description
                </label>
                <textarea
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  placeholder="e.g., Near the main entrance, opposite the pharmacy..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900 resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  GPS Pin (Optional)
                </label>
                <input
                  type="text"
                  value={gpsPin}
                  onChange={(e) => setGpsPin(e.target.value)}
                  placeholder="Paste GPS coordinates"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                />
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-semibold text-slate-700">
                  Days of Operation
                </label>
                <div className="flex flex-wrap gap-2">
                  {daysOfWeek.map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
                        daysOfOperation.includes(day)
                          ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25"
                          : "bg-slate-100 text-slate-700 border-2 border-slate-200 hover:border-emerald-300"
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Opening Time
                  </label>
                  <input
                    type="time"
                    value={openingTime}
                    onChange={(e) => setOpeningTime(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Closing Time
                  </label>
                  <input
                    type="time"
                    value={closingTime}
                    onChange={(e) => setClosingTime(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  />
                </div>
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
              <h2 className="text-2xl font-bold text-slate-900">Product & Business Details</h2>
              <p className="text-slate-600">What do you sell?</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-slate-700">
                  Product Categories <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {productCategoryOptions.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all ${
                        productCategories.includes(cat)
                          ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25"
                          : "bg-slate-100 text-slate-700 border-2 border-slate-200 hover:border-emerald-300"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-500">Select all categories that apply</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Listing Method
                  </label>
                  <select
                    value={listingMethod}
                    onChange={(e) => setListingMethod(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  >
                    <option>App</option>
                    <option>SMS</option>
                    <option>Voice</option>
                    <option>USSD</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Average Daily Supply
                  </label>
                  <input
                    type="text"
                    value={averageDailySupply}
                    onChange={(e) => setAverageDailySupply(e.target.value)}
                    placeholder="e.g., 100 kg"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-semibold text-slate-700">
                  Do you have seasonal supply changes?
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-3 px-6 py-4 rounded-xl border-2 border-slate-200 cursor-pointer hover:border-emerald-300 transition-colors flex-1">
                    <input
                      type="radio"
                      name="seasonal"
                      value="no"
                      checked={hasSeasonalChanges === "no"}
                      onChange={(e) => setHasSeasonalChanges(e.target.value)}
                      className="w-5 h-5 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="font-medium text-slate-900">No, consistent year-round</span>
                  </label>
                  <label className="flex items-center gap-3 px-6 py-4 rounded-xl border-2 border-slate-200 cursor-pointer hover:border-emerald-300 transition-colors flex-1">
                    <input
                      type="radio"
                      name="seasonal"
                      value="yes"
                      checked={hasSeasonalChanges === "yes"}
                      onChange={(e) => setHasSeasonalChanges(e.target.value)}
                      className="w-5 h-5 text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="font-medium text-slate-900">Yes, seasonal changes</span>
                  </label>
                </div>
                {hasSeasonalChanges === "yes" && (
                  <textarea
                    value={seasonalNote}
                    onChange={(e) => setSeasonalNote(e.target.value)}
                    placeholder="Tell us how your supply changes during the year..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900 resize-none"
                  />
                )}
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
              <h2 className="text-2xl font-bold text-slate-900">Verification</h2>
              <p className="text-slate-600">Help us verify your identity and business</p>
            </div>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-slate-700">
                    Portrait Photo
                  </label>
                  <div className="relative">
                    <div className="h-48 rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center bg-slate-50 overflow-hidden">
                      {portraitPhoto ? (
                        <img 
                          src={URL.createObjectURL(portraitPhoto)} 
                          alt="Portrait" 
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <>
                          <Camera className="w-12 h-12 text-slate-400 mb-2" />
                          <p className="text-sm text-slate-600">Upload your portrait</p>
                        </>
                      )}
                    </div>
                    <label className="absolute bottom-3 right-3 cursor-pointer px-4 py-2 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2 shadow-lg">
                      <Upload className="w-4 h-4" />
                      Choose
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setPortraitPhoto(e.target.files?.[0] ?? null)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-slate-700">
                    Photo with Products
                  </label>
                  <div className="relative">
                    <div className="h-48 rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center bg-slate-50 overflow-hidden">
                      {productPhoto ? (
                        <img 
                          src={URL.createObjectURL(productPhoto)} 
                          alt="Products" 
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <>
                          <Package className="w-12 h-12 text-slate-400 mb-2" />
                          <p className="text-sm text-slate-600">Show your products</p>
                        </>
                      )}
                    </div>
                    <label className="absolute bottom-3 right-3 cursor-pointer px-4 py-2 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2 shadow-lg">
                      <Upload className="w-4 h-4" />
                      Choose
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setProductPhoto(e.target.files?.[0] ?? null)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-semibold text-slate-700">
                  Verification Video (10-20 seconds)
                </label>
                <div className="relative">
                  <div className="h-32 rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center bg-slate-50">
                    {verificationVideo ? (
                      <div className="flex items-center gap-2 text-emerald-600">
                        <CheckCircle2 className="w-6 h-6" />
                        <span className="font-semibold">{verificationVideo.name}</span>
                      </div>
                    ) : (
                      <>
                        <Video className="w-12 h-12 text-slate-400 mb-2" />
                        <p className="text-sm text-slate-600">Upload a short verification video</p>
                      </>
                    )}
                  </div>
                  <label className="absolute bottom-3 right-3 cursor-pointer px-4 py-2 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-colors flex items-center gap-2 shadow-lg">
                    <Upload className="w-4 h-4" />
                    Choose Video
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => setVerificationVideo(e.target.files?.[0] ?? null)}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="rounded-2xl bg-blue-50 border border-blue-200 p-6">
                <h3 className="font-semibold text-slate-900 mb-3">Optional References</h3>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-slate-700">
                        Market/Cooperative Leader Name
                      </label>
                      <input
                        type="text"
                        value={leaderName}
                        onChange={(e) => setLeaderName(e.target.value)}
                        placeholder="Optional"
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-slate-700">
                        Leader Phone
                      </label>
                      <input
                        type="tel"
                        value={leaderPhone}
                        onChange={(e) => setLeaderPhone(e.target.value)}
                        placeholder="Optional"
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-slate-700">
                        Customer Reference 1 - Name
                      </label>
                      <input
                        type="text"
                        value={ref1Name}
                        onChange={(e) => setRef1Name(e.target.value)}
                        placeholder="Optional"
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-slate-700">
                        Customer Reference 1 - Phone
                      </label>
                      <input
                        type="tel"
                        value={ref1Phone}
                        onChange={(e) => setRef1Phone(e.target.value)}
                        placeholder="Optional"
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-slate-700">
                        Customer Reference 2 - Name
                      </label>
                      <input
                        type="text"
                        value={ref2Name}
                        onChange={(e) => setRef2Name(e.target.value)}
                        placeholder="Optional"
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-slate-700">
                        Customer Reference 2 - Phone
                      </label>
                      <input
                        type="tel"
                        value={ref2Phone}
                        onChange={(e) => setRef2Phone(e.target.value)}
                        placeholder="Optional"
                        className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                      />
                    </div>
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
              <h2 className="text-2xl font-bold text-slate-900">Payment Setup</h2>
              <p className="text-slate-600">Where should we send your earnings?</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Account Name
                </label>
                <input
                  type="text"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  placeholder="Name on bank account"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Account Number
                  </label>
                  <input
                    type="text"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="10 digit account number"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="e.g., Access Bank"
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 space-y-2">
                <div className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="font-semibold text-slate-900">Secure Escrow Payouts</h3>
                    <p className="text-sm text-slate-700">
                      Your earnings are held safely in escrow until buyers confirm delivery. 
                      Funds are typically released within 24 hours of confirmation and transferred to your account.
                    </p>
                  </div>
                </div>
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
              <h2 className="text-2xl font-bold text-slate-900">Logistics Preferences</h2>
              <p className="text-slate-600">How will orders be delivered?</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Delivery Option
                </label>
                <select
                  value={deliveryOption}
                  onChange={(e) => setDeliveryOption(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                >
                  <option>Farm2City Driver</option>
                  <option>Pickup</option>
                  <option>Self-Delivery</option>
                </select>
                <p className="text-xs text-slate-500">
                  We recommend using Farm2City drivers for faster delivery and better customer experience
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">
                  Average Packing Time
                </label>
                <select
                  value={packingTime}
                  onChange={(e) => setPackingTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900"
                >
                  <option value="5">5 minutes</option>
                  <option value="10">10 minutes</option>
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                </select>
                <p className="text-xs text-slate-500">
                  How long does it typically take you to prepare an order?
                </p>
              </div>

              <div className="rounded-2xl bg-blue-50 border border-blue-200 p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <Clock className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <h3 className="font-semibold text-slate-900">Quick Response Tips</h3>
                    <ul className="text-sm text-slate-700 space-y-1">
                      <li>• Respond to orders within 30 minutes for best results</li>
                      <li>• Have products ready when riders arrive</li>
                      <li>• Pack items securely to prevent damage during transport</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 7:
        return (
          <motion.div
            key="step7"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Terms & Agreements</h2>
              <p className="text-slate-600">Please review and accept our seller policies</p>
            </div>

            <div className="space-y-4">
              <label className="flex items-start gap-4 p-5 rounded-xl border-2 border-slate-200 cursor-pointer hover:border-emerald-300 transition-colors">
                <input
                  type="checkbox"
                  checked={agreeAccurateQty}
                  onChange={(e) => setAgreeAccurateQty(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-0.5 flex-shrink-0"
                />
                <div className="space-y-1">
                  <span className="block font-semibold text-slate-900">Accurate Quantities</span>
                  <span className="block text-sm text-slate-600">
                    I confirm that I will always measure and pack accurate quantities. 
                    I understand shortages can lead to refunds and affect my rating.
                  </span>
                </div>
              </label>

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
                    I understand that payments are held in escrow and only released to me 
                    after the buyer confirms delivery in good condition.
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-4 p-5 rounded-xl border-2 border-slate-200 cursor-pointer hover:border-emerald-300 transition-colors">
                <input
                  type="checkbox"
                  checked={agreeShortage}
                  onChange={(e) => setAgreeShortage(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-0.5 flex-shrink-0"
                />
                <div className="space-y-1">
                  <span className="block font-semibold text-slate-900">Shortage & Return Policy</span>
                  <span className="block text-sm text-slate-600">
                    I agree to the shortage policy. If a buyer receives less than ordered, 
                    Farm2City may refund part of the payment proportionally.
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-4 p-5 rounded-xl border-2 border-slate-200 cursor-pointer hover:border-emerald-300 transition-colors">
                <input
                  type="checkbox"
                  checked={agreeRating}
                  onChange={(e) => setAgreeRating(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-0.5 flex-shrink-0"
                />
                <div className="space-y-1">
                  <span className="block font-semibold text-slate-900">Rating System</span>
                  <span className="block text-sm text-slate-600">
                    I understand that buyers can rate my service and that consistently 
                    low ratings may limit my account visibility or lead to suspension.
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-4 p-5 rounded-xl border-2 border-slate-200 cursor-pointer hover:border-emerald-300 transition-colors">
                <input
                  type="checkbox"
                  checked={agreeDeliveryResponse}
                  onChange={(e) => setAgreeDeliveryResponse(e.target.checked)}
                  className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 mt-0.5 flex-shrink-0"
                />
                <div className="space-y-1">
                  <span className="block font-semibold text-slate-900">Quick Response Commitment</span>
                  <span className="block text-sm text-slate-600">
                    I will respond quickly when riders arrive for pickup so that deliveries 
                    remain fresh and on time for customers.
                  </span>
                </div>
              </label>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-3">
              <h3 className="font-semibold text-slate-900">Activation Requirements</h3>
              <p className="text-sm text-slate-600 mb-3">
                These will be completed automatically as you use the platform:
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span className="text-slate-700">Identity verified (system check)</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span className="text-slate-700">Location confirmed (system check)</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span className="text-slate-700">First product uploaded</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span className="text-slate-700">Bank account verified</span>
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
      <div className="mx-auto max-w-4xl text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>For farmers, market sellers & distributors</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900">
          Sell your fresh food on Farm2City
        </h1>

        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
          Join verified sellers who reach more customers, get paid securely in escrow, and
          use trusted riders to move produce from market to doorstep.
        </p>

        <div className="grid md:grid-cols-3 gap-6 text-left">
          <div className="rounded-2xl bg-white shadow-sm border border-slate-100 p-5 space-y-2">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600">
              <Shield className="w-5 h-5" />
            </div>
            <h2 className="font-semibold text-slate-900">Verified marketplace</h2>
            <p className="text-sm text-slate-600">
              We verify sellers and locations so buyers can trust who they are buying from.
            </p>
          </div>

          <div className="rounded-2xl bg-white shadow-sm border border-slate-100 p-5 space-y-2">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600">
              <CreditCard className="w-5 h-5" />
            </div>
            <h2 className="font-semibold text-slate-900">Escrow payments</h2>
            <p className="text-sm text-slate-600">
              Money is held safely in escrow and released to you after buyers confirm delivery.
            </p>
          </div>

          <div className="rounded-2xl bg-white shadow-sm border border-slate-100 p-5 space-y-2">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600">
              <Truck className="w-5 h-5" />
            </div>
            <h2 className="font-semibold text-slate-900">Delivery support</h2>
            <p className="text-sm text-slate-600">
              Work with Farm2City riders or your own logistics to move orders quickly.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openForm}
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 transition-all"
        >
          Register as a seller
          <ArrowRight className="w-5 h-5" />
        </button>

        <p className="text-xs sm:text-sm text-slate-500">
          You can review all requirements first, then complete the registration form when you are ready.
        </p>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 px-4">
          <div className="w-full max-w-5xl max-h-[90vh] overflow-y-auto">
            <div className="mx-auto max-w-5xl">
              {/* Progress Bar */}
              <div className="mb-12 mt-6">
                <div className="flex items-center justify-between mb-6 overflow-x-auto pb-4">
                  {steps.map((step, idx) => (
                    <div key={step.number} className="flex items-center flex-shrink-0">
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
                          className="h-1 w-8 md:w-12 mx-2"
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
              <div className="relative backdrop-blur-xl bg-white/90 border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12">
                <button
                  type="button"
                  onClick={closeForm}
                  className="absolute top-4 right-4 text-xs font-semibold text-slate-500 hover:text-slate-700"
                >
                  Close
                </button>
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
              <div className="mt-6 mb-4 text-center">
                <p className="text-sm text-slate-600">
                  Need help? <a href="#" className="text-emerald-600 font-semibold hover:text-emerald-700">Contact Seller Support</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}