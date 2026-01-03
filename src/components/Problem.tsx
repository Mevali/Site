import { X, Check } from "lucide-react";

export default function Problem() {
    return (
        <section className="py-24 bg-black relative">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Why The "Old Way" is Dead</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Stop trading your time for views. The influencer landscape has shifted, and you're missing out.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Old Way */}
                    <div className="bg-red-950/20 border border-red-900/30 p-8 rounded-3xl">
                        <h3 className="text-2xl font-bold text-red-500 mb-6 flex items-center gap-3">
                            <X className="w-8 h-8" /> The Old Way
                        </h3>
                        <ul className="space-y-4">
                            {[
                                "expensive camera gear & lighting ($5k+)",
                                "hours of filming & editing every day",
                                "judgement from friends & family",
                                "burnout from showing your face 24/7",
                                "slow growth & low engagement"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-red-200/60">
                                    <X className="w-5 h-5 shrink-0 mt-0.5 opacity-50" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* New Way */}
                    <div className="bg-green-950/20 border border-green-900/30 p-8 rounded-3xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/20 blur-[60px] rounded-full"></div>
                        <h3 className="text-2xl font-bold text-green-500 mb-6 flex items-center gap-3">
                            <Check className="w-8 h-8" /> The AI Way
                        </h3>
                        <ul className="space-y-4">
                            {[
                                "zero equipment costs (just a laptop)",
                                "content created in minutes, not hours",
                                "complete anonymity & privacy",
                                "infinite scalability (run 10 accounts)",
                                "viral growth algorithm hacks"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-green-200">
                                    <Check className="w-5 h-5 shrink-0 mt-0.5 text-green-500" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
