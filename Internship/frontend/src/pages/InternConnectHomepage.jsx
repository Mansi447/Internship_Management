import React, { useState, useEffect } from 'react';
import AuthModal from '../components/AuthModals';
import { Upload, FileText, TrendingUp, Clock, Award, Users, GraduationCap, ChevronLeft, ChevronRight, CheckCircle, Shield, BarChart3 } from 'lucide-react';
import { NavLink } from "react-router-dom";
const InternConnectHomepage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [authMode, setAuthMode] = useState('login'); 
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const slides = [
    {
      title: "Upload Offer Letters Easily",
      description: "Submit your internship offer letters in seconds. Drag-and-drop files or choose from your device. We validate formats and store them securely.",
      icon: Upload,
      color: "blue",
      features: ["Drag & Drop", "Auto Validation", "Secure Upload"]
    },
    {
      title: "Track Your Progress",
      description: "Monitor your internship application status and document verification progress in real-time with detailed analytics.",
      icon: BarChart3,
      color: "green",
      features: ["Real-time Updates", "Progress Analytics", "Status Notifications"]
    },
    {
      title: "Secure Document Management", 
      description: "Your documents are stored securely with enterprise-grade encryption, backup systems and compliance standards.",
      icon: Shield,
      color: "purple",
      features: ["256-bit Encryption", "Auto Backup", "GDPR Compliant"]
    },
    {
      title: "Verified Certificates",
      description: "Get your internship certificates verified by faculty members with digital signatures and blockchain verification.",
      icon: CheckCircle,
      color: "emerald",
      features: ["Digital Signatures", "Blockchain Verified", "Instant Download"]
    }
  ];
  // Navigation menus
  const menus = [
  { name: "Home", path: "/" },
  { name: "Reviews", path: "/reviews" },
  { name: "Upload Documents", path: "/upload" },
  { name: "Track Progress", path: "/progress" },
  { name: "Resources", path: "/resources" },
];


  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };
 const openModal = (mode) => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };
  const getColorClasses = (color) => {
    const colorMap = {
      blue: { bg: 'bg-blue-500', light: 'bg-blue-100', text: 'text-blue-600', gradient: 'from-blue-500 to-blue-600' },
      green: { bg: 'bg-green-500', light: 'bg-green-100', text: 'text-green-600', gradient: 'from-green-500 to-green-600' },
      purple: { bg: 'bg-purple-500', light: 'bg-purple-100', text: 'text-purple-600', gradient: 'from-purple-500 to-purple-600' },
      emerald: { bg: 'bg-emerald-500', light: 'bg-emerald-100', text: 'text-emerald-600', gradient: 'from-emerald-500 to-emerald-600' }
    };
    return colorMap[color];
  };
  const handleFileChange = (event) => {
  setSelectedFile(event.target.files[0]);
};


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Fixed Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <div className="text-white font-bold text-sm">IC</div>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">InternConnect</h1>
                <p className="text-xs text-gray-500 -mt-1">University Portal</p>
              </div>
            </div>

            {/* Navigation Links */}
             <div className="hidden md:flex items-center space-x-8">
              {menus.map((menu) => (
                <NavLink
                  key={menu.name}
                  to={menu.path}
                  className={({ isActive }) =>
                    `relative pb-1 ${
                      isActive
                        ? "text-blue-600 font-medium border-b-2 border-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    }`
                  }
                >
                  {menu.name}
                </NavLink>
              ))}
            </div>

            {/* Login Buttons */}
             <div className="flex items-center space-x-3">
              
              <button
                onClick={() => openModal('login')}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => openModal('register')}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Register
              </button>
            </div>
          </div>
          </div>
          </nav>
          
            {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        mode={authMode}
        setMode={setAuthMode}
      />
        

      {/* Main Content - with top padding for fixed navbar */}
      <div className="pt-16">
        {/* Hero Section with Carousel */}
        <section className="bg-gray-50 py-16 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

            {/* Navigation Buttons */}
            <button 
              onClick={prevSlide}
              className="absolute left-1 top-1/2 transform -translate-y-1/2 z-20 bg-white/80 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-200"
              type="button"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-1 top-1/2 transform -translate-y-1/2 z-20 bg-white/80 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-200"
              type="button"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>

            {/* Carousel Slides */}
            <div className="relative w-full h-[500px] overflow-hidden">
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 flex items-center justify-between transition-all duration-700 ease-in-out transform
                    ${index === currentSlide 
                      ? "translate-x-0 opacity-100 z-10" 
                      : index < currentSlide 
                        ? "-translate-x-full opacity-0 z-0" 
                        : "translate-x-full opacity-0 z-0"
                    }`}
                >
                  {/* Left Content */}
                  <div className="flex-1 max-w-2xl px-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">{slide.title}</h1>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">{slide.description}</p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-3 mb-8">
                      {slide.features.map((feature, idx) => (
                        <span 
                          key={idx}
                          className={`px-4 py-2 rounded-full text-sm font-medium ${getColorClasses(slide.color).light} ${getColorClasses(slide.color).text}`}
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <button
  onClick={() => openModal("register")}
  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
>
  Get Started
</button>

                  </div>

                  {/* Right Visual */}
                  <div className="flex-1 max-w-lg ml-12">
                    <div className="bg-white rounded-2xl shadow-xl p-8 relative hover:scale-105 transform transition-all duration-700 ease-in-out">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="font-semibold text-gray-800">{slide.title}</h3>
                        <div className="flex space-x-1">
                          <div className={`w-3 h-3 rounded-full ${getColorClasses(slide.color).bg}`}></div>
                          <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-center py-12 relative">
                        <div className="relative">
                          <div className={`w-32 h-32 ${getColorClasses(slide.color).light} rounded-full flex items-center justify-center mb-4 animate-pulse`}>
                            <div className={`w-20 h-20 ${getColorClasses(slide.color).bg} rounded-full flex items-center justify-center shadow-lg`}>
                              {React.createElement(slide.icon, { className: "w-10 h-10 text-white" })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Indicators */}
            <div className="flex justify-center mt-12 space-x-3">
              {slides.map((slide, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  type="button"
                  className={`relative group transition-all duration-300 ${currentSlide === index ? 'scale-110' : 'hover:scale-105'}`}
                >
                  <div className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                    currentSlide === index 
                      ? `${getColorClasses(slide.color).bg} border-transparent shadow-lg` 
                      : 'bg-white border-gray-300 hover:border-gray-400'
                  }`}>
                    {currentSlide === index && (
                      <div className="absolute inset-0 rounded-full bg-white/30 animate-ping"></div>
                    )}
                  </div>
                  <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                    {slide.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Upload Section */}
{/* Upload Section */}
<section className="bg-white py-16">
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 className="text-4xl font-bold text-gray-900 mb-4">
      Upload Your
    </h2>
    <h2 className="text-4xl font-bold mb-8">
      Internship <span className="text-blue-600">Documents</span>
    </h2>

    <p className="text-lg text-gray-600 mb-8">
      Easily upload and manage your internship offer letters and certificates.
    </p>
    <p className="text-lg text-gray-600 mb-12">
      Teachers can review and track student progress in one centralized platform.
    </p>

    {/* Upload Area */}
    <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 mb-8">
      <div className="text-center">
        <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Your Documents</h3>
        <p className="text-gray-600 mb-6">
          Drag and drop your internship offer letters or certificates here
        </p>

        {/* Hidden input */}
        <input
          type="file"
          id="fileInput"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700"
          type="button"
          onClick={() => document.getElementById("fileInput").click()}
        >
          Choose Files
        </button>

        {selectedFile && (
          <p className="mt-4 text-sm text-gray-700">
            Selected: <span className="font-medium">{selectedFile.name}</span>
          </p>
        )}
      </div>
    </div>

    {/* Upload Options */}
    <div className="flex justify-center space-x-4 mb-12">
      {/* Offer Letter Upload */}
      <label>
        <input
          type="file"
          accept=".pdf,.doc,.docx,.jpg,.png"
          className="hidden"
          onChange={handleFileChange}
        />
        <button
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
          type="button"
          onClick={(e) => e.target.previousSibling.click()}
        >
          Upload Offer Letter
        </button>
      </label>

      {/* Certificate Upload */}
      <label>
        <input
          type="file"
          accept=".pdf,.doc,.docx,.jpg,.png"
          className="hidden"
          onChange={handleFileChange}
        />
        <button
          className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
          type="button"
          onClick={(e) => e.target.previousSibling.click()}
        >
          Upload Certificate
        </button>
      </label>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-4 gap-8">
      <div className="text-center">
        <div className="text-3xl font-bold text-blue-600 mb-2">1,200+</div>
        <div className="text-gray-600">Documents Uploaded</div>
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold text-blue-600 mb-2">450+</div>
        <div className="text-gray-600">Students Registered</div>
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold text-blue-600 mb-2">25+</div>
        <div className="text-gray-600">Faculty Members</div>
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
        <div className="text-gray-600">Processing Rate</div>
      </div>
    </div>
  </div>
