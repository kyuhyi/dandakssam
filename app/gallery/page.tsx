'use client';

import { useState, useMemo } from 'react';
import Navigation from '@/components/Navigation';
import MvpCard from '@/components/MvpCard';
import { dummyMvps } from '@/lib/dummy-data';
import type { Mvp, MvpCategory, SortOption } from '@/types';

const categories: MvpCategory[] = [
  '자동화',
  '크롤링',
  '이미지/영상',
  '교육',
  '생산성',
  '마케팅',
  '기타',
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<MvpCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('latest');

  // 필터링 및 정렬
  const filteredMvps = useMemo(() => {
    let filtered = [...dummyMvps];

    // 카테고리 필터
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((mvp) => mvp.category === selectedCategory);
    }

    // 정렬
    if (sortBy === 'latest') {
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === 'popular') {
      filtered.sort((a, b) => b.likes - a.likes);
    }

    return filtered;
  }, [selectedCategory, sortBy]);

  return (
    <>
      <Navigation />
      <main className="pt-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">
            MVP <span className="text-neon-blue">갤러리</span>
          </h1>

          {/* 필터 및 정렬 */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-2">카테고리</label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-neon-blue text-white'
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  전체
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category
                        ? 'bg-neon-blue text-white'
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full md:w-48">
              <label className="block text-sm font-medium mb-2">정렬</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-neon-blue"
              >
                <option value="latest">최신순</option>
                <option value="popular">인기순</option>
              </select>
            </div>
          </div>

          {/* MVP 목록 */}
          {filteredMvps.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMvps.map((mvp) => (
                <MvpCard key={mvp.id} mvp={mvp} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📦</div>
              <p className="text-gray-500 text-lg">
                해당 카테고리에 등록된 MVP가 없습니다.
              </p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
