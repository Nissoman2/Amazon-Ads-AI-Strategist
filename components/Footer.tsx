
import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="mt-12 pb-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="border-t border-navy-800 pt-8 text-center text-sm text-navy-400">
                    <p>&copy; {new Date().getFullYear()} AI Strategist. Powered by Gemini.</p>
                    <p className="mt-1">This is a demo application. Data is simulated.</p>
                </div>
            </div>
        </footer>
    );
}