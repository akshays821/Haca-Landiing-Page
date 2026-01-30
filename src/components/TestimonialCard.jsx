import React from 'react';
import { Play } from 'lucide-react';

const TestimonialCard = ({ testimonial, onClick }) => {
    return (
        <div
            className="px-2 cursor-pointer group"
            onClick={() => onClick(testimonial.videoId)}
        >
            <div className="relative overflow-hidden rounded-xl aspect-square mb-3">
                <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Play Button - Top Right inside image */}
                <div className="absolute top-3 right-3 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-black/30 backdrop-blur-md p-2 rounded-full hover:bg-black/50 transition-colors border border-white/20">
                        <Play className="text-white fill-white w-3 h-3 md:w-6 md:h-6" />
                    </div>
                </div>
            </div>

            {/* Content Below Image */}
            <div className="text-left pl-1">
                <h3 className="text-xs md:text-lg font-bold text-white leading-tight truncate">{testimonial.name}</h3>
                <p className="text-gray-400 text-[8px] md:text-sm mt-0.5 md:mt-1 uppercase tracking-wider font-medium truncate">{testimonial.role}</p>
            </div>
        </div>
    );
};

export default TestimonialCard;
