'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Mvp } from '@/types';

interface MvpCardProps {
  mvp: Mvp;
}

export default function MvpCard({ mvp }: MvpCardProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(mvp.likes);
  const [copied, setCopied] = useState(false);

  const handleLike = () => {
    if (liked) {
      setLikeCount(likeCount - 1);
    } else {
      setLikeCount(likeCount + 1);
    }
    setLiked(!liked);
  };

  const handleShare = () => {
    const url = `${window.location.origin}/mvp/${mvp.id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group card bg-card rounded-2xl overflow-hidden border border-white/10 hover:border-neon-blue/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-neon-blue/20">
      {/* 썸네일 */}
      <Link href={`/mvp/${mvp.id}`}>
        <div className="relative h-48 bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 flex items-center justify-center">
          {mvp.image_url ? (
            <img
              src={mvp.image_url}
              alt={mvp.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-6xl">🚀</div>
          )}
        </div>
      </Link>

      {/* 콘텐츠 */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <Link href={`/mvp/${mvp.id}`}>
            <h3 className="text-xl font-semibold hover:text-neon-blue transition-colors">
              {mvp.title}
            </h3>
          </Link>
        </div>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{mvp.tagline}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-3 py-1 bg-neon-purple/20 text-neon-purple text-xs rounded-full">
            {mvp.category}
          </span>
          {mvp.stack.slice(0, 2).map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-white/10 text-gray-300 text-xs rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1 transition-colors ${
                liked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
              }`}
            >
              <svg
                className={`w-5 h-5 ${liked ? 'fill-current' : 'fill-none'}`}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <span>{likeCount}</span>
            </button>

            <button
              onClick={handleShare}
              className={`flex items-center gap-1 transition-colors ${
                copied ? 'text-neon-green' : 'text-gray-400 hover:text-neon-blue'
              }`}
              title="링크 복사"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                />
              </svg>
              {copied && <span className="text-xs">복사됨!</span>}
            </button>
          </div>

          <span className="text-gray-500">{mvp.build_hours}h</span>
        </div>
      </div>
    </div>
  );
}
