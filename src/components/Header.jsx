import React, { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <div className="flex items-center">
                    <h1 className="text-2xl font-bold text-white">
                        이용구 <span className="text-primary-accent">법무사 사무소</span>
                    </h1>
                </div>

                {/* Navigation */}
                <nav className="hidden md:flex space-x-8">
                    {['소개', '자격요건', '진행절차', '오시는 길'].map((item) => (
                        <a key={item} href={`#${item}`} className="text-gray-300 hover:text-white transition-colors">
                            {item}
                        </a>
                    ))}
                </nav>

                {/* Contact Buttons */}
                <div className="hidden md:flex flex-col items-end space-y-1">
                    <a href="tel:0507-1337-8460" className="flex items-center px-4 py-1.5 bg-btn-red/90 rounded-full text-white text-sm hover:bg-btn-red transition-colors">
                        <Phone size={14} className="mr-2" /> 0507-1337-8460
                    </a>
                    <a href="tel:010-3450-5946" className="flex items-center px-4 py-1.5 bg-btn-red/90 rounded-full text-white text-sm hover:bg-btn-red transition-colors">
                        <Phone size={14} className="mr-2" /> 010-3450-5946
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Header;
