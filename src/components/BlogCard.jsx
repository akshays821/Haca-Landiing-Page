import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
    return (
        <Link to={`/blog/${blog.id}`} className="block group h-full">
            <div className="bg-[#111] overflow-hidden rounded-xl border border-white/5 transition-colors hover:border-white/20 h-full flex flex-col">
                <div className="aspect-square md:aspect-[16/9] overflow-hidden">
                    <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </div>
                <div className="p-2 md:p-6 flex flex-col flex-grow">
                    <p className="text-sm text-gray-400 mb-2 hidden md:block">Web Development & UI/UX</p>
                    <h3 className="text-[10px] md:text-xl font-semibold mb-1 md:mb-3 group-hover:underline decoration-white/50 underline-offset-4 line-clamp-2 leading-tight">{blog.title}</h3>
                    <span className="text-[8px] md:text-xs font-medium uppercase tracking-wider text-gray-500 border border-gray-700 px-1 py-0.5 md:px-2 md:py-1 rounded w-fit mt-auto md:mt-0 block">
                        {blog.date} <span className="hidden md:inline"> &nbsp;.&nbsp; {blog.readTime}</span>
                    </span>
                </div>
            </div>
        </Link>
    );
};

export default BlogCard;
