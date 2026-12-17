"use client";

import React, { useState } from "react";
import { usePageLoader } from "@/context/LoadingContext";

export default function ContactUs() {
  const { startLoading, stopLoading } = usePageLoader();
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startLoading("Sending Message...");
    setTimeout(() => {
      stopLoading();
      setSubmitted(true);
    }, 900);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[614px] min-h-[400px] flex items-center justify-center -mt-[72px] mb-stack-lg">
        <div className="absolute inset-0 z-0 bg-[#4A0F1A]">
          <div 
            className="bg-cover bg-center w-full h-full opacity-40 mix-blend-luminosity" 
            style={{ backgroundImage: "url('/reach_us.png')" }}
          ></div>
          {/* Dark Overlay instead of light gradient */}
          <div className="absolute inset-0 bg-[rgba(25,8,8,0.35)] pointer-events-none"></div>
          {/* Bottom fade to match page background */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f3e7d3] to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-[800px] mx-auto mt-24">
          <div className="flex flex-col items-center mb-6 w-full">
            <span className="text-[#CDAA63] font-label-md tracking-[0.2em] uppercase text-[12px] md:text-[13px] mb-3" style={{ textShadow: '0 2px 14px rgba(0,0,0,0.7)' }}>Reach Us</span>
            <div className="h-px w-32 bg-[rgba(205,170,99,0.35)]"></div>
          </div>
          <h1 className="font-display-lg text-[48px] md:text-[72px] leading-[1.05] font-bold text-[#F4E7D3] mb-6 animate-fade-in-up" style={{ textShadow: '0 2px 16px rgba(0,0,0,0.8)' }}>
            Get in Touch
          </h1>
          <p className="font-body-lg text-[#F4E7D3] font-medium max-w-2xl mx-auto animate-smooth-render" style={{ textShadow: '0 2px 16px rgba(0,0,0,0.85)' }}>
            We would love to hear from you. Whether you have a question, need prayer, or want to get involved, our doors and inboxes are always open.
          </p>
        </div>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full pb-16 md:pb-24">
        
        {/* Contact Form (Left Span 7) */}
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-6 md:p-8 border border-warm-brown shadow-sm relative overflow-hidden reveal-on-scroll">
          {/* Subtle texture/accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container rounded-bl-full opacity-30 -z-10"></div>
          
          <h2 className="font-headline-md text-primary-container mb-6">Send a Message</h2>
          
          {submitted ? (
            <div className="p-8 rounded-xl bg-secondary-container/60 border border-[#CDAA63]/40 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-primary-container text-[#F4E7D3] flex items-center justify-center">
                <span className="material-symbols-outlined">done</span>
              </div>
              <h3 className="font-headline-sm text-primary-container">Message Received</h3>
              <p className="font-body-md text-on-surface-variant max-w-md mx-auto">
                Thank you for reaching out. We have received your message and our pastoral team will connect with you soon. Grace and peace be with you.
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2.5 rounded-full bg-primary-container text-[#F4E7D3] font-label-md text-sm hover:opacity-90 transition-opacity"
              >
                Send Another Message
              </button>
            </div>
          ) : (
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-label-md text-on-surface-variant mb-2" htmlFor="firstName">First Name</label>
                <input 
                  className="w-full bg-background border border-warm-brown rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container transition-colors" 
                  id="firstName" 
                  placeholder="Jane" 
                  type="text" 
                />
              </div>
              <div>
                <label className="block font-label-md text-on-surface-variant mb-2" htmlFor="lastName">Last Name</label>
                <input 
                  className="w-full bg-background border border-warm-brown rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container transition-colors" 
                  id="lastName" 
                  placeholder="Doe" 
                  type="text" 
                />
              </div>
            </div>
            
            <div>
              <label className="block font-label-md text-on-surface-variant mb-2" htmlFor="email">Email Address</label>
              <input 
                className="w-full bg-background border border-warm-brown rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container transition-colors" 
                id="email" 
                placeholder="jane@example.com" 
                type="email" 
              />
            </div>
            
            <div>
              <label className="block font-label-md text-on-surface-variant mb-2" htmlFor="subject">Subject</label>
              <select 
                className="w-full bg-background border border-warm-brown rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container transition-colors appearance-none text-on-surface" 
                id="subject"
              >
                <option>General Inquiry</option>
                <option>Prayer Request</option>
                <option>Membership</option>
                <option>Events</option>
              </select>
            </div>
            
            <div>
              <label className="block font-label-md text-on-surface-variant mb-2" htmlFor="message">Message</label>
              <textarea 
                className="w-full bg-background border border-warm-brown rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container transition-colors resize-none" 
                id="message" 
                placeholder="How can we help you today?" 
                rows={5}
              ></textarea>
            </div>
            
            <button 
              className="w-full md:w-auto bg-primary-container text-on-primary px-8 py-3 rounded-lg font-label-md hover:bg-primary transition-colors shadow-ambient flex items-center justify-center gap-2" 
              type="submit"
            >
              <span>Send Message</span>
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </form>
          )}
        </div>

        {/* Info & Map (Right Span 5) */}
        <div className="lg:col-span-5 flex flex-col gap-gutter">
          
          {/* Contact Details Card */}
          <div className="bg-secondary-container rounded-xl p-6 md:p-8 flex-grow shadow-sm reveal-on-scroll">
            <h3 className="font-headline-sm text-primary-container mb-6">Contact Details</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="bg-surface-container-lowest p-2 rounded-lg text-primary-container shrink-0">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <p className="font-label-md text-on-surface mb-1">Visit Us</p>
                  <p className="font-body-md text-on-surface-variant">
                    Ingraham Methodist Church<br/>
                    MFF2+JVG, Hapur Rd, Sector 11, Raj Kunj,<br/>
                    Raj Nagar, Ghaziabad, Uttar Pradesh 201002
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-surface-container-lowest p-2 rounded-lg text-primary-container shrink-0">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <p className="font-label-md text-on-surface mb-1">Call Us</p>
                  <p className="font-body-md text-on-surface-variant">(555) 123-4567</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-surface-container-lowest p-2 rounded-lg text-primary-container shrink-0">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <p className="font-label-md text-on-surface mb-1">Email</p>
                  <p className="font-body-md text-on-surface-variant">hello@ingrahammethodist.org</p>
                </div>
              </li>
            </ul>
            
            <div className="mt-8 pt-6 border-t border-warm-brown">
              <h4 className="font-label-md text-on-surface mb-4">Office Hours</h4>
              <div className="space-y-2 text-on-surface-variant font-body-md">
                <div className="flex justify-between">
                  <span>Mon - Thu</span>
                  <span>9:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Friday</span>
                  <span>9:00 AM - 12:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>8:00 AM - 1:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map Embed */}
          <div className="h-64 md:h-80 bg-surface-container-highest rounded-xl overflow-hidden relative shadow-sm border border-warm-brown flex items-center justify-center reveal-on-scroll">
            <iframe 
              src="https://maps.google.com/maps?q=Ingraham%20Methodist%20Church,%20Ghaziabad&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          
        </div>
      </div>

      {/* ==========================================
          SUPPORT OUR MISSION (MERGED GIVING SECTION)
         ========================================== */}
      <section
        id="support-our-mission"
        className="scroll-mt-24 pt-16 md:pt-20 border-t border-warm-brown/30 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto reveal-on-scroll"
      >
        <div className="text-center max-w-2xl mx-auto mb-stack-lg">
          <span className="font-label-md tracking-[0.2em] uppercase text-[12px] text-[#7A451A] font-bold block mb-2">
            Generosity &amp; Stewardship
          </span>
          <h2 className="font-display-md text-[36px] md:text-[48px] leading-[1.1] font-bold text-primary-container mb-4">
            Support Our Mission
          </h2>
          <p className="font-body-md text-on-surface-variant mb-4">
            Your generosity enables us to serve our community, maintain our historic sanctuary, and spread love and grace. Join us in making a lasting impact.
          </p>
          <div className="inline-flex items-center gap-2 text-xs font-label-md text-on-surface-variant bg-secondary-container/60 border border-warm-brown/30 px-4 py-1.5 rounded-full">
            <span className="material-symbols-outlined text-[16px] text-primary-container">lock</span>
            <span>Secure &amp; Encrypted Giving</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Primary: Online Giving */}
          <div className="md:col-span-8 bg-secondary-container rounded-[24px] p-stack-md flex flex-col justify-between shadow-ambient transition-transform hover:-translate-y-1 duration-300">
            <div className="space-y-4 mb-stack-md">
              <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary">
                <span className="material-symbols-outlined">credit_card</span>
              </div>
              <h3 className="font-headline-sm text-primary-container">Give Online</h3>
              <p className="font-body-md text-on-secondary-container">
                The most convenient way to support our ministries. Make a one-time gift or set up recurring donations securely through our online portal.
              </p>
            </div>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                startLoading("Connecting to Giving Portal...");
                setTimeout(() => {
                  stopLoading();
                  alert("Thank you! You are being redirected to the secure giving portal.");
                }, 1200);
              }}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <button className="py-2 border border-primary-container/20 rounded-lg text-primary-container hover:bg-primary-container hover:text-on-primary transition-colors font-label-md active:scale-95" type="button">$25</button>
                <button className="py-2 border border-primary-container/20 rounded-lg text-primary-container hover:bg-primary-container hover:text-on-primary transition-colors font-label-md active:scale-95" type="button">$50</button>
                <button className="py-2 bg-primary-container text-on-primary rounded-lg font-label-md shadow-ambient active:scale-95" type="button">$100</button>
                <button className="py-2 border border-primary-container/20 rounded-lg text-primary-container hover:bg-primary-container hover:text-on-primary transition-colors font-label-md active:scale-95" type="button">Other</button>
              </div>
              <button className="w-full bg-primary-container text-on-primary py-3 rounded-lg font-label-md hover:opacity-90 transition-opacity active:scale-[0.98] cursor-pointer" type="submit">
                Continue to Secure Payment
              </button>
            </form>
          </div>

          {/* Secondary Options Stack */}
          <div className="md:col-span-4 flex flex-col gap-gutter">
            {/* Bank Transfer */}
            <div className="flex-1 bg-surface rounded-[24px] p-stack-md border border-warm-brown/30 flex flex-col justify-center">
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-surface-variant rounded-lg text-primary-container">
                  <span className="material-symbols-outlined">account_balance</span>
                </div>
                <div>
                  <h3 className="font-label-md text-primary-container mb-1">Bank Transfer</h3>
                  <p className="font-caption text-on-surface-variant mb-4">Direct ACH transfers with lower processing fees, ensuring more of your gift goes to ministry.</p>
                  <a className="font-label-md text-primary-container underline hover:opacity-80" href="#support-our-mission">View Instructions</a>
                </div>
              </div>
            </div>
            {/* In Person */}
            <div className="flex-1 bg-surface rounded-[24px] p-stack-md border border-warm-brown/30 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <span className="material-symbols-outlined text-[64px]">church</span>
              </div>
              <div className="relative z-10 flex items-start space-x-4">
                <div className="p-2 bg-surface-variant rounded-lg text-primary-container">
                  <span className="material-symbols-outlined">volunteer_activism</span>
                </div>
                <div>
                  <h3 className="font-label-md text-primary-container mb-1">In Person</h3>
                  <p className="font-caption text-on-surface-variant mb-4">Place your gift in the offering plates during any of our Sunday worship services.</p>
                  <span className="font-caption text-outline italic">Envelopes available in pews.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Giving FAQ Section */}
      <section className="bg-surface-container-low pt-stack-lg pb-24 md:pb-32 px-margin-mobile md:px-margin-desktop mt-stack-lg reveal-on-scroll">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-stack-md">
            <h2 className="font-headline-sm text-primary-container">Giving FAQ</h2>
          </div>
          <div className="space-y-4">
            {/* FAQ Item 1 */}
            <div
              className="bg-surface rounded-xl border border-warm-brown/30 p-6 cursor-pointer hover:bg-surface-bright transition-colors"
              onClick={() => toggleFaq(1)}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-label-md text-on-surface">Is my online giving secure?</h3>
                <span className="material-symbols-outlined text-outline">
                  {openFaq === 1 ? 'expand_less' : 'expand_more'}
                </span>
              </div>
              {openFaq === 1 && (
                <div className="mt-4 font-body-md text-on-surface-variant">
                  Yes, we use industry-standard encryption and partner with leading payment processors to ensure your financial information is kept completely secure and private.
                </div>
              )}
            </div>

            {/* FAQ Item 2 */}
            <div
              className="bg-surface rounded-xl border border-warm-brown/30 p-6 cursor-pointer hover:bg-surface-bright transition-colors"
              onClick={() => toggleFaq(2)}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-label-md text-on-surface">Can I set up recurring donations?</h3>
                <span className="material-symbols-outlined text-outline">
                  {openFaq === 2 ? 'expand_less' : 'expand_more'}
                </span>
              </div>
              {openFaq === 2 && (
                <div className="mt-4 font-body-md text-on-surface-variant">
                  Yes, you can easily set up recurring weekly or monthly donations through our secure payment portal.
                </div>
              )}
            </div>

            {/* FAQ Item 3 */}
            <div
              className="bg-surface rounded-xl border border-warm-brown/30 p-6 cursor-pointer hover:bg-surface-bright transition-colors"
              onClick={() => toggleFaq(3)}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-label-md text-on-surface">Are my donations tax-deductible?</h3>
                <span className="material-symbols-outlined text-outline">
                  {openFaq === 3 ? 'expand_less' : 'expand_more'}
                </span>
              </div>
              {openFaq === 3 && (
                <div className="mt-4 font-body-md text-on-surface-variant">
                  Yes, all donations are tax-deductible to the extent allowed by law. You will receive an annual statement of your giving for tax purposes.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
