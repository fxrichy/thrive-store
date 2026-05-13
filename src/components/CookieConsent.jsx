import { useState, useEffect } from 'react'

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('shopthiva_cookie_consent')
    if (!consent) {
      setIsVisible(true)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem('shopthiva_cookie_consent', 'true')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-50">
      <div className="bg-gray-900/95 backdrop-blur-md border border-gray-700 p-5 rounded-xl shadow-2xl">
        <p className="text-gray-300 text-sm mb-4 leading-relaxed">
          We use cookies to enhance your browsing experience and analyze our traffic. 
          By clicking "Accept", you consent to our use of cookies.
        </p>
        <div className="flex gap-3">
          <button
            onClick={acceptCookies}
            className="flex-1 py-2.5 bg-white text-gray-900 font-bold text-xs rounded-lg hover:bg-gray-100 transition-colors"
          >
            Accept
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="flex-1 py-2.5 border border-gray-600 text-gray-400 text-xs font-medium rounded-lg hover:border-gray-400 hover:text-gray-300 transition-colors"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  )
}

export default CookieConsent
