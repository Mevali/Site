export default function Footer() {
    return (
        <footer className="py-12 border-t border-gray-800 text-center text-gray-500 text-sm">
            <div className="mb-8">
                <h4 className="text-white font-bold text-lg mb-2">AI INFLUENCER MASTERCLASS</h4>
                <p>Copyright © 2026. All rights reserved.</p>
            </div>
            <div className="flex justify-center gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Support</a>
            </div>
        </footer>
    );
}
