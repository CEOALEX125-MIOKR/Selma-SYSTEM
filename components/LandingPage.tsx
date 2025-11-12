import React from 'react';
import Logo from './Logo';

interface LandingPageProps {
  onLogin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  return (
    <div className="bg-gray-900 min-h-screen text-gray-100 font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-gray-900/50 backdrop-blur-md z-10 border-b border-gray-800">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <Logo className="w-8 h-8" />
            <h1 className="ml-3 text-2xl font-bold text-white tracking-wider">Selma+</h1>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-300 hover:text-white transition">Features</a>
            <a href="#pricing" className="text-gray-300 hover:text-white transition">Pricing</a>
            <a href="#" className="text-gray-300 hover:text-white transition">About</a>
          </div>
          <button 
            onClick={onLogin} 
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition"
          >
            Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-20">
        <section className="relative h-[calc(100vh-5rem)] flex items-center justify-center text-center px-6 overflow-hidden">
          <div className="absolute inset-0 bg-gray-900 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,197,94,0.15),rgba(255,255,255,0))]"></div>
          <div className="z-10">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-4">
              Stay present with the patient.
            </h1>
            <h2 className="text-5xl md:text-7xl font-extrabold text-green-400 leading-tight mb-6">
              We will handle the rest.
            </h2>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-10">
              Selma+ automates your journaling, scheduling, and analysis, so you can focus on what truly matters: delivering exceptional patient care.
            </p>
            <button 
              onClick={onLogin} 
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-10 rounded-lg text-lg transition transform hover:scale-105"
            >
              Explore the Demo
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-gray-900/70 backdrop-blur-sm">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold text-white mb-2">The Future of Physiotherapy is Here</h2>
                <p className="text-gray-400 text-lg mb-12">An intelligent platform designed for modern clinicians.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Feature Card 1 */}
                    <div className="bg-gray-800/50 p-8 rounded-lg border border-green-500/50 transition-all duration-300 transform hover:-translate-y-2 shadow-lg shadow-green-600/10">
                        <div className="text-4xl text-green-400 mb-4"><i className="fas fa-robot"></i></div>
                        <h3 className="text-2xl font-bold text-white mb-3">AI-Powered Journaling</h3>
                        <p className="text-gray-400">
                            Dictate your findings during patient conversations. Our AI transcribes and structures your physiotherapist examination document in real-time. No typing needed.
                        </p>
                    </div>
                    {/* Feature Card 2 */}
                    <div className="bg-gray-800/50 p-8 rounded-lg border border-gray-700/50 hover:border-green-500/50 transition-all duration-300 transform hover:-translate-y-2">
                        <div className="text-4xl text-green-400 mb-4"><i className="fas fa-chart-line"></i></div>
                        <h3 className="text-2xl font-bold text-white mb-3">Data-Driven Insights</h3>
                        <p className="text-gray-400">
                           Visualize patient progress and clinic performance with an intuitive dashboard. Make informed decisions, faster.
                        </p>
                    </div>
                    {/* Feature Card 3 */}
                    <div className="bg-gray-800/50 p-8 rounded-lg border border-gray-700/50 hover:border-green-500/50 transition-all duration-300 transform hover:-translate-y-2">
                        <div className="text-4xl text-green-400 mb-4"><i className="fas fa-calendar-check"></i></div>
                        <h3 className="text-2xl font-bold text-white mb-3">AI-Secretary</h3>
                        <p className="text-gray-400">
                            Your personal AI-Secretary optimizes your schedule, handles bookings, reduces no-shows with smart reminders, and simplifies the entire process.
                        </p>
                    </div>
                </div>
            </div>
        </section>
        
        {/* Demo Section */}
        <section className="py-20 bg-[#F7F7F7]">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-12">See Selma+ in Action</h2>
            <div className="max-w-4xl mx-auto">
              <div className="aspect-video bg-[#121212] rounded-2xl flex flex-col items-center justify-center p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,200,200,0.1),transparent_70%)]"></div>

