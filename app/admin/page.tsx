'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import type { Mvp } from '@/types';

export default function AdminPage() {
  const [mvps] = useState<Mvp[]>([]); // 목업 데이터
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleApprove = async (id: string) => {
    // TODO: API 호출
    console.log('Approve', id);
    alert('승인되었습니다.');
  };

  const handleReject = async (id: string, reason: string) => {
    // TODO: API 호출
    console.log('Reject', id, reason);
    alert('반려되었습니다.');
  };

  const rejectReasons = [
    '상업적 광고',
    '불법 콘텐츠',
    '저작권 우려',
    '설명 불충분',
    '기타',
  ];

  const filteredMvps = mvps.filter((mvp) => {
    if (filter !== 'all' && mvp.status !== filter) return false;
    if (
      searchQuery &&
      !mvp.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <>
      <Navigation />
      <main className="pt-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">
            관리자 <span className="text-neon-blue">대시보드</span>
          </h1>

          {/* 필터 및 검색 */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === 'all'
                    ? 'bg-neon-blue text-white'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                전체
              </button>
              <button
                onClick={() => setFilter('pending')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === 'pending'
                    ? 'bg-yellow-500 text-white'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                대기중
              </button>
              <button
                onClick={() => setFilter('approved')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === 'approved'
                    ? 'bg-green-500 text-white'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                승인
              </button>
              <button
                onClick={() => setFilter('rejected')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filter === 'rejected'
                    ? 'bg-red-500 text-white'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                반려
              </button>
            </div>

            <input
              type="text"
              placeholder="제목으로 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-neon-blue"
            />
          </div>

          {/* MVP 목록 테이블 */}
          {filteredMvps.length > 0 ? (
            <div className="bg-card rounded-2xl border border-white/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        썸네일
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        제목
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        카테고리
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        제출일
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        상태
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">
                        작업
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredMvps.map((mvp) => (
                      <tr key={mvp.id} className="hover:bg-white/5">
                        <td className="px-6 py-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 rounded-lg flex items-center justify-center">
                            {mvp.image_url ? (
                              <img
                                src={mvp.image_url}
                                alt={mvp.title}
                                className="w-full h-full object-cover rounded-lg"
                              />
                            ) : (
                              <span className="text-2xl">🚀</span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium">{mvp.title}</p>
                            <p className="text-sm text-gray-400 line-clamp-1">
                              {mvp.tagline}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-neon-purple/20 text-neon-purple text-xs rounded-full">
                            {mvp.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-400">
                          {new Date(mvp.createdAt).toLocaleDateString('ko-KR')}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 text-xs rounded-full ${
                              mvp.status === 'pending'
                                ? 'bg-yellow-500/20 text-yellow-500'
                                : mvp.status === 'approved'
                                ? 'bg-green-500/20 text-green-500'
                                : 'bg-red-500/20 text-red-500'
                            }`}
                          >
                            {mvp.status === 'pending'
                              ? '대기중'
                              : mvp.status === 'approved'
                              ? '승인'
                              : '반려'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {mvp.status === 'pending' && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleApprove(mvp.id)}
                                className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white text-sm rounded-lg transition-colors"
                              >
                                승인
                              </button>
                              <button
                                onClick={() => {
                                  const reason = prompt(
                                    `반려 사유를 선택하세요:\n${rejectReasons
                                      .map((r, i) => `${i + 1}. ${r}`)
                                      .join('\n')}`
                                  );
                                  if (reason) handleReject(mvp.id, reason);
                                }}
                                className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded-lg transition-colors"
                              >
                                반려
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 bg-card rounded-2xl border border-white/10">
              <div className="text-6xl mb-4">📋</div>
              <p className="text-gray-500 text-lg">검수할 MVP가 없습니다.</p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
