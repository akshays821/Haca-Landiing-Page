import React from 'react';
import Testimonials from '../components/Testimonials';
import BlogCard from '../components/BlogCard';
import Clock from '../components/Clock';
import LogoStrip from '../components/LogoStrip';
import { blogs } from '../data/blogs';
import { Menu, Instagram, Linkedin, Facebook, Twitter } from 'lucide-react';

const Home = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    return (
        <div className="bg-black text-white min-h-screen font-sans selection:bg-white selection:text-black">
            {/* Header */}
            <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
                <div className="container mx-auto px-6 h-24 flex items-center justify-between">
                    <div className="text-2xl md:text-3xl font-bold tracking-tighter">Haris&Co.</div>

                    <div className="flex items-center gap-4 lg:gap-12">
                        {/* Desktop Nav */}
                        <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-gray-300">
                            {['Home', 'Services', 'Works', 'Clients', 'Awards', 'Our Story', 'Blogs', 'Careers'].map(item => (
                                <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
                            ))}
                        </nav>

                        {/* Mobile Nav Shortcuts */}
                        <nav className="flex lg:hidden items-center gap-3 text-xs font-medium text-gray-300">
                            <a href="#" className="hover:text-white transition-colors">Home</a>
                            <a href="#" className="hover:text-white transition-colors">Services</a>
                            <a href="#" className="hover:text-white transition-colors">Works</a>
                        </nav>

                        <div className="hidden lg:block">
                            <button className="border border-white/20 px-6 py-2 hover:bg-white hover:text-black transition-all text-sm font-medium">
                                Contact Us &rarr;
                            </button>
                        </div>

                        <button
                            className="lg:hidden p-2 z-50 relative text-white"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </div>

                {/* Mobile Dropdown Menu - Remaining Items Only */}
                {isMenuOpen && (
                    <>
                        <style>
                            {`
                                @keyframes dropdown-enter {
                                    0% { opacity: 0; transform: translateY(-20px) scale(0.95); }
                                    100% { opacity: 1; transform: translateY(0) scale(1); }
                                }
                                .animate-dropdown {
                                    animation: dropdown-enter 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                                    transform-origin: top right;
                                }
                            `}
                        </style>
                        <div className="absolute top-24 right-6 w-56 bg-[#0a0a0a]/95 backdrop-blur-xl rounded-xl shadow-2xl py-3 border border-white/10 flex flex-col z-50 animate-dropdown">
                            {['Clients', 'Awards', 'Our Story', 'Blogs', 'Careers'].map((item) => (
                                <a
                                    key={item}
                                    href="#"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="px-6 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 border-b border-white/5 last:border-0"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>
                    </>
                )}
            </header>

            {/* Hero Section */}
            <section
                className="pt-32 pb-12 md:pt-48 md:pb-32 px-6 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/assets/Hero section dark background.png')" }}
            >
                <div className="container mx-auto text-center max-w-5xl flex flex-col items-center">
                    <img
                        src="/assets/hero section text.png"
                        alt="Crafting transformative digital experiences"
                        className="w-full max-w-sm md:max-w-4xl mb-6 md:mb-16"
                    />

                    <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-0 mt-8 md:mt-24 w-full">
                        <img
                            src="/assets/images/clients_projects_stats.png"
                            alt="500+ Clients, 1000+ Projects Done, 5+ Countries"
                            className="w-full max-w-[200px] md:max-w-4xl"
                        />
                    </div>
                </div>
            </section>

            {/* Agency Section */}
            <section className="bg-[#111]">
                <div className="container mx-auto">
                    {/* Top Banner with Text Overlay */}
                    <div className="relative w-full h-auto md:h-auto overflow-hidden flex flex-col md:block">
                        {/* Mobile: Stacked content. Desktop: Overlay absolute positioning */}
                        <img
                            src="/assets/images/agency_across.png"
                            alt="Background"
                            className="w-full h-auto min-h-0 md:min-h-[300px] object-cover static md:relative opacity-100 md:opacity-100"
                        />
                        <div className="relative z-10 w-full p-4 md:p-6 bg-[#111] md:bg-transparent md:absolute md:inset-0 flex flex-col md:block">
                            <h2 className="md:absolute md:left-16 md:top-1/2 md:-translate-y-1/2 text-4xl md:text-8xl font-bold leading-[0.9] tracking-tighter w-full md:w-[45%] text-left mt-2 md:mt-0">
                                Agency Across <br /> Two Nations
                            </h2>
                            <p className="md:absolute md:left-[65%] xl:left-[68%] md:top-1/2 md:-translate-y-1/2 text-sm md:text-lg text-gray-200 md:max-w-[280px] leading-relaxed font-medium text-left line-clamp-3 md:line-clamp-none mt-4 md:mt-0">
                                From India's creative hub to the heart of Dubai's innovation district, our studios are where ideas turn into impact.
                            </p>
                        </div>
                    </div>

                    {/* Offices Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        {/* India Office */}
                        <div className="relative group overflow-hidden">
                            <img
                                src="/assets/images/indiaoffice.png"
                                alt="India Office"
                                className="w-full h-auto md:h-auto block object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>

                        {/* Dubai Office */}
                        <div className="relative group overflow-hidden">
                            <img
                                src="/assets/images/dubaioffice.png"
                                alt="Dubai Office"
                                className="w-full h-auto md:h-auto block object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <LogoStrip />

            {/* See Our Works (WHITE THEME) */}
            <section className="py-8 md:py-20 px-6 bg-white text-black">
                <div className="container mx-auto">
                    <h2 className="text-3xl md:text-4xl font-serif italic mb-6 md:mb-16 text-center md:text-left">See Our Works</h2>

                    <div className="grid grid-cols-3 gap-3 gap-y-6 md:grid-cols-2 lg:grid-cols-3 md:gap-x-8 md:gap-y-16">
                        {/* Show ALL items in 3 columns on mobile */}
                        {['work 1.png', 'work 2.png', 'work 3.png', 'work 1.png', 'work 2.png', 'work 3.png'].map((img, idx) => (
                            <div key={idx} className="group cursor-pointer">
                                <div className="overflow-hidden mb-2 md:mb-6 aspect-square bg-gray-100">
                                    <img src={`/assets/images/${img}`} alt="Partnering with Kairali TMT" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                </div>
                                <h3 className="text-[10px] md:text-xl font-bold uppercase mb-0.5 md:mb-1 leading-tight md:whitespace-normal line-clamp-2 md:line-clamp-none">Partnering with Kairali TMT</h3>
                                <p className="text-gray-500 text-[8px] md:text-sm uppercase tracking-wider leading-tight">Branding & Identity</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-8 md:mt-20">
                        <button className="text-xs md:text-sm font-bold border-b-2 border-black pb-1 uppercase tracking-widest hover:text-gray-600 transition-colors">Explore All Works &rarr;</button>
                    </div>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="bg-black relative">
                {/* Mobile: Compact Overlay layout. Desktop: Original layout. */}
                <div className="container mx-auto relative h-[320px] md:h-auto overflow-hidden">

                    {/* Mobile Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/80 md:hidden z-10 pointer-events-none"></div>

                    {/* Content Wrapper: Flex on mobile for natural spacing, Static on desktop to let children position absolutely */}
                    <div className="absolute inset-0 z-20 flex flex-col justify-center items-start gap-6 p-6 md:block md:static md:p-0">
                        <h2 className="text-3xl font-bold text-white md:absolute md:top-24 md:left-[81px] md:text-5xl">Our Story</h2>

                        <p className="text-sm font-normal text-gray-200 leading-relaxed line-clamp-4 md:absolute md:top-[214px] md:left-[235px] md:max-w-[852px] md:text-[24px] md:leading-[28px] md:line-clamp-none md:font-sans md:text-gray-300">
                            We fuel the growth of purpose driven brands through strategy activation, design empowerment, and market adoption. From cultivating new ideas to connecting the dots for customers or users, these are our core principles.
                        </p>

                        {/* Action Row: Flex on mobile, 'contents' on desktop to preserve absolute positioning context */}
                        <div className="flex items-center justify-between w-full md:contents">
                            <button className="hover:opacity-80 transition-opacity md:absolute md:top-[480px] md:left-[81px]">
                                <img src="/assets/images/learn more.png" alt="Learn More" className="w-[120px] md:w-[160px] h-auto" />
                            </button>

                            {/* Logo: Pushed to right, enlarged to fill space */}
                            <img
                                src="/assets/images/hacalogo.png"
                                alt="Logo"
                                className="w-32 md:absolute md:top-[240px] md:right-auto md:left-[1020px] xl:left-[1100px] md:w-[390px] h-auto block opacity-100 object-contain"
                            />
                        </div>
                    </div>

                    {/* Background Image */}
                    <img
                        src="/assets/images/ourstory.png"
                        alt="Our Story"
                        className="absolute inset-0 w-full h-full object-cover md:relative md:h-auto z-0 opacity-60 md:opacity-100"
                    />
                </div>
            </section>

            {/* Testimonials Section */}
            <Testimonials />

            {/* Blog Section */}
            <section className="py-8 md:py-20 px-6 bg-black">
                <div className="container mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 md:mb-16 text-center md:text-left">Latest News & Blogs</h2>
                    <div className="grid grid-cols-3 md:grid-cols-3 gap-3 md:gap-8">
                        {/* Show ALL blogs in 3 columns on mobile */}
                        {blogs.map((blog) => (
                            <BlogCard key={blog.id} blog={blog} />
                        ))}
                    </div>
                    <div className="mt-8 md:mt-16 text-center">
                        <a href="#" className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gray-500 border-b border-gray-700 pb-1 hover:text-gray-300 transition-colors">View All Blogs &rarr;</a>
                    </div>
                </div>
            </section>

            {/* Time Display Section */}
            <section className="py-8 md:py-20 bg-black border-t border-white/10">
                <div className="container mx-auto px-6 flex flex-row justify-center gap-8 md:gap-24">
                    <Clock label="India" timezone="Asia/Kolkata" />
                    <Clock label="Dubai" timezone="Asia/Dubai" />
                </div>
            </section>

            {/* White Footer */}
            <footer className="bg-white text-black py-8 lg:py-20 border-t border-gray-100 overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col-reverse lg:flex-row justify-between items-start gap-6 lg:gap-24 mb-6 lg:mb-16">
                        {/* Left Column: Contact & Socials (Bottom on Mobile) */}
                        <div className="flex flex-col gap-4 lg:gap-8 shrink-0 w-full lg:w-auto">
                            <div>
                                <h4 className="text-base lg:text-xl font-normal mb-1">Let's Connect</h4>
                                <a href="mailto:bd@harisand.co" className="text-xl lg:text-2xl font-bold text-gray-800 hover:text-black transition-colors">bd@harisand.co</a>
                            </div>

                            <div className="flex gap-3 lg:gap-4">
                                <a href="#" className="w-9 h-9 lg:w-12 lg:h-12 border border-black rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all"><Facebook size={16} fill="currentColor" strokeWidth={0} /></a>
                                <a href="#" className="w-9 h-9 lg:w-12 lg:h-12 border border-black rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all"><Linkedin size={16} fill="currentColor" strokeWidth={0} /></a>
                                <a href="#" className="w-9 h-9 lg:w-12 lg:h-12 border border-black rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all"><Twitter size={16} fill="currentColor" strokeWidth={0} /></a>
                                <a href="#" className="w-9 h-9 lg:w-12 lg:h-12 border border-black rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all"><Instagram size={16} /></a>
                            </div>
                        </div>

                        {/* Right Column: Branding & Nav (Top on Mobile) */}
                        <div className="flex-grow w-full flex flex-col justify-between items-start lg:items-end">
                            {/* Massive Logo */}
                            <h1 className="text-3xl lg:text-[12vw] leading-[0.8] font-bold tracking-tighter w-full text-left lg:text-right mb-6 lg:mb-12">Haris&Co.</h1>

                            {/* Navigation Links */}
                            <nav className="flex flex-wrap justify-start lg:justify-end gap-x-4 gap-y-2 lg:gap-x-8 lg:gap-y-4 text-xs lg:text-sm font-medium text-gray-600 w-full lg:w-auto">
                                <a href="#" className="hover:text-black">Home</a>
                                <a href="#" className="hover:text-black">Services</a>
                                <a href="#" className="hover:text-black">Works</a>
                                <a href="#" className="hover:text-black">Clients</a>
                                <a href="#" className="hover:text-black">Awards</a>
                                <a href="#" className="hover:text-black">About us</a>
                                <a href="#" className="hover:text-black">Blogs</a>
                                <a href="#" className="hover:text-black">Careers</a>
                            </nav>
                        </div>
                    </div>

                    {/* Bottom Row */}
                    <div className="flex flex-col md:flex-row items-center justify-between pt-6 lg:pt-12 text-[10px] lg:text-xs text-gray-500 font-medium border-t border-gray-100 lg:border-none mt-4 lg:mt-0">
                        <div className="flex gap-4 lg:gap-8 mb-2 md:mb-0">
                            <a href="#" className="hover:text-black">Privacy</a>
                            <a href="#" className="hover:text-black">Terms & Conditions</a>
                        </div>
                        <div>
                            © 2024. Haris&Co.
                        </div>
                    </div>
                </div>
            </footer>


        </div >
    );
};

export default Home;
