import { Gift } from "lucide-react";

export default function Bonuses() {
    return (
        <section className="py-24 px-4 bg-purple-900/10 border-y border-purple-500/10">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-purple-400 font-bold tracking-[0.2em] mb-4 block">FREE BONUSES</span>
                    <h2 className="text-4xl font-bold text-white mb-8">Wait, There's More...</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "500+ Premium AI Prompts",
                            value: "$197",
                            desc: "Copy-paste prompts for photorealistic influencers."
                        },
                        {
                            title: "Viral Hook Library",
                            value: "$97",
                            desc: "100 scroll-stopping hooks for TikTok & Reels."
                        },
                        {
                            title: "Brand Deal Email Scripts",
                            value: "$297",
                            desc: "Exact templates to pitch $5k deals to brands."
                        }
                    ].map((bonus, i) => (
                        <div key={i} className="bg-black/50 p-8 rounded-2xl border border-purple-500/20 relative">
                            <div className="absolute -top-4 right-8 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                                VALUE: {bonus.value}
                            </div>
                            <Gift className="w-10 h-10 text-purple-400 mb-6" />
                            <h3 className="text-xl font-bold text-white mb-2">{bonus.title}</h3>
                            <p className="text-gray-400 text-sm">{bonus.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
