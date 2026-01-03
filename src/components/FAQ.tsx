import { ChevronDown } from "lucide-react";

export default function FAQ() {
    return (
        <section className="py-24 px-4 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-white mb-12">Frequently Asked Questions</h2>

            <div className="space-y-4">
                {[
                    { q: "Do I need a fast computer?", a: "No, all AI tools run in the cloud. You can do this from a Chromebook." },
                    { q: "Is this legal?", a: "Yes, 100%. Creating virtual characters is fully legal and compliant with social media terms." },
                    { q: "How fast can I see results?", a: "Most students get their first 100k views within 14 days of launching." },
                ].map((item, i) => (
                    <details key={i} className="group bg-gray-900 rounded-xl border border-gray-800 open:border-gray-700">
                        <summary className="flex items-center justify-between p-6 cursor-pointer font-medium text-white list-none">
                            {item.q}
                            <ChevronDown className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" />
                        </summary>
                        <div className="px-6 pb-6 text-gray-400">
                            {item.a}
                        </div>
                    </details>
                ))}
            </div>
        </section>
    );
}
