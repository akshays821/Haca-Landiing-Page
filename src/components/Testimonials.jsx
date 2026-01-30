import React, { useState } from 'react';
import Slider from 'react-slick';
import TestimonialCard from './TestimonialCard';
import VideoModal from './VideoModal';
import { testimonials } from '../data/testimonials';

const Testimonials = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [currentVideo, setCurrentVideo] = useState(null);

    const openModal = (videoId) => {
        setCurrentVideo(videoId);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setCurrentVideo(null);
    };

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: false,
        responsive: [
            {
                breakpoint: 1280,
                settings: {
                    slidesToShow: 3,
                }
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 3.2,
                    centerMode: false,
                    arrows: false,
                    dots: true
                }
            }
        ]
    };

    return (
        <section className="py-10 md:py-20 bg-black text-white">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl md:text-4xl font-bold mb-8 md:mb-12 text-center md:text-left">What Our Clients Say</h2>

                <div className="-mx-2">
                    <Slider {...settings}>
                        {testimonials.map(t => (
                            <TestimonialCard key={t.id} testimonial={t} onClick={openModal} />
                        ))}
                    </Slider>
                </div>
            </div>

            {modalOpen && (
                <VideoModal videoId={currentVideo} onClose={closeModal} />
            )}
        </section>
    );
};

export default Testimonials;
