export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* NAVBAR */}
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full text-white font-bold flex items-center justify-center">N</div>
            <span className="font-semibold text-xl">Naverok AI</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#features" className="hover:text-indigo-600">Features</a>
            <a href="#integrations" className="hover:text-indigo-600">Integrations</a>
            <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
            <a href="/dashboard" className="text-indigo-600 font-medium">Try Free</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Social Media Made Easy in <span className="text-indigo-600">Kurdistan & Iraq</span>
          </h1>
          <p className="mt-6 text-gray-600 text-lg">
            Naverok AI is the first platform that helps businesses and content creators in Kurdistan & Iraq create posts, captions, and hashtags — all powered by artificial intelligence.
          </p>
          <div className="mt-8 flex gap-4">
            <a href="/dashboard" className="bg-indigo-600 text-white px-6 py-3 rounded-md shadow hover:bg-indigo-700">Try Free</a>
            <a href="#features" className="px-6 py-3 border rounded-md">Explore Features</a>
          </div>
          <div className="mt-6 text-sm text-gray-500">Powered by OpenAI • Trusted by creators & stores</div>
        </div>

        <div className="flex-1">
          <div className="bg-gray-900 text-white p-6 rounded-2xl shadow-xl max-w-md mx-auto">
            <div className="text-xs uppercase text-gray-400 mb-3">Example Post</div>
            <div className="bg-white text-black p-4 rounded mb-4">
              <strong>🎉 افتتاح كافيه جديد في دهوك!</strong>
              <p className="text-sm mt-2 text-gray-700">
                زورونا اليوم واستمتعوا بخصم 30% على جميع المشروبات. العرض ساري لمدة ٣ أيام فقط!
              </p>
              <div className="text-xs text-gray-500 mt-3">#دهوك #كافيه #افتتاح #خصم #عراق</div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-200">
              <div className="bg-gray-800 p-2 rounded">AI Captions</div>
              <div className="bg-gray-800 p-2 rounded">Auto Hashtags</div>
              <div className="bg-gray-800 p-2 rounded">Arabic & Kurdish</div>
              <div className="bg-gray-800 p-2 rounded">Business Ready</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold">What You Get</h2>
          <p className="text-gray-600 mt-2">Smart tools to create content in seconds</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {[
              ["AI Captions", "Generate post text in Arabic, Kurdish, or English for any topic."],
              ["Auto Hashtags", "Get 5–10 smart hashtags based on your content."],
              ["Language Support", "Supports Arabic, Kurdish (Sorani), and English."],
              ["Fast & Simple", "Just write a topic and get your post ready."],
              ["Business Plans", "For stores, salons, gyms, cafés and more."],
              ["Built for Iraq", "First AI tool focused on local creators and businesses."]
            ].map(([title, desc], i) => (
              <div key={i} className="p-5 bg-white border rounded shadow-sm">
                <div className="font-semibold mb-2">{title}</div>
                <div className="text-sm text-gray-600">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section id="integrations" className="py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl font-bold">Integrations</h2>
          <p className="text-gray-600 mt-2">Use content with Instagram, TikTok, Canva, and more.</p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mt-6 text-sm">
            {["Instagram", "TikTok", "Facebook", "WhatsApp", "Canva", "CapCut"].map((x, i) => (
              <div key={i} className="bg-gray-100 p-3 rounded">{x}</div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold">Simple Pricing</h2>
          <p className="text-gray-600 mt-2">Start free • Upgrade anytime</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="border p-6 rounded bg-white">
              <div className="text-gray-500 font-semibold mb-2">Free Trial</div>
              <div className="text-2xl font-bold">$0</div>
              <ul className="text-sm text-gray-600 mt-3 space-y-1">
                <li>20 generations</li>
                <li>No credit card needed</li>
                <li>1 language</li>
              </ul>
            </div>

            <div className="border p-6 rounded bg-white shadow-lg">
              <div className="text-gray-500 font-semibold mb-2">Content Creators</div>
              <div className="text-2xl font-bold">$10 <span className="text-base font-normal">/ month</span></div>
              <ul className="text-sm text-gray-600 mt-3 space-y-1">
                <li>100 generations/month</li>
                <li>All languages</li>
                <li>Caption + hashtags</li>
              </ul>
            </div>

            <div className="border p-6 rounded bg-white">
              <div className="text-gray-500 font-semibold mb-2">Businesses</div>
              <div className="text-2xl font-bold">$20 <span className="text-base font-normal">/ month</span></div>
              <ul className="text-sm text-gray-600 mt-3 space-y-1">
                <li>300 generations/month</li>
                <li>Team access</li>
                <li>Priority support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-8 text-gray-400 text-sm border-t mt-10">
        © {new Date().getFullYear()} Naverok AI — Built in Kurdistan
      </footer>
    </div>
  );
}
