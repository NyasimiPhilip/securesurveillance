import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 bg-black/95 backdrop-blur-sm z-50 border-b border-gray-800">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <Image
              src="/Secure surveillance Logo.jpg"
              alt="Secure Surveillance Logo"
              width={120}
              height={60}
              className="h-12 w-auto"
            />
          </div>
          <ul className="hidden md:flex space-x-8 text-sm">
            <li><a href="#home" className="hover:text-[#C51F23] transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-[#C51F23] transition-colors">About Us</a></li>
            <li><a href="#services" className="hover:text-[#C51F23] transition-colors">Services</a></li>
            <li><a href="#benefits" className="hover:text-[#C51F23] transition-colors">Benefits</a></li>
            <li><a href="#contact" className="hover:text-[#C51F23] transition-colors">Contact</a></li>
          </ul>
          <a 
            href="#contact" 
            className="bg-[#C51F23] hover:bg-[#a01a1e] text-white px-6 py-2 rounded-md transition-colors font-medium"
          >
            Request a Quote
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Secure Surveillance Solutions
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Kenya's Top Rated CCTV, Home Automation & Alarm Systems Specialists.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-zinc-900">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-[#C51F23] text-sm font-semibold mb-4 tracking-wider uppercase">About Secure Surveillance</h3>
              <h2 className="text-3xl font-bold mb-6">CCTV Security Surveillance</h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Secure Surveillance is Kenya's premier security surveillance and installation company,
                  servicing clients nationally.
                </p>
                
              </div>
            </div>
            <div>
              <Image
                src="/closeup-of-cctv-camera-on-the-wall.jpeg"
                alt="CCTV Camera"
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="text-[#C51F23] text-sm font-semibold mb-4 tracking-wider uppercase">Solution & Service</h3>
            <h2 className="text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We provide professional CCTV, Home Automation and Alarm System installations, plus electric
              fencing and maintenance services across Kenya.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="bg-zinc-900 p-8 rounded-lg border border-gray-800 hover:border-[#C51F23] transition-all">
              <h4 className="text-xl font-bold mb-4">CCTV Systems</h4>
              <p className="text-gray-400">Security camera systems for comprehensive monitoring.</p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-lg border border-gray-800 hover:border-[#C51F23] transition-all">
              <h4 className="text-xl font-bold mb-4">Home Automation</h4>
              <p className="text-gray-400">Smart home integration: lighting, access, climate and automation.</p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-lg border border-gray-800 hover:border-[#C51F23] transition-all">
              <h4 className="text-xl font-bold mb-4">Electric Fencing</h4>
              <p className="text-gray-400">Perimeter security and protection systems.</p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-lg border border-gray-800 hover:border-[#C51F23] transition-all">
              <h4 className="text-xl font-bold mb-4">Alarm Systems</h4>
              <p className="text-gray-400">Advanced intrusion detection and alerting.</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <a 
              href="#contact" 
              className="inline-block bg-[#C51F23] hover:bg-[#a01a1e] text-white px-8 py-3 rounded-md transition-colors font-medium text-lg"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 px-4 bg-zinc-900">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="text-[#C51F23] text-sm font-semibold mb-4 tracking-wider uppercase">Why you need CCTV</h3>
            <h2 className="text-4xl font-bold mb-4">The Benefits of Having CCTV Systems</h2>
            <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
              As CCTV and security specialists in Kenya, we help businesses reduce risk and improve safety.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            <details className="bg-black p-6 rounded-lg border border-gray-800">
              <summary className="font-semibold cursor-pointer flex justify-between items-center">
                <span>Security systems can reduce your property insurance</span>
                <span className="text-[#C51F23]">+</span>
              </summary>
              <div className="mt-4 text-gray-300">
                Some insurance companies may reduce premiums when a security system is in place, helping protect
                your assets and reduce long-term costs.
              </div>
            </details>

            <details className="bg-black p-6 rounded-lg border border-gray-800">
              <summary className="font-semibold cursor-pointer flex justify-between items-center">
                <span>Can prevent internal and external theft or robbery</span>
                <span className="text-[#C51F23]">+</span>
              </summary>
              <div className="mt-4 text-gray-300">
                Visible security measures and cameras deter intruders and reduce the likelihood of theft or robbery.
              </div>
            </details>

            <details className="bg-black p-6 rounded-lg border border-gray-800">
              <summary className="font-semibold cursor-pointer flex justify-between items-center">
                <span>Customers may be attracted to your establishment</span>
                <span className="text-[#C51F23]">+</span>
              </summary>
              <div className="mt-4 text-gray-300">
                Customers and staff feel more comfortable in well-secured premises, improving trust and footfall.
              </div>
            </details>

            <details className="bg-black p-6 rounded-lg border border-gray-800">
              <summary className="font-semibold cursor-pointer flex justify-between items-center">
                <span>CCTV systems provide added security to your premises</span>
                <span className="text-[#C51F23]">+</span>
              </summary>
              <div className="mt-4 text-gray-300">
                CCTV complements on-site security by providing continuous monitoring and recording of activity.
              </div>
            </details>

            <details className="bg-black p-6 rounded-lg border border-gray-800">
              <summary className="font-semibold cursor-pointer flex justify-between items-center">
                <span>A great way to gather information</span>
                <span className="text-[#C51F23]">+</span>
              </summary>
              <div className="mt-4 text-gray-300">
                Recorded footage is useful for investigations and can provide evidence to assist law enforcement.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
            <p className="text-gray-300">Get in touch with Secure Surveillance for all your security needs</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-zinc-900 p-8 rounded-lg border border-gray-800">
              <h3 className="text-2xl font-bold mb-6">Get a Quote</h3>
              <form className="space-y-4">
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="w-full bg-black border border-gray-700 rounded px-4 py-3 focus:outline-none focus:border-[#C51F23] text-white"
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    placeholder="Your Email" 
                    className="w-full bg-black border border-gray-700 rounded px-4 py-3 focus:outline-none focus:border-[#C51F23] text-white"
                  />
                </div>
                <div>
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    className="w-full bg-black border border-gray-700 rounded px-4 py-3 focus:outline-none focus:border-[#C51F23] text-white"
                  />
                </div>
                <div>
                  <textarea 
                    placeholder="Your Message" 
                    rows={4}
                    className="w-full bg-black border border-gray-700 rounded px-4 py-3 focus:outline-none focus:border-[#C51F23] text-white"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-[#C51F23] hover:bg-[#a01a1e] text-white px-6 py-3 rounded-md transition-colors font-medium"
                >
                  Send Message
                </button>
              </form>
            </div>

            <div className="space-y-6">
              <div className="bg-zinc-900 p-6 rounded-lg border border-gray-800">
                <h4 className="text-xl font-bold mb-3 text-[#C51F23]">Head Office</h4>
                <p className="text-gray-300">
                  Email: <a href="mailto:securesurveillance2021@gmail.com" className="hover:text-[#C51F23]">securesurveillance2021@gmail.com</a>
                </p>
              </div>

              <div className="bg-zinc-900 p-6 rounded-lg border border-gray-800">
                <h4 className="text-xl font-bold mb-3">Business Hours</h4>
                <p className="text-gray-300">Monday - Friday: 8:00 AM - 5:00 PM</p>
                <p className="text-gray-300">24/7 Emergency Support Available</p>
              </div>

              <div className="bg-zinc-900 p-6 rounded-lg border border-gray-800">
                <h4 className="text-xl font-bold mb-3">Our Commitment</h4>
                <p className="text-gray-300 leading-relaxed">
                  We provide comprehensive security solutions tailored to your specific needs. 
                  Our team of experts is dedicated to ensuring your premises are protected 24/7.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900 py-12 px-4 border-t border-gray-800">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-lg font-bold mb-4 text-[#C51F23]">About</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-white transition-colors">Home Page</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Our Services</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4 text-[#C51F23]">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#services" className="hover:text-white transition-colors">CCTV Systems</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Home Automation</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Electric Fencing</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Alarm Systems</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4 text-[#C51F23]">Follow Us</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="https://web.facebook.com/seculance/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook</a></li>
                <li><a href="https://www.instagram.com/secure_surveillance/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>Copyright {new Date().getFullYear()} © All rights Reserved. Secure Surveillance</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
