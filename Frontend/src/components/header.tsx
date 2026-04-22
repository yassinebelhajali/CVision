"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import AvatarDropdown from "./avatar-dropdown"

export default function Header() {
  const pathname = usePathname()
  const [isReady, setIsReady] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userInitial, setUserInitial] = useState("U")

  useEffect(() => {
    setIsReady(true)
    const token = localStorage.getItem('authToken')
    setIsLoggedIn(!!token)
    
    if (token) {
      fetch('http://localhost:5000/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      })
      .then(response => response.json())
      .then(data => {
        if (data.user?.name) {
          setUserInitial(data.user.name.charAt(0).toUpperCase())
        }
      })
      .catch(error => console.error('Error fetching user data:', error))
    }
  }, [])

  const isAuthPage = pathname === "/login" || pathname === "/sign-up"
  const isCompleteProfile = pathname === "/complete-profile"
  const isProfilePage = pathname === "/profile"
  const isDashboard = pathname === "/dashboard"
  const isResumeReviewer = pathname === "/resume-reviewer"
  const isJobMatcher = pathname === "/job-matcher"
  const isAIInterviewer = pathname === "/ai-interviewer"
  const isSavedJobs = pathname === "/saved-jobs"
  const isSettings = pathname === "/settings"
  const isHowItWorks = pathname === "/how-it-works"
  const isFeaturesPage = pathname === "/features"
  const isPricingPage = pathname === "/pricing"

  return (
    <header className="w-full border-b border-gray-200 bg-white relative z-40">
      <div className="w-full px-4">
        <div className="flex items-center h-14 w-full">
          {/* Logo - Left side */}
          <div className="flex-shrink-0 w-[200px]">
            <Link href={isLoggedIn ? "/dashboard" : "/"} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              {/* NEW CVision_AI Logo */}
              <div className="h-8 w-8">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Blue circle background */}
                  <circle cx="20" cy="20" r="20" fill="#1D4ED8"/>
                  {/* Eye / Vision shape */}
                  <ellipse cx="20" cy="20" rx="10" ry="6" stroke="white" strokeWidth="2" fill="none"/>
                  <circle cx="20" cy="20" r="3.5" fill="white"/>
                  <circle cx="21" cy="19" r="1.2" fill="#1D4ED8"/>
                  {/* AI sparkle top right */}
                  <path d="M30 7 L31.2 10.5 L35 11.5 L31.2 12.5 L30 16 L28.8 12.5 L25 11.5 L28.8 10.5 Z" fill="#93C5FD"/>
                  {/* Small dot bottom right */}
                  <circle cx="31" cy="28" r="1.5" fill="#60A5FA"/>
                </svg>
              </div>
              <h2 className="text-lg font-extrabold text-gray-900 font-[Manrope]">CVision_AI</h2>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          {isReady && !isAuthPage && !isCompleteProfile && (
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-8 h-8 text-gray-600 hover:text-indigo-600 transition-colors"
            >
              <span className="material-symbols-outlined">
                {isMobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          )}

          {/* Spacer */}
          <div className="flex-1 flex justify-center">
            <nav className="hidden md:flex items-center gap-6">
              {isReady && !isAuthPage && !isCompleteProfile && (
                isLoggedIn ? (
                <>
                  <Link
                    href="/resume-reviewer"
                    className={`relative text-sm font-semibold transition-colors font-[Manrope] pb-1 ${
                      isResumeReviewer ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
                    } after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 after:transition-all after:duration-300 hover:after:w-full ${
                      isResumeReviewer ? "after:w-full" : ""
                    }`}
                  >
                    Resume Reviewer
                  </Link>
                  <Link
                    href="/ai-interviewer"
                    className={`relative text-sm font-semibold transition-colors font-[Manrope] pb-1 ${
                      isAIInterviewer ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
                    } after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 after:transition-all after:duration-300 hover:after:w-full ${
                      isAIInterviewer ? "after:w-full" : ""
                    }`}
                  >
                    AI Interviewer
                  </Link>
                  <Link
                    href="/job-matcher"
                    className={`relative text-sm font-semibold transition-colors font-[Manrope] pb-1 ${
                      isJobMatcher ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
                    } after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 after:transition-all after:duration-300 hover:after:w-full ${
                      isJobMatcher ? "after:w-full" : ""
                    }`}
                  >
                    Job Matcher
                  </Link>
                </>
                ) : (
                  <>
                    <Link
                      href="/how-it-works"
                      className={`relative text-sm font-semibold transition-colors font-[Manrope] pb-1 ${
                        isHowItWorks ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
                      } after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 after:transition-all after:duration-300 hover:after:w-full ${
                        isHowItWorks ? "after:w-full" : ""
                      }`}
                    >
                      How It Works
                    </Link>
                    <Link
                      href="/features"
                      className={`relative text-sm font-semibold transition-colors font-[Manrope] pb-1 ${
                        isFeaturesPage ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
                      } after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 after:transition-all after:duration-300 hover:after:w-full ${
                        isFeaturesPage ? "after:w-full" : ""
                      }`}
                    >
                      Features
                    </Link>
                    <Link
                      href="/pricing"
                      className={`relative text-sm font-semibold transition-colors font-[Manrope] pb-1 ${
                        isPricingPage ? "text-indigo-600" : "text-gray-700 hover:text-indigo-600"
                      } after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 after:transition-all after:duration-300 hover:after:w-full ${
                        isPricingPage ? "after:w-full" : ""
                      }`}
                    >
                      Pricing
                    </Link>
                  </>
                )
              )}
            </nav>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-3 flex-shrink-0 w-[200px] justify-end">
            {!isAuthPage && !isCompleteProfile && !isProfilePage && !isDashboard && !isResumeReviewer && !isJobMatcher && !isAIInterviewer && !isSavedJobs && !isSettings && (
              <>
                <Link
                  href="/login"
                  className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-all duration-200 font-[Manrope]"
                >
                  Login
                </Link>
                <Link
                  href="/sign-up"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.02] font-[Manrope]"
                >
                  Get Started
                </Link>
              </>
            )}

            {isAuthPage && <div className="w-full"></div>}
            {isCompleteProfile && <div className="w-full"></div>}

            {(isDashboard || isResumeReviewer || isJobMatcher || isAIInterviewer || isSavedJobs || isSettings || isProfilePage) && (
              <div className="relative" id="avatar-container">
                <button
                  id="avatar-button"
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center transition-colors hover:from-orange-500 hover:to-pink-500"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsDropdownOpen(prev => !prev)
                  }}
                >
                  <span className="text-white text-sm font-medium">{userInitial}</span>
                </button>
                <AvatarDropdown
                  isOpen={isDropdownOpen}
                  onClose={() => setIsDropdownOpen(false)}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && !isAuthPage && !isCompleteProfile && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
          <nav className="px-4 py-4 space-y-1">
            {isLoggedIn ? (
            <>
              <Link href="/resume-reviewer" onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors font-[Manrope] ${isResumeReviewer ? "text-indigo-600 bg-indigo-600/10" : "text-gray-600 hover:text-indigo-600 hover:bg-gray-50"}`}>
                Resume Reviewer
              </Link>
              <Link href="/ai-interviewer" onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors font-[Manrope] ${isAIInterviewer ? "text-indigo-600 bg-indigo-600/10" : "text-gray-600 hover:text-indigo-600 hover:bg-gray-50"}`}>
                AI Interviewer
              </Link>
              <Link href="/job-matcher" onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors font-[Manrope] ${isJobMatcher ? "text-indigo-600 bg-indigo-600/10" : "text-gray-600 hover:text-indigo-600 hover:bg-gray-50"}`}>
                Job Matcher
              </Link>
            </>
            ) : (
              <>
                <Link href="/how-it-works" onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors font-[Manrope] ${isHowItWorks ? "text-indigo-600 bg-indigo-600/10" : "text-gray-600 hover:text-indigo-600 hover:bg-gray-50"}`}>
                  How It Works
                </Link>
                <Link href="/features" onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors font-[Manrope] ${isFeaturesPage ? "text-indigo-600 bg-indigo-600/10" : "text-gray-600 hover:text-indigo-600 hover:bg-gray-50"}`}>
                  Features
                </Link>
                <Link href="/pricing" onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors font-[Manrope] ${isPricingPage ? "text-indigo-600 bg-indigo-600/10" : "text-gray-600 hover:text-indigo-600 hover:bg-gray-50"}`}>
                  Pricing
                </Link>
              </>
            )}

            {(isDashboard || isResumeReviewer || isJobMatcher || isAIInterviewer || isSavedJobs || isSettings || isProfilePage) && (
              <div className="border-t border-gray-200 pt-4 mt-4">
                <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium transition-colors font-[Manrope] text-gray-600 hover:text-indigo-600 hover:bg-gray-50">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center">
                    <span className="text-white text-sm font-medium">{userInitial}</span>
                  </div>
                  Profile
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}