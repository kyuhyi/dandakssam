'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { dummyMvps } from '@/lib/dummy-data';
import type { Mvp } from '@/types';

export default function MvpDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  // 더미 데이터에서 찾기
  const mvp = dummyMvps.find(m => m.id === id);
  const [liked, setLiked] = useState(false);

  const handlePurchase = () => {
    // TODO: 토스페이먼츠 MCP 연동
    alert('토스페이먼츠 결제 기능 준비 중입니다!\n₩30,000 결제 예정');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('링크가 복사되었습니다!');
  };

  if (!mvp) {
    return (
      <>
        <Navigation />
        <main className="pt-24 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-gray-500 text-lg">MVP를 찾을 수 없습니다.</p>
              <button
                onClick={() => router.push('/gallery')}
                className="mt-6 px-6 py-3 bg-neon-blue rounded-full hover:bg-neon-blue/90 transition-colors"
              >
                갤러리로 돌아가기
              </button>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navigation />
      <main className="pt-24 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* 헤더 */}
          <div className="mb-8">
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-4xl md:text-5xl font-bold">{mvp.title}</h1>
              <div className="flex gap-2">
                <button
                  onClick={() => setLiked(!liked)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    liked
                      ? 'bg-red-500 text-white'
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  ❤️ {mvp.likes}
                </button>
                <button
                  onClick={handleShare}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                >
                  🔗 공유
                </button>
              </div>
            </div>
            <p className="text-xl text-gray-400">{mvp.tagline}</p>
          </div>

          {/* 썸네일/데모링크 */}
          <div className="mb-8">
            {mvp.image_url ? (
              <img
                src={mvp.image_url}
                alt={mvp.title}
                className="w-full rounded-2xl"
              />
            ) : mvp.url ? (
              <div className="p-8 bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 rounded-2xl">
                <a
                  href={mvp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-blue hover:underline text-lg"
                >
                  🔗 데모 보기: {mvp.url}
                </a>
              </div>
            ) : null}
          </div>

          {/* 구매 버튼 */}
          <div className="mb-8 flex gap-4">
            <button
              onClick={handlePurchase}
              className="flex-1 px-8 py-4 bg-neon-blue text-white rounded-full font-semibold hover:bg-neon-blue/90 transition-all duration-200 hover:scale-105 text-lg"
            >
              💳 소스코드 구매하기 - ₩30,000
            </button>
          </div>

          {/* 정보 카드들 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* 핵심 기능 */}
            <div className="p-6 bg-card rounded-2xl border border-white/10">
              <h2 className="text-xl font-semibold mb-4 text-neon-blue">
                핵심 기능
              </h2>
              <p className="text-gray-300 whitespace-pre-wrap">
                {mvp.core_feature}
              </p>
            </div>

            {/* 수익 가설 */}
            <div className="p-6 bg-card rounded-2xl border border-white/10">
              <h2 className="text-xl font-semibold mb-4 text-neon-green">
                하루 3만원 전략
              </h2>
              <p className="text-gray-300 whitespace-pre-wrap">
                {mvp.revenue_hypothesis}
              </p>
            </div>
          </div>

          {/* 제작 정보 */}
          <div className="p-6 bg-card rounded-2xl border border-white/10 mb-8">
            <h2 className="text-xl font-semibold mb-4">제작 정보</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-500">카테고리</p>
                <p className="font-medium">{mvp.category}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">작업 시간</p>
                <p className="font-medium">{mvp.build_hours}시간</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">등록일</p>
                <p className="font-medium">
                  {new Date(mvp.createdAt).toLocaleDateString('ko-KR')}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">좋아요</p>
                <p className="font-medium">{mvp.likes}</p>
              </div>
            </div>

            {mvp.stack.length > 0 && (
              <div className="mt-6">
                <p className="text-sm text-gray-500 mb-2">사용 스택/툴</p>
                <div className="flex flex-wrap gap-2">
                  {mvp.stack.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-white/10 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
