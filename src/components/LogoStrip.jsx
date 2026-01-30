import React from 'react';

const LogoStrip = () => {
    // Using placeholder logic for the strip, mimicking the layout
    const logos = Array(18).fill(null);

    return (
        <section className="py-12 bg-black border-y border-white/10 overflow-hidden">
            <div className="container mx-auto px-6">
                <img
                    src="/assets/images/blk.png"
                    alt="Clients"
                    className="w-full h-auto opacity-80 hover:opacity-100 transition-opacity duration-300"
                />
            </div>
        </section>
    );
};

export default LogoStrip;
