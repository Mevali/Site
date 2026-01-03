import { Play, Tv } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 px-4 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-purple-900/20 blur-[120px] rounded-full -z-10" />

            <div className="max-w-6xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-300 text-sm font-medium mb-8">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                    </span>
                    New Training for 2026
                </div>

                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                    Build An <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">AI Influencer Empire</span><br />
                    Without Showing Your Face
                </h1>

                <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
                    The exact blueprint I used to generate $50k/month with virtual characters.
                    No camera. No expensive gear. Just you and AI.
                </p>

                {/* VSL Placeholder */}
                <div className="relative max-w-4xl mx-auto aspect-video bg-gray-900 rounded-2xl border border-gray-800 shadow-2xl overflow-hidden group cursor-pointer mb-16">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                    <div className="absolute inset-0 flex items-center justify-center z-20">
                        <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/20">
                            <Play className="w-8 h-8 text-white fill-white ml-1" />
                        </div>
                    </div>
                    <div className="absolute bottom-6 left-6 z-20 text-left">
                        <p className="text-sm font-bold text-red-500 uppercase tracking-wider mb-1">Free Training</p>
                        <h3 className="text-xl font-bold text-white">How To Clone Yourself With AI</h3>
                    </div>
                </div>


            </div>
        </section>
    );
}
