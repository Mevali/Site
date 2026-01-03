import { Box, User, Video, Zap, Wallet } from "lucide-react";

export default function Curriculum() {
    const modules = [
        {
            icon: <Box className="w-6 h-6" />,
            title: "Module 1: The Foundation",
            desc: "Setting up your AI workstation and understanding the algorithm."
        },
        {
            icon: <User className="w-6 h-6" />,
            title: "Module 2: Character Genesis",
            desc: "Designing the perfect viral AI influencer using the most advanced AI models."
        },
        {
            icon: <Video className="w-6 h-6" />,
            title: "Module 3: Deepfake Studio",
            desc: "Animating your character with realistic movement and voice synthesis."
        },
        {
            icon: <Zap className="w-6 h-6" />,
            title: "Module 4: Viral Velocity",
            desc: "The content strategy that guarantees 1M+ views in your first 30 days."
        },
        {
            icon: <Wallet className="w-6 h-6" />,
            title: "Module 5: Monetization Mastery",
            desc: "Brand deals, affiliate marketing, and digital products."
        }
    ];

    return (
        <section className="py-32 px-4 max-w-5xl mx-auto">
            <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 mb-6">
                    The Blueprint Revealed
                </h2>
                <p className="text-gray-400">5 Modules. 50+ Lessons. Zero Fluff.</p>
            </div>

            <div className="space-y-6">
                {modules.map((mod, i) => (
                    <div key={i} className="group relative p-8 rounded-2xl bg-gray-900 border border-gray-800 hover:border-purple-500/50 transition-all duration-300">
                        <div className="flex flex-col md:flex-row md:items-center gap-6">
                            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gray-800 to-black border border-gray-700 flex items-center justify-center text-purple-400 group-hover:text-white group-hover:bg-purple-600 transition-colors">
                                {mod.icon}
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">{mod.title}</h3>
                                <p className="text-gray-400">{mod.desc}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
