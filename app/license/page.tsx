'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PageHeader } from '@/components/PageHeader';
import { motion } from 'motion/react';

export default function LicensePage() {
  return (
    <main className="min-h-screen bg-red-950">
      <Navbar />
      <PageHeader 
        title="Project" 
        highlight="License" 
        description="Quranify is open-source and distributed under the MIT License." 
      />
      
      <div className="pb-24 container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-8 text-red-100/60 leading-relaxed">
          <section className="p-12 bg-white/5 rounded-[3rem] border border-white/10 font-mono text-sm overflow-x-auto relative group">
            <button 
              onClick={() => {
                const text = `MIT License\n\nCopyright (c) 2026 AyoubCh9807\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;
                navigator.clipboard.writeText(text);
                alert('License copied to clipboard!');
              }}
              className="absolute top-8 right-8 bg-white/10 hover:bg-white/20 text-white/50 hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition-all opacity-0 group-hover:opacity-100"
            >
              Copy License
            </button>
            <h2 className="text-2xl font-bold text-white mb-8 font-lexend">MIT License</h2>
            <p className="mb-4">Copyright (c) 2026 AyoubCh9807</p>
            <p className="mb-4">Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the &quot;Software&quot;), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:</p>
            <p className="mb-4">The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.</p>
            <p className="mb-4">THE SOFTWARE IS PROVIDED &quot;AS IS&quot;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.</p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
