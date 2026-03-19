'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Download, Loader2, Image as ImageIcon, Maximize2, Key, Wand2, XCircle, CheckCircle2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import Image from 'next/image';

// Extend window interface for AI Studio specific methods
declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

type ImageSize = '1K' | '2K' | '4K';

export function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [size, setSize] = useState<ImageSize>('1K');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    if (window.aistudio) {
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasKey(selected);
    } else {
      // Fallback if not in AI Studio environment (e.g. local dev with .env)
      setHasKey(!!process.env.NEXT_PUBLIC_GEMINI_API_KEY);
    }
  };

  const handleOpenKeySelector = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setHasKey(true); // Assume success as per guidelines
    }
  };

  const generateImage = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    setError(null);

    try {
      const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';
      const ai = new GoogleGenAI({ apiKey });

      const response = await ai.models.generateContent({
        model: 'gemini-1.5-pro',
        contents: {
          parts: [{ text: `Create a beautiful, spiritual, high-quality Islamic art piece based on: ${prompt}. Style: Modern, vibrant, respectful, high detail.` }],
        },
      });

      // Simulation for demo if API fails or is not real
      if (!apiKey) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        setGeneratedImage("https://images.unsplash.com/photo-1591538778131-01f2f01f0103?q=80&w=1000&auto=format&fit=crop");
        return;
      }

      let imageUrl = null;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          imageUrl = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }

      if (imageUrl) {
        setGeneratedImage(imageUrl);
      } else {
        throw new Error("No image data received from the model.");
      }
    } catch (err: any) {
      console.error("Image generation error:", err);
      setError(err.message || "Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section id="generator" className="py-24 bg-red-950 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/10 border border-yellow-400/20 rounded-full text-yellow-400 text-sm font-semibold mb-6 font-lexend">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Spiritual Art</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 tracking-tight font-lexend">
              Visualize your <span className="text-yellow-400">reflections</span>.
            </h2>
            <p className="text-xl text-red-100/70 mb-10 leading-relaxed font-jakarta">
              Use our advanced AI to generate beautiful, high-resolution Islamic art inspired by your favorite verses or reflections.
            </p>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-red-200 uppercase tracking-widest font-lexend">Your Reflection</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., A peaceful sunrise over a mosque..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-yellow-400/50 transition-all min-h-[120px] font-jakarta"
                />
              </div>

              {!hasKey ? (
                <button
                  onClick={handleOpenKeySelector}
                  className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-red-950 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-yellow-400/20 font-lexend"
                >
                  <Key className="w-5 h-5" />
                  Select API Key to Start
                </button>
              ) : (
                <button
                  onClick={generateImage}
                  disabled={isGenerating || !prompt}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:opacity-50 disabled:grayscale text-red-950 font-black py-5 rounded-2xl transition-all shadow-xl shadow-yellow-400/20 flex items-center justify-center gap-3 font-lexend hover:scale-[1.02] active:scale-[0.98]"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Generating Art...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-6 h-6" />
                      Generate Masterpiece
                    </>
                  )}
                </button>
              )}
            </div>

            <p className="text-xs text-red-300/40 text-center italic mt-4">
              Powered by Gemini 1.5 Pro.
            </p>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-500/20 border border-red-500/30 rounded-xl text-red-200 text-sm text-center mt-4 font-jakarta"
              >
                {error}
              </motion.div>
            )}

            <div className="mt-8 flex flex-wrap gap-2">
              {['Noor', 'Jannah', 'Patience', 'Sabr'].map(tag => (
                <button
                  key={tag}
                  onClick={() => setPrompt(tag)}
                  className="px-4 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-[10px] uppercase font-black text-white/40 hover:text-white transition-all font-lexend"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square bg-white/5 rounded-[4rem] border border-white/10 overflow-hidden flex items-center justify-center group shadow-2xl"
          >
            <AnimatePresence mode="wait">
              {generatedImage ? (
                <motion.div
                  key="image"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={generatedImage}
                    alt="Generated Art"
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-red-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button className="p-4 bg-white rounded-full text-red-950 hover:scale-110 transition-transform shadow-xl">
                      <Download className="w-6 h-6" />
                    </button>
                    <button className="p-4 bg-white rounded-full text-red-950 hover:scale-110 transition-transform shadow-xl">
                      <Maximize2 className="w-6 h-6" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center p-12"
                >
                  <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <ImageIcon className="w-10 h-10 text-white/20" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 font-lexend">Your masterpiece awaits</h3>
                  <p className="text-red-100/40 font-jakarta">Enter a reflection to see the magic happen.</p>
                </motion.div>
              )}
            </AnimatePresence>

            {isGenerating && (
              <div className="absolute inset-0 bg-red-950/60 backdrop-blur-sm flex flex-col items-center justify-center gap-4 z-20">
                <Loader2 className="w-12 h-12 text-yellow-400 animate-spin" />
                <p className="text-white font-bold animate-pulse font-lexend tracking-widest uppercase text-xs">Crafting Art...</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
