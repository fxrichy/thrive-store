import { Instagram, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer id="contact" className="border-t border-white/10 py-16 px-6"
    >
      <div className="max-w-[1800px] mx-auto"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8"
        >
          {/* Left - Brand & Social */}
          <div className="flex flex-col gap-4"
          >
            <span className="text-xl font-bold tracking-[0.3em] text-white/90"
            >THRIVE BETTER</span>
            <div className="flex gap-4"
            >
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
                 className="text-[11px] tracking-[0.15em] text-white/50 hover:text-white uppercase transition-colors"
              >
                IG
              </a>
              <a href="mailto:hello@thrivebetter.com" 
                 className="text-[11px] tracking-[0.15em] text-white/50 hover:text-white uppercase transition-colors"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Center - Nav */}
          <nav className="flex flex-wrap gap-6"
          >
            <a href="#" className="text-[11px] tracking-[0.15em] text-white/40 hover:text-white/70 uppercase transition-colors"
            >
              Shipping
            </a>
            <a href="#" className="text-[11px] tracking-[0.15em] text-white/40 hover:text-white/70 uppercase transition-colors"
            >
              Returns
            </a>
            <a href="#" className="text-[11px] tracking-[0.15em] text-white/40 hover:text-white/70 uppercase transition-colors"
            >
              Policies
            </a>
            <a href="#" className="text-[11px] tracking-[0.15em] text-white/40 hover:text-white/70 uppercase transition-colors"
            >
              Wallpapers
            </a>
          </nav>

          {/* Right - Currency */}
          <div className="text-[11px] tracking-[0.15em] text-white/40 uppercase"
          >
            [ $USD ]
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-white/5 text-center"
        >
          <p className="text-[10px] tracking-[0.1em] text-white/30"
          >
            © 2026 THRIVE BETTER. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
