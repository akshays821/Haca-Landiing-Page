import React, { useState, useEffect } from 'react';

const Clock = ({ label, timezone, className = "" }) => {
    const [time, setTime] = useState("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            // "en-US" with proper options for AM/PM execution
            const timeString = now.toLocaleTimeString('en-US', {
                timeZone: timezone,
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
            });
            setTime(timeString);
        };

        updateTime();
        const timer = setInterval(updateTime, 1000);
        return () => clearInterval(timer);
    }, [timezone]);

    return (
        <div className={`font-mono text-sm md:text-2xl border-0 md:border md:border-white/20 bg-transparent md:backdrop-blur-sm px-0 md:px-8 py-0 md:py-3 md:rounded-full flex items-center gap-2 md:gap-3 text-gray-400 md:text-white ${className}`}>
            <span className="font-bold text-white">{label}</span>
            <span className="font-light opacity-80 text-white">:</span>
            <span className="text-white">{time}</span>
        </div>
    );
};

export default Clock;
