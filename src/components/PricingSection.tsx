import { useState, useEffect } from 'react';
import { Check, Star, Zap, Clock, TrendingUp } from 'lucide-react';

const PricingSection = () => {
    const [timeLeft, setTimeLeft] = useState({
        hours: 11,
        minutes: 59,
        seconds: 59
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
                if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
                return { hours: 11, minutes: 59, seconds: 59 }; // Reset for demo
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="min-h-screen bg-black text-white py-20 px-4 relative overflow-hidden font-sans">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-32 left-20 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

            <div className="max-w-7xl mx-auto relative z-10">

                {/* Header & Countdown */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-500/50 rounded-full px-6 py-2 mb-6">
                        <Clock className="w-5 h-5 text-red-500 animate-pulse" />
                        <span className="text-red-400 font-bold tracking-wider">OFFER EXPIRES IN:</span>
                        <div className="font-mono text-white font-bold text-xl">
                            {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
                        </div>
                    </div>

                    <h2 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-white mb-6">
                        Unleash Your AI Empire
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Join 10,000+ creators dominating the algorithm with our proven system.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-3 gap-8 items-start">

                    {/* TIER 1: STANDARD */}
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-gray-700 to-gray-800 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-500"></div>
                        <div className="relative p-8 bg-gray-900/40 backdrop-blur-xl border border-gray-800 rounded-2xl h-full flex flex-col hover:border-gray-700 transition-colors">
                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-gray-300 uppercase tracking-wider mb-2">The Blueprint</h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-extrabold text-white">$79</span>
                                    <span className="text-lg text-gray-500 line-through decoration-red-500">$197</span>
                                </div>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {[
                                    "Full Video Course Access",
                                    "30-Day Success Roadmap",
                                    "Access to Private Community",
                                    "Weekly Q&A Sessions",
                                    "Lifetime Updates"
                                ].map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" />
                                        <span className="text-gray-300 text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className="w-full py-4 rounded-xl bg-gradient-to-r from-gray-700 to-gray-600 text-white font-bold hover:from-gray-600 hover:to-gray-500 transition-all transform hover:scale-[1.02] shadow-lg">
                                GET INSTANT ACCESS
                            </button>
                        </div>
                    </div>

                    {/* TIER 2: PRO (HIGHLIGHTED) */}
                    <div className="relative group md:-mt-8">
                        <div className="absolute -top-6 left-0 right-0 flex justify-center z-20">
                            <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg uppercase tracking-widest flex items-center gap-1">
                                <Star className="w-3 h-3 fill-current" /> Most Popular
                            </span>
                        </div>
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-blue-500 to-purple-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-500 animate-tilt"></div>
                        <div className="relative p-8 bg-gray-900/80 backdrop-blur-xl border border-purple-500/50 rounded-2xl h-full flex flex-col shadow-2xl">
                            <div className="mb-6">
                                <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 uppercase tracking-wider mb-2">Creator Bundle</h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-5xl font-extrabold text-white">$147</span>
                                    <span className="text-xl text-gray-500 line-through decoration-red-500">$397</span>
                                </div>
                                <p className="text-sm text-purple-300 mt-2 font-medium">Best value for serious creators</p>
                            </div>

                            <div className="w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent mb-8"></div>

                            <ul className="space-y-4 mb-8 flex-1">
                                <li className="text-purple-300 font-semibold text-sm uppercase tracking-wide mb-2">Everything in Standard, plus:</li>
                                {[
                                    "AI Prompt Library (500+ Prompts)",
                                    "Deepfake Video Templates",
                                    "Viral Monetization Guide",
                                    "Content Calendar Generator",
                                    "Brand Deal Email Scripts"
                                ].map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <div className="bg-purple-500/20 p-1 rounded-full">
                                            <Zap className="w-4 h-4 text-purple-400 shrink-0" />
                                        </div>
                                        <span className="text-white font-medium text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-lg hover:from-purple-500 hover:to-blue-500 transition-all transform hover:scale-[1.02] shadow-lg shadow-purple-500/25 animate-pulse-slow">
                                START MY AI EMPIRE
                            </button>
                        </div>
                    </div>

                    {/* TIER 3: VIP */}
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-700/50 to-yellow-600/50 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-500"></div>
                        <div className="relative p-8 bg-gray-900/40 backdrop-blur-xl border border-yellow-700/30 rounded-2xl h-full flex flex-col hover:border-yellow-600/50 transition-colors">
                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-yellow-500 uppercase tracking-wider mb-2">Agency Scale</h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-extrabold text-white">$297</span>
                                    <span className="text-lg text-gray-500 line-through decoration-red-500">$997</span>
                                </div>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                <li className="text-yellow-500/80 font-semibold text-sm uppercase tracking-wide mb-2">Everything in Pro, plus:</li>
                                {[
                                    "Done-For-You Character Setup",
                                    "1-on-1 Strategy Call (45 Min)",
                                    "Advanced Scaling Secrets",
                                    "Private Mastermind Access",
                                    "White-label Rights"
                                ].map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <TrendingUp className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                                        <span className="text-gray-300 text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className="w-full py-4 rounded-xl bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-bold hover:from-yellow-500 hover:to-yellow-400 transition-all transform hover:scale-[1.02] shadow-lg">
                                GET AGENCY ACCESS
                            </button>
                        </div>
                    </div>

                </div>

                <div className="mt-16 text-center">
                    <p className="text-sm text-gray-500">
                        Secure checkout powered by Stripe.
                    </p>
                </div>
            </div>

            <style>{`
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
      `}</style>
        </div>
    );
};

export default PricingSection;
