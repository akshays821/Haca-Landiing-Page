import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { blogs } from '../data/blogs';

const BlogDetail = () => {
    const { id } = useParams();
    const blog = blogs.find(b => b.id === parseInt(id));

    if (!blog) return <div className="text-center text-white p-20">Blog not found</div>;

    return (
        <div className="min-h-screen bg-black text-white p-4 pt-24 md:p-8 md:pt-32">
            <div className="max-w-4xl mx-auto">
                <Link to="/" className="text-sm font-medium uppercase tracking-wider text-gray-400 hover:text-white mb-8 inline-block border-b border-gray-700 pb-1">← Back to Home</Link>

                <h1 className="text-2xl md:text-5xl font-bold mb-4 md:mb-8 leading-tight">{blog.title}</h1>
                <p className="text-gray-400 text-xs md:text-sm mb-8 md:mb-12 uppercase tracking-wide">{blog.date} • {blog.readTime}</p>

                <img src={blog.image} alt={blog.title} className="w-full h-48 md:h-[500px] object-cover rounded-xl mb-8 md:mb-16" />

                <div className="max-w-2xl mx-auto">
                    <p className="text-base md:text-xl leading-relaxed text-gray-300">
                        {blog.content}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BlogDetail;
