export default function SocialProof() {
    const results = [
        { name: "Alex M.", profit: "$12,400", time: "in 30 days" },
        { name: "Sarah K.", profit: "$8,250", time: "first month" },
        { name: "Jordan P.", profit: "$24,000", time: "scaling up" },
        { name: "Mike T.", profit: "$4,500", time: "part-time" },
        { name: "Emma R.", profit: "$15,100", time: "faceless" },
    ];

    return (
        <section className="py-12 border-y border-white/5 bg-white/5 overflow-hidden">
            <div className="flex gap-16 animate-infinite-scroll min-w-max">
                {[...results, ...results, ...results].map((res, i) => (
                    <div key={i} className="flex items-center gap-4 text-white opacity-80 hover:opacity-100 transition-opacity">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500" />
                        <div>
                            <p className="font-bold text-lg">{res.profit}</p>
                            <p className="text-xs text-gray-400">{res.name} • {res.time}</p>
                        </div>
                    </div>
                ))}
            </div>
            <style>{`
        .animate-infinite-scroll {
          animation: loop 20s linear infinite;
        }
        @keyframes loop {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
        </section>
    );
}
