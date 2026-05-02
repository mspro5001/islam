import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [view, setView] = useState('landing'); 
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const TopNav = () => (
    <div className="absolute top-0 w-full z-50 p-6 flex justify-between items-center max-w-7xl mx-auto left-0 right-0">
      <div className="font-bold text-2xl tracking-widest text-indigo-400 cursor-pointer" onClick={() => setView('landing')}>
        APP<span className="text-white">ENGINE</span>
      </div>
      <div className="flex space-x-6 text-sm font-semibold">
        <button onClick={() => setView('landing')} className={`hover:text-indigo-400 transition ${view === 'landing' ? 'text-indigo-400' : 'text-slate-300'}`}>Home</button>
        <button onClick={() => setView('dashboard')} className={`hover:text-amber-400 transition ${view === 'dashboard' ? 'text-amber-400' : 'text-slate-300'}`}>Create App</button>
        <button onClick={() => setView('myapps')} className={`hover:text-fuchsia-400 transition ${view === 'myapps' ? 'text-fuchsia-400' : 'text-slate-300'}`}>My Apps</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center relative overflow-hidden font-sans">
      <TopNav />
      
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-24 right-10 z-[100] px-6 py-4 rounded-2xl shadow-2xl animate-fade-in border flex items-center space-x-3 ${toast.type === 'success' ? 'bg-green-500/10 border-green-400/50 text-green-300 backdrop-blur-md' : 'bg-red-500/10 border-red-400/50 text-red-300 backdrop-blur-md'}`}>
          {toast.type === 'success' ? (
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"></path></svg>
          ) : (
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"></path></svg>
          )}
          <span className="font-bold">{toast.message}</span>
        </div>
      )}

      {/* Global Background Ambience */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-fuchsia-600/20 blur-[120px] pointer-events-none"></div>
      
      {view === 'landing' && <LandingPage onStart={() => setView('dashboard')} />}
      {view === 'dashboard' && <Dashboard onBack={() => setView('landing')} showToast={showToast} />}
      {view === 'myapps' && <MyApps />}
    </div>
  );
}

// ---------------------------
// 1. Landing Page Component
// ---------------------------
function LandingPage({ onStart }) {
  return (
    <div className="max-w-5xl w-full text-center relative z-10 space-y-6 lg:space-y-10 py-10">
      <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent tracking-tight leading-tight">
        Launch Your Custom Native App.<br/>Zero Code Required.
      </h1>
      <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
        Our intelligent Engine compiles, customizes, and delivers your mobile applications over the air instantly in a highly scalable architecture.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 text-left">
        <div className="bg-slate-800/40 backdrop-blur-md border border-slate-700/50 p-8 rounded-3xl transform transition hover:-translate-y-2 hover:shadow-[0_0_30px_-5px_rgba(99,102,241,0.2)]">
          <div className="text-5xl mb-6">🎨</div>
          <h3 className="text-2xl font-bold mb-3 text-indigo-300">1. Design</h3>
          <p className="text-slate-400 text-lg leading-relaxed">Personalize your application. Choose your app name, custom brand colors, and upload your perfect logo.</p>
        </div>
        <div className="bg-slate-800/40 backdrop-blur-md border border-slate-700/50 p-8 rounded-3xl transform transition hover:-translate-y-2 hover:shadow-[0_0_30px_-5px_rgba(217,70,239,0.2)]">
          <div className="text-5xl mb-6">💳</div>
          <h3 className="text-2xl font-bold mb-3 text-fuchsia-300">2. Pay</h3>
          <p className="text-slate-400 text-lg leading-relaxed">Securely finalize your purchase to unleash the cloud build engine.</p>
        </div>
        <div className="bg-slate-800/40 backdrop-blur-md border border-slate-700/50 p-8 rounded-3xl transform transition hover:-translate-y-2 hover:shadow-[0_0_30px_-5px_rgba(56,189,248,0.2)]">
          <div className="text-5xl mb-6">📱</div>
          <h3 className="text-2xl font-bold mb-3 text-blue-300">3. Download</h3>
          <p className="text-slate-400 text-lg leading-relaxed">Receive your production-ready APK ready to upload directly to the Google Play Store.</p>
        </div>
      </div>

      <div className="pt-12">
        <button onClick={onStart} className="px-12 py-5 rounded-full font-bold text-xl text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600 shadow-[0_0_40px_-10px_rgba(99,102,241,0.6)] transform transition hover:scale-105 active:scale-95">
          Start Building Free 🚀
        </button>
      </div>
    </div>
  );
}

// ---------------------------
// 2. Dashboard Component
// ---------------------------
function Dashboard({ onBack, showToast }) {
  const [formData, setFormData] = useState({
    app_name: 'My Custom App',
    primary_color: '#8b5cf6', 
    admob_id: '',
    logo_url: 'https://placehold.co/150x150/8b5cf6/ffffff?text=App+Icon'
  });
  
  const [loading, setLoading] = useState(false);
  const [trackedApp, setTrackedApp] = useState(null); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBuild = async () => {
    setLoading(true);
    try {
      const apiUrl = import.meta.env.VITE_API_BASE_URL;
      const response = await axios.post(`${apiUrl}/api/build-app`, formData);
      if (response.data.app) {
        setTrackedApp(response.data.app);
        showToast("App stored successfully! Contacting Github API...", "success");
      }
    } catch (error) {
       showToast("Failed to connect to backend", "error");
    }
    setLoading(false);
  };

  // Build Status Polling
  useEffect(() => {
    let intervalId;
    if (trackedApp && trackedApp.build_status !== 'completed') {
      intervalId = setInterval(async () => {
        try {
          const apiUrl = import.meta.env.VITE_API_BASE_URL;
          const res = await axios.get(`${apiUrl}/api/v1/app-status/${trackedApp.id}`);
          
          // Detect completion
          if (res.data.build_status === 'completed' && trackedApp.build_status !== 'completed') {
             showToast("The APK has finished building!!", "success");
             clearInterval(intervalId);
          }
          setTrackedApp(res.data);
          
        } catch (e) {}
      }, 5000);
    }
    return () => clearInterval(intervalId);
  }, [trackedApp, showToast]);

  return (
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 items-center mt-20">
        <div className="lg:col-span-7 bg-slate-800/40 backdrop-blur-2xl border border-slate-700/50 p-8 md:p-10 rounded-[2rem] shadow-2xl flex flex-col justify-between transition-all">
          
          {!trackedApp ? (
             <>
                <div>
                  <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent mb-3 tracking-tight">App Customizer</h1>
                  <p className="text-slate-400 mb-10 text-lg">Fine-tune your application configuration below.</p>
                  <div className="space-y-5">
                    <div className="group">
                      <label className="block text-sm font-semibold text-slate-300 mb-2">App Name</label>
                      <input type="text" name="app_name" value={formData.app_name} onChange={handleChange} className="w-full bg-slate-900/50 border border-slate-700/80 rounded-xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                    </div>
                    <div className="group">
                      <label className="block text-sm font-semibold text-slate-300 mb-2">Primary Color</label>
                      <div className="flex items-center space-x-4">
                        <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-slate-700">
                          <input type="color" name="primary_color" value={formData.primary_color} onChange={handleChange} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] cursor-pointer" />
                        </div>
                        <input type="text" name="primary_color" value={formData.primary_color} onChange={handleChange} className="flex-1 bg-slate-900/50 border border-slate-700/80 rounded-xl px-5 py-4 text-white uppercase font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                      </div>
                    </div>
                    <div className="group">
                      <label className="block text-sm font-semibold text-slate-300 mb-2">AdMob Banner ID (Optional)</label>
                      <input type="text" name="admob_id" value={formData.admob_id} onChange={handleChange} placeholder="ca-app-pub-..." className="w-full bg-slate-900/50 border border-slate-700/80 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 font-mono" />
                    </div>
                    <div className="group">
                      <label className="block text-sm font-semibold text-slate-300 mb-2">Logo URL (Optional)</label>
                      <input type="url" name="logo_url" value={formData.logo_url} onChange={handleChange} placeholder="https://..." className="w-full bg-slate-900/50 border border-slate-700/80 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-fuchsia-500" />
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <button onClick={handleBuild} disabled={loading} className="group relative w-full flex justify-center items-center py-5 rounded-2xl font-bold text-lg text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600 hover:scale-[1.02] active:scale-[0.98] transition-all overflow-hidden cursor-pointer shadow-lg shadow-indigo-600/30">
                    {loading ? ( <span className="animate-spin text-white">⚙️</span> ) : "Generate APK"}
                  </button>
                </div>
             </>
          ) : (
             <div className="py-6 flex flex-col items-center justify-center text-center animate-fade-in h-full space-y-8">
                <h1 className="text-4xl font-bold text-white tracking-tight">Active Build Tracker</h1>
                <p className="text-slate-400 mt-2 text-lg">App ID #{trackedApp.id} - <b>{trackedApp.app_name}</b></p>
                
                <div className="w-full max-w-sm rounded-full h-2 bg-slate-900/80 overflow-hidden shadow-inner">
                  <div className={`h-full transition-all duration-1000 ${trackedApp.build_status === 'completed' ? 'bg-green-500 w-full' : 'bg-indigo-500 w-[65%] animate-pulse'}`}></div>
                </div>

                <div className="bg-slate-900/50 p-6 rounded-3xl w-full border border-slate-700/50 flex flex-col items-center">
                   {trackedApp.build_status !== 'completed' ? (
                      <div className="flex flex-col items-center py-8">
                        <div className="text-5xl animate-spin mb-4">⏳</div>
                        <h2 className="text-2xl font-bold text-indigo-300">Compiling Engine</h2>
                        <p className="text-slate-400 text-sm mt-3">Your APK is queued in the GitHub cloud infrastructure.</p>
                      </div>
                   ) : (
                      <div className="flex flex-col items-center py-8">
                        <div className="text-5xl mb-4">✅</div>
                        <h2 className="text-2xl font-bold text-green-400">Build Completed!</h2>
                        <a href={trackedApp.download_url ?? "#"} target="_blank" rel="noreferrer" className="w-full mt-6 px-8 py-4 rounded-xl font-bold text-lg text-white bg-green-600 hover:bg-green-500 transition-all flex items-center justify-center">
                           📥 Download APK
                        </a>
                      </div>
                   )}
                </div>
                
                <button onClick={() => setTrackedApp(null)} className="text-slate-500 hover:text-slate-300 transition-colors text-sm underline mt-2">
                  Create another app
                </button>
             </div>
          )}
        </div>

        {/* Right Side: Simulator */}
        <div className="lg:col-span-5 flex justify-center items-center perspective-1000 py-10 lg:py-0">
           <div className="relative w-[340px] h-[700px] bg-white rounded-[3.5rem] shadow-2xl overflow-hidden border-[14px] border-slate-800 [transform:rotateY(-8deg)_rotateX(5deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)] transition-transform duration-700 ease-out flex flex-col ring-4 ring-slate-900/50">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-slate-800 rounded-b-3xl z-50 flex justify-center items-center">
                <div className="w-12 h-1.5 bg-slate-900 rounded-full mt-1"></div>
              </div>
              <div className="w-full h-full flex flex-col pt-8 bg-slate-50">
                 <div className="px-6 py-4 shadow-md transition-colors duration-500 relative z-10" style={{ backgroundColor: formData.primary_color }}>
                    <h2 className="text-white font-semibold text-lg truncate text-center mt-3">{formData.app_name || 'App Preview'}</h2>
                 </div>
                 <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-50 relative overflow-hidden">
                    <div className="w-28 h-28 mb-8 rounded-3xl flex items-center justify-center shadow-xl transition-all duration-500" style={{ backgroundColor: formData.primary_color }}>
                      {formData.logo_url ? ( <img src={formData.logo_url} alt="Logo" className="w-24 h-24 object-cover rounded-2xl bg-white p-1" onError={(e) => {e.target.style.display='none'}} /> ) : ( <span className="text-white font-bold">App</span> )}
                    </div>
                    <h3 className="text-slate-800 font-bold text-2xl mb-3">{formData.app_name || 'Preview'}</h3>
                 </div>
                 {formData.admob_id && (
                   <div className="h-12 w-full bg-slate-200 border-t border-slate-300 flex items-center justify-center">
                      <span className="text-slate-400 text-xs font-mono font-semibold">TEST ADMOB BANNER</span>
                   </div>
                 )}
                 <div className="pb-2 pt-2 bg-slate-50"><div className="w-32 h-1.5 bg-slate-300 rounded-full mx-auto"></div></div>
              </div>
           </div>
        </div>
      </div>
  );
}

// ---------------------------
// 3. My Apps Component
// ---------------------------
function MyApps() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
        const res = await axios.get(`${apiUrl}/api/v1/apps`);
        setApps(res.data);
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    };
    fetchApps();
  }, []);

  return (
    <div className="max-w-6xl w-full z-10 mt-20 pt-10">
      <h1 className="text-4xl font-extrabold text-white mb-8">My Applications</h1>
      {loading ? (
        <div className="text-center text-slate-400 text-xl animate-pulse">Loading vault...</div>
      ) : apps.length === 0 ? (
        <div className="text-center text-slate-500 p-10 bg-slate-800/20 backdrop-blur rounded-3xl">No apps crafted yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {apps.map(app => (
            <div key={app.id} className="bg-slate-800/60 backdrop-blur-md border border-slate-700/50 rounded-3xl p-6 flex flex-col justify-between hover:shadow-[0_0_20px_-5px_rgba(99,102,241,0.2)] transition-shadow">
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl flex-shrink-0 shadow-lg object-cover" style={{ backgroundColor: app.primary_color }}>
                     {app.logo_url && <img src={app.logo_url} className="w-full h-full rounded-2xl p-0.5 bg-white" onError={(e)=>e.target.style.display='none'}/>}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-white truncate w-40">{app.app_name}</h3>
                    <p className="text-xs text-slate-500 mt-1 font-mono">ID: #{app.id}</p>
                  </div>
                </div>
                
                <div className="flex justify-between items-center mb-6">
                   <span className="text-sm text-slate-400">Status</span>
                   {app.build_status === 'completed' ? (
                     <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-green-500/40">Ready</span>
                   ) : (
                     <span className="bg-indigo-500/20 text-indigo-400 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-indigo-500/40 animate-pulse">Building</span>
                   )}
                </div>
              </div>
              
              {app.build_status === 'completed' ? (
                 <a href={app.download_url ?? "#"} target="_blank" rel="noreferrer" className="w-full flex items-center justify-center space-x-2 py-3 bg-slate-700/50 hover:bg-slate-700 text-white rounded-xl transition-colors text-sm font-semibold border border-slate-600">
                    <span>Download APK</span>
                 </a>
              ) : (
                 <button disabled className="w-full flex items-center justify-center space-x-2 py-3 bg-slate-800/50 text-slate-500 rounded-xl cursor-not-allowed text-sm font-semibold border border-slate-700">
                    <span>Awaiting CI/CD...</span>
                 </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
