"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowRight, Clock, User } from "lucide-react";
import Link from "next/link";
import { PremiumBackground } from "./PremiumBackground";
import type { BlogCard } from "@/lib/blog/data";
import { canOptimize } from "@/lib/blog/image";

export function BlogPage({ posts }: { posts: BlogCard[] }) {
  return (
    <div className="min-h-screen bg-[#fafbfe] pt-32 pb-20">
      <PremiumBackground variant="luxury" />
      <div className="max-w-6xl mx-auto px-6 lg:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100/80 backdrop-blur-sm border border-purple-200/50 mb-6">
            <span className="text-[#7C3AED] text-sm font-bold tracking-widest uppercase">Fovestta Insights</span>
          </div>
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
            Latest from our <span className="bg-gradient-to-r from-[#6B46FF] to-[#3B82F6] bg-clip-text text-transparent">Blog</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Insights, strategies, and industry news to help you build a better workplace.
          </p>
        </motion.div>

        {posts.length === 0 && (
          <p className="text-center text-gray-500 text-lg">New articles are on the way. Check back soon.</p>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((blog, idx) => (
            <motion.article
              key={blog.slug}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.6, delay: Math.min(idx, 6) * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_60px_-15px_rgba(107,70,255,0.2)] transition-all duration-500 border border-gray-100 flex flex-col"
              style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
              whileHover={{ scale: 1.02, rotateY: 2 }}
            >
              <div className="relative h-[240px] overflow-hidden">
                <Image
                  src={blog.cardImage}
                  unoptimized={!canOptimize(blog.cardImage)}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-[#6B46FF] uppercase tracking-wider shadow-sm">
                    {blog.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#6B46FF] transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-gray-500 mb-6 line-clamp-3 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm text-gray-400 font-medium mb-6 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {blog.author}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {blog.readTime}
                    </div>
                  </div>
                  <Link href={`/blog/${blog.slug}`} className="flex items-center gap-2 text-[#6B46FF] font-bold group-hover:gap-3 transition-all">
                    Read Article <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}