                {/* Mock UI from the video */}
                <div className="bg-[#E9E9E9] text-gray-800 rounded-2xl px-6 py-5 md:px-8 md:py-6 shadow-xl w-full max-w-3xl flex items-center justify-between z-10">
                  <p className="text-base md:text-lg lg:text-xl text-left leading-relaxed">
                    "Mark Kathrine as done for the day, send her the bill on her email, and schedule a meeting with her again next week, Thursday at 10 am."
                  </p>
                  <div className="flex items-center space-x-1.5 ml-6">
                    <span className="w-1.5 h-3 bg-gray-500 rounded-full animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite]" style={{ animationDelay: '0.3s' }}></span>
                    <span className="w-1.5 h-6 bg-gray-500 rounded-full animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite]"></span>
                    <span className="w-1.5 h-4 bg-gray-500 rounded-full animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite]" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-1.5 h-3 bg-gray-500 rounded-full animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite]" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Patient Briefing Section */}
        <section className="py-24 bg-[#F9F9F9]">
          <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-center gap-16">
            {/* Left Column: Visual Mockup */}
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-end">
              <div className="w-full max-w-md bg-[#1C1C1C] rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                {/* Grainy texture overlay */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuOCIgbnVtT2N0YXZlcz0iMyIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjxmZURpZmZ1c2VMaWdodGluZyBzdXJmYWNlU2NhbGU9IjEwIiBsaWdodGluZ0NvbG9yPSIjZmZmZmZmIiBkaWZmdXNlQ29uc3RhbnQ9IjEiPjxmZURpc3RhbnRMaWdodCBhemltdXRoPSIyMzUiIGVsZXZhdGlvbj0iNzUiLz48L2ZlRGlmZnVzZExpZ2h0aW5nPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNub2lzZSkiIG9wYWNpdHk9IjAuMTUiLz48L3N2Zz4=')] opacity-30"></div>
                {/* Reddish glow */}
                <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-red-500/10 rounded-full blur-3xl"></div>
                
                <div className="space-y-4 relative z-10">
                  {/* Card 1 */}
                  <div className="bg-white rounded-2xl p-4 shadow-md flex items-center space-x-4">
                    <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-sm text-gray-800">Selma+</p>
                      <p className="font-semibold text-lg text-gray-900">Your patient briefings</p>
                      <p className="text-sm text-gray-500">2 patients briefed and ready</p>
                    </div>
                  </div>
                  
                  {/* Card 2 */}
                  <div className="bg-white rounded-2xl p-5 shadow-md text-gray-800">
                    <h3 className="text-xl font-bold">Consultation with John Doe</h3>
                    <p className="text-sm text-gray-600 mt-1">09:00 AM • Lower Back Pain - Follow-up</p>
                    <hr className="my-3 border-gray-200" />
                    
                    <h4 className="text-xs font-bold uppercase text-gray-400 tracking-wider">Key Points</h4>
                    <p className="text-xs text-gray-500 mt-1">July 28 - Last Session</p>
                    
                    <ul className="mt-3 space-y-2 text-sm text-gray-700">
                      <li className="flex items-start">
                        <span className="mr-2 mt-1 block w-1.5 h-1.5 bg-red-400 rounded-full flex-shrink-0"></span>
                        <span>Reports significant reduction in morning stiffness.</span>
                      </li>
                        <li className="flex items-start">
                        <span className="mr-2 mt-1 block w-1.5 h-1.5 bg-red-400 rounded-full flex-shrink-0"></span>
                        <span>Patient concerned about returning to running too soon.</span>
                      </li>
                        <li className="flex items-start">
                        <span className="mr-2 mt-1 block w-1.5 h-1.5 bg-red-400 rounded-full flex-shrink-0"></span>
                        <span>Progressing well with core strengthening exercises.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Text Content */}
            <div className="lg:w-1/2 w-full text-center lg:text-left mt-12 lg:mt-0">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">Walk into consultations prepared</h2>
              <p className="text-xl text-gray-600 italic mt-4">"Brief me on my next patient."</p>
              <ul className="mt-8 space-y-4 text-lg text-gray-700">
                <li className="flex items-center justify-center lg:justify-start">
                  <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span>Automatic pre-consultation briefings.</span>
                </li>
                <li className="flex items-center justify-center lg:justify-start">
                  <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span>Synthesizes patient history and progress notes.</span>
                </li>
                <li className="flex items-center justify-center lg:justify-start">
                  <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  <span>No manual chart digging needed.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Just Ask Section */}
        <section className="py-24 bg-[#F9F9F9]">
            <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-center gap-16">
                 {/* Left Column: Text Content */}
                <div className="lg:w-1/2 w-full text-center lg:text-left">
                    <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">Just ask Selma+</h2>
                    <p className="text-xl text-gray-600 italic mt-4">Help me with...</p>
                    <ul className="mt-8 space-y-4 text-lg text-gray-700">
                        <li className="flex items-center justify-center lg:justify-start">
                            <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            <span>Just describe what you need.</span>
                        </li>
                        <li className="flex items-center justify-center lg:justify-start">
                            <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            <span>Research medical guidelines or draft communications.</span>
                        </li>
                        <li className="flex items-center justify-center lg:justify-start">
                            <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            <span>No rigid workflows — just conversation.</span>
                        </li>
                    </ul>
                </div>

                {/* Right Column: Visual Mockup */}
                <div className="lg:w-1/2 w-full flex justify-center lg:justify-start mt-12 lg:mt-0">
                    <div className="relative w-full max-w-md h-96">
                        <div className="absolute inset-0 bg-[#2D2D2D] rounded-2xl transform -rotate-3 transition-transform duration-300"></div>
                        <div className="absolute inset-0 bg-[#1C1C1C] rounded-2xl shadow-2xl p-6 flex flex-col justify-between">
                             {/* Grainy texture overlay */}
                            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuOCIgbnVtT2N0YXZlcz0iMyIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjxmZURpZmZ1c2VMaWdodGluZyBzdXJmYWNlU2NhbGU9IjEwIiBsaWdodGluZ0NvbG9yPSIjZmZmZmZmIiBkaWZmdXNlQ29uc3RhbnQ9IjEiPjxmZURpc3RhbnRMaWdodCBhemltdXRoPSIyMzUiIGVsZXZhdGlvbj0iNzUiLz48L2ZlRGlmZnVzZExpZ2h0aW5nPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNub2lzZSkiIG9wYWNpdHk9IjAuMTUiLz48L3N2Zz4=')] opacity-30"></div>
                            {/* Reddish glow */}
                            <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-red-500/10 rounded-full blur-3xl"></div>
                            
                            <div className="relative z-10">
                                {/* Chat Bubble */}
                                <div className="bg-white text-gray-800 rounded-xl p-4 shadow-lg">
                                    <p>Can you notify my patient Erik that he can come 30 minutes earlier?</p>
                                </div>
                            </div>
                            
                            <div className="relative z-10 mt-4">
                                {/* Input Area */}
                                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-3 flex items-center justify-between shadow-inner-lg">
                                    <div className="flex items-center gap-2">
                                        <button className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 transition">
                                            <i className="fas fa-plus text-gray-600"></i>
                                        </button>
                                        <div className="hidden sm:flex items-center gap-2 bg-gray-200 rounded-full px-3 py-1 text-sm text-gray-700">
                                            <i className="fas fa-wrench text-xs"></i>
                                            <span>Tools</span>
                                        </div>
                                         <div className="hidden sm:flex items-center gap-2 bg-gray-200 rounded-full px-3 py-1 text-sm text-gray-700">
                                            <i className="fas fa-database text-xs"></i>
                                            <span>Database</span>
                                        </div>
                                    </div>
                                    <button className="w-9 h-9 flex items-center justify-center bg-gray-800 rounded-full text-white hover:bg-black transition transform hover:scale-110">
                                        <i className="fas fa-arrow-up"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Integrations Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">Integrates with</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-20">
              Native integrations with Corti, Gmail, FHIR, Pubmed, and more
            </p>
    
            <div className="relative h-[300px] md:h-[350px] w-full max-w-5xl mx-auto hidden md:block">
              {/* Central Logo */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="w-24 h-24 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <Logo className="w-16 h-16 !bg-transparent" />
                  </div>
              </div>
    
              {/* --- Lines --- */}
              {/* Corti Line */}
              <div className="absolute top-[22%] left-[20%] w-[18%] h-[28%] border-l-2 border-b-2 border-dashed border-gray-300 rounded-bl-3xl z-0"></div>
              {/* FHIR Line */}
              <div className="absolute top-1/2 left-[10.5rem] w-[calc(50%-12.5rem)] border-t-2 border-dashed border-gray-300 z-0"></div>
              {/* +15 more Line */}
              <div className="absolute bottom-[22%] left-[20%] w-[18%] h-[28%] border-l-2 border-t-2 border-dashed border-gray-300 rounded-tl-3xl z-0"></div>
              {/* Gmail Line */}
              <div className="absolute top-[22%] right-[20%] w-[18%] h-[28%] border-r-2 border-b-2 border-dashed border-gray-300 rounded-br-3xl z-0"></div>
               {/* Pubmed Line */}
              <div className="absolute top-1/2 right-[10.5rem] w-[calc(50%-12.5rem)] border-t-2 border-dashed border-gray-300 z-0"></div>

              {/* --- Icons --- */}
              <div className="absolute top-[15%] left-[10%] -translate-x-1/2 -translate-y-1/2">
                 <div className="w-20 h-20 bg-white rounded-2xl shadow-md flex items-center justify-center">
                    <i className="fas fa-brain text-4xl text-gray-700"></i>
                 </div>
              </div>
              
              <div className="absolute top-1/2 left-0 -translate-y-1/2">
                 <div className="w-20 h-20 bg-white rounded-2xl shadow-md flex items-center justify-center font-bold text-2xl text-orange-500 p-2">
                    FHIR
                 </div>
              </div>
              
              <div className="absolute bottom-[15%] left-[10%] -translate-x-1/2 translate-y-1/2">
                 <div className="w-20 h-20 bg-white rounded-2xl shadow-md flex items-center justify-center text-center p-2">
                    <p className="font-semibold text-gray-700 leading-tight">+15 more integrations</p>
                 </div>
              </div>
              
              <div className="absolute top-[15%] right-[10%] translate-x-1/2 -translate-y-1/2">
                 <div className="w-20 h-20 bg-white rounded-2xl shadow-md flex items-center justify-center p-3">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" alt="Gmail" className="w-full h-full object-contain" />
                 </div>
              </div>
              
              <div className="absolute top-1/2 right-0 -translate-y-1/2">
                 <div className="w-20 h-20 bg-white rounded-2xl shadow-md flex items-center justify-center">
                     <i className="fas fa-book-medical text-4xl text-blue-500"></i>
                 </div>
              </div>
            </div>

            {/* Mobile View */}
            <div className="md:hidden grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl shadow-md p-4 flex items-center justify-center flex-col gap-2"> <i className="fas fa-brain text-3xl text-gray-700"></i> <span className="font-semibold text-gray-800">Corti</span></div>
              <div className="bg-white rounded-2xl shadow-md p-4 flex items-center justify-center flex-col gap-2"> <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" alt="Gmail" className="w-8 h-8 object-contain" /> <span className="font-semibold text-gray-800">Gmail</span></div>
              <div className="bg-white rounded-2xl shadow-md p-4 flex items-center justify-center flex-col gap-2 font-bold text-xl text-orange-500">FHIR</div>
              <div className="bg-white rounded-2xl shadow-md p-4 flex items-center justify-center flex-col gap-2"> <i className="fas fa-book-medical text-3xl text-blue-500"></i> <span className="font-semibold text-gray-800">Pubmed</span></div>
              <div className="bg-white rounded-2xl shadow-md p-4 flex items-center justify-center text-center col-span-2"> <p className="font-semibold text-gray-700 leading-tight">+15 more integrations</p></div>
            </div>
    
            {/* Bottom Benefits */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 mt-20 text-gray-700">
                <div className="flex items-center gap-3">
                    <i className="fas fa-sync-alt text-2xl"></i>
                    <span className="font-semibold">Seamless Integration</span>
                </div>
                <div className="flex items-center gap-3">
                    <i className="far fa-clock text-2xl"></i>
                    <span className="font-semibold">Real-time Connection</span>
                </div>
                <div className="flex items-center gap-3">
                    <i className="fas fa-sliders-h text-2xl"></i>
                    <span className="font-semibold">Built for your workflows</span>
                </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-gray-900">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold text-white mb-2">Flexible Pricing for Every Clinic</h2>
                <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">Choose the plan that's right for you. Simple, transparent, and powerful.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    
                    {/* Plan 1: Free Trial */}
                    <div className="bg-gray-800/50 p-8 rounded-lg border border-gray-700/50 flex flex-col hover:border-green-500/50 transition-all duration-300 transform hover:-translate-y-2">
                        <h3 className="text-2xl font-bold text-white mb-2">Free Trial</h3>
                        <p className="text-gray-400 mb-6 flex-1">Explore the core features and see Selma+ in action.</p>
                        <p className="text-5xl font-bold text-white my-4">Free</p>
                        <button onClick={onLogin} className="w-full mt-8 bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition">
                            Explore Demo
                        </button>
                    </div>
                    
                    {/* Plan 2: Small Clinic */}
                    <div className="bg-gray-800 p-8 rounded-lg border-2 border-green-500 flex flex-col shadow-2xl shadow-green-600/20 transform scale-105">
                        <h3 className="text-2xl font-bold text-green-400 mb-2">Small Clinic</h3>
                        <p className="text-gray-300 mb-6 flex-1">Perfect for growing practices with 1-5 therapists.</p>
                        <p className="text-5xl font-bold text-white my-4">899<span className="text-xl align-baseline ml-1">DKK</span></p>
                        <p className="text-gray-400 -mt-4 mb-6">per month</p>
                        <ul className="text-gray-300 space-y-3 text-left mb-8 text-sm">
                            <li className="flex items-center"><i className="fas fa-check-circle text-green-400 mr-3"></i> Full Booking System</li>
                            <li className="flex items-center"><i className="fas fa-check-circle text-green-400 mr-3"></i> Selma+ AI Integration</li>
                            <li className="flex items-center"><i className="fas fa-check-circle text-green-400 mr-3"></i> AI Journaling & Summaries</li>
                            <li className="flex items-center"><i className="fas fa-check-circle text-green-400 mr-3"></i> Up to 5 user accounts</li>
                        </ul>
                        <button className="w-full mt-auto bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition">
                            Get Started
                        </button>
                    </div>

                    {/* Plan 3: Large Clinic */}
                    <div className="bg-gray-800/50 p-8 rounded-lg border border-gray-700/50 flex flex-col hover:border-green-500/50 transition-all duration-300 transform hover:-translate-y-2">
                        <h3 className="text-2xl font-bold text-white mb-2">Large Clinic</h3>
                        <p className="text-gray-400 mb-6 flex-1">For established clinics with more than 5 therapists.</p>
                        <p className="text-5xl font-bold text-white my-4">1299<span className="text-xl align-baseline ml-1">DKK</span></p>
                        <p className="text-gray-400 -mt-4 mb-6">per month</p>
                         <ul className="text-gray-300 space-y-3 text-left mb-8 text-sm">
                            <li className="flex items-center"><i className="fas fa-check-circle text-green-400 mr-3"></i> Everything in Small Clinic</li>
                            <li className="flex items-center"><i className="fas fa-check-circle text-green-400 mr-3"></i> Unlimited user accounts</li>
                            <li className="flex items-center"><i className="fas fa-check-circle text-green-400 mr-3"></i> Priority Support</li>
                        </ul>
                        <button className="w-full mt-auto bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition">
                            Contact Sales
                        </button>
                    </div>
                </div>
            </div>
        </section>


        {/* Time-Saving Section */}
        <section className="py-24 bg-gray-900 relative">
          <div className="absolute inset-0 bg-gray-900 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.1),rgba(255,255,255,0))]"></div>
          <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
              Save <span className="text-green-400">6 hours+</span> every week
            </h2>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-10">
              Reduce administrative overhead and reclaim your time for patient care. Selma+ automates the tedious tasks, so you can focus on what you do best.
            </p>
            <button
              onClick={onLogin}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-10 rounded-lg text-lg transition transform hover:scale-105"
            >
              Start Saving Time Now
            </button>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="container mx-auto px-6 py-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Selma+. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;