</section>

        {/* Features Section */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Document Management Made Simple
              </h2>
              <p className="text-lg text-gray-600">
                Streamlined tools for uploading, reviewing,
              </p>
              <p className="text-lg text-gray-600">
                and managing internship documentation
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Easy Document Upload */}
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                  <Upload className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Easy Document Upload</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Upload your internship offer letters and certificates with drag-and-drop functionality. Automatic file validation and secure storage.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    Drag & Drop
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    Auto Validation
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    Secure Storage
                  </div>
                </div>
              </div>

              {/* Document Tracking */}
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Document Tracking</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Track the status of your uploaded documents, receive notifications on review progress, and manage all your certificates in one place.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    Status Updates
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    Notifications
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    Document History
                  </div>
                </div>
              </div>

              {/* Teacher Dashboard */}
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Teacher Dashboard</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Comprehensive review tools for faculty to verify documents, track student progress, and generate reports on internship placements.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    Document Review
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    Progress Reports
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    Analytics
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Access Section */}
        <section className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Quick Access</h2>
              <p className="text-lg text-gray-600">Access your most important tasks quickly</p>
            </div>

            {/* Quick Access Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="bg-gray-50 rounded-2xl p-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                    <Clock className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Recent Uploads</h3>
                    <p className="text-gray-600">View your latest document submissions</p>
                  </div>
                  <div className="ml-auto">
                    <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-medium">
                      2 New
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <Award className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">My Certificates</h3>
                    <p className="text-gray-600">Access all your verified documents</p>
                  </div>
                  <div className="ml-auto">
                    <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                      5 Verified
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* For Students and Teachers */}
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Built for Students and Teachers</h2>
              <p className="text-lg text-gray-600">
                Tailored experiences for seamless document
              </p>
              <p className="text-lg text-gray-600">
                management and academic oversight
              </p>
            </div>
          </div>
        </section>

        {/* Student Teacher Section */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              {/* Students */}
              <div className="text-center">
                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Students</h3>
                <p className="text-gray-600 leading-relaxed">
                  Upload your internship offer letters and certificates securely. Track document status, receive notifications, and maintain a complete record of your internship achievements.
                </p>
              </div>

              {/* Teachers */}
              <div className="text-center">
                <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <GraduationCap className="w-12 h-12 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Teachers</h3>
                <p className="text-gray-600 leading-relaxed">
                  Review and verify student documents, monitor internship progress, and generate comprehensive reports. Access powerful analytics to track program effectiveness.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Logo and Description */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <div className="text-white font-bold text-sm">IC</div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">InternConnect</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Streamlining internship document management for students and faculty through secure, efficient digital solutions.
                </p>
              </div>

              {/* For Students */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">For Students</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><button type="button" className="hover:text-blue-600">Upload Documents</button></li>
                  <li><button type="button" className="hover:text-blue-600">Track Status</button></li>
                  <li><button type="button" className="hover:text-blue-600">Document Guide</button></li>
                  <li><button type="button" className="hover:text-blue-600">Help Center</button></li>
                </ul>
              </div>

              {/* For Teachers */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">For Teachers</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><button type="button" className="hover:text-blue-600">Review Dashboard</button></li>
                  <li><button type="button" className="hover:text-blue-600">Student Progress</button></li>
                  <li><button type="button" className="hover:text-blue-600">Generate Reports</button></li>
                  <li><button type="button" className="hover:text-blue-600">Analytics</button></li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><button type="button" className="hover:text-blue-600">Help Center</button></li>
                  <li><button type="button" className="hover:text-blue-600">Contact Us</button></li>
                  <li><button type="button" className="hover:text-blue-600">Privacy Policy</button></li>
                  <li><button type="button" className="hover:text-blue-600">Terms of Service</button></li>
                </ul>
              </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-200 mt-8 pt-8 text-center">
              <p className="text-sm text-gray-600">
                © 2024 InternConnect University Portal. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default InternConnectHomepage;