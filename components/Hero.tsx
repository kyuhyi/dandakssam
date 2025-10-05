'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 배경 비디오 */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/images/logo/herobackground.mp4" type="video/mp4" />
        </video>
        {/* 비디오 오버레이 (투명도 조정) */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* 메쉬 그라데이션 효과 */}
      <div className="absolute inset-0 opacity-20 z-0">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/30 rounded-full blur-3xl"
          style={{
            transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.15}px)`,
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/30 rounded-full blur-3xl"
          style={{
            transform: `translate(${-scrollY * 0.1}px, ${-scrollY * 0.15}px)`,
          }}
        />
      </div>

      {/* 콘텐츠 */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* 3D 단딱삼 로고 */}
        <div
          className="mb-12 flex justify-center relative"
          style={{
            transform: `translateY(${scrollY * 0.3}px)`,
            opacity: Math.max(0, 1 - scrollY / 500),
          }}
        >
          <div className="relative">
            {/* 배경 글로우 레이어 */}
            <div
              className="absolute inset-0 blur-3xl opacity-50"
              style={{
                background: 'linear-gradient(135deg, #4FC3F7 0%, #9C7BFF 50%, #6EE7B7 100%)',
              }}
            />

            {/* 메인 텍스트 */}
            <h2
              className="text-8xl md:text-9xl lg:text-[12rem] font-black tracking-tight relative"
              style={{
                background: 'linear-gradient(180deg, #E0F7FF 0%, #A8E4FF 20%, #4FC3F7 40%, #2BA3D4 60%, #1E88B8 80%, #4FC3F7 100%)',
                backgroundSize: '100% 200%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'subtleGoldShine 6s ease-in-out infinite, float 6s ease-in-out infinite',
                transform: 'perspective(1000px) rotateX(5deg)',
                textShadow: `
                  0 1px 0 #3FB0E8,
                  0 2px 0 #2FA0D8,
                  0 3px 0 #2090C8,
                  0 4px 0 #1080B8,
                  0 5px 0 #0070A8,
                  0 6px 0 #006098,
                  0 8px 10px rgba(0,0,0,0.5),
                  0 10px 15px rgba(0,0,0,0.4),
                  0 0 20px rgba(79,195,247,0.6),
                  0 0 40px rgba(79,195,247,0.4),
                  0 0 60px rgba(79,195,247,0.2)
                `,
                filter: 'brightness(1.15) saturate(1.3)',
              }}
            >
              단딱삼
            </h2>

            {/* 반짝임 효과 */}
            <div
              className="absolute top-0 left-0 w-full h-full pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                animation: 'shimmer 3s infinite',
              }}
            />
          </div>
        </div>

        <h1
          className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-2xl"
          style={{
            transform: `translateY(${scrollY * 0.2}px)`,
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.8), 0 0 40px rgba(79, 195, 247, 0.3)',
          }}
        >
          <span className="text-neon-blue">단</span> 하루! <span className="text-neon-blue">딱</span> 하나의 기능으로!
          <br />
          <span className="text-neon-blue">삼</span> 만원! 버는 프로젝트
        </h1>

        <p
          className="text-xl md:text-2xl text-gray-100 mb-12 max-w-3xl mx-auto drop-shadow-lg"
          style={{
            transform: `translateY(${scrollY * 0.15}px)`,
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)',
          }}
        >
          오늘 만든 MVP를 올리고, 내일 바로 실험하자.
          <br />
          링크 또는 이미지 1개면 충분.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`,
          }}
        >
          <Link
            href="/submit"
            className="px-8 py-4 bg-neon-blue text-white rounded-full font-semibold hover:bg-neon-blue/90 transition-all duration-200 hover:scale-105"
          >
            내 MVP 올리기
          </Link>
          <Link
            href="/gallery"
            className="px-8 py-4 glass border border-white/20 rounded-full font-semibold hover:bg-white/10 transition-all duration-200 hover:scale-105"
          >
            아이디어 구경하기
          </Link>
        </div>
      </div>

      {/* 스크롤 인디케이터 */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
