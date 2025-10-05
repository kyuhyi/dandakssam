'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import MvpCard from '@/components/MvpCard';
import { dummyMvps } from '@/lib/dummy-data';

export default function MyPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) {
    return (
      <>
        <Navigation />
        <main className="pt-24 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">로그인이 필요합니다</h1>
            <button
              onClick={() => router.push('/login')}
              className="px-6 py-3 bg-neon-blue rounded-full hover:bg-neon-blue/90 transition-colors"
            >
              로그인하기
            </button>
          </div>
        </main>
      </>
    );
  }

  // TODO: 실제로는 user.email로 필터링된 MVP 목록 가져오기
  const myMvps = dummyMvps.slice(0, 3); // 임시로 처음 3개만 표시

  return (
    <>
      <Navigation />
      <main className="pt-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* 프로필 섹션 */}
          <div className="mb-12">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">
                  마이 <span className="text-neon-blue">페이지</span>
                </h1>
                <p className="text-gray-400">{user.email}</p>
              </div>
              <button
                onClick={logout}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                로그아웃
              </button>
            </div>

            {/* 통계 카드 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-card rounded-2xl border border-white/10">
                <div className="text-3xl font-bold text-neon-blue mb-2">
                  {myMvps.length}
                </div>
                <div className="text-gray-400">제출한 MVP</div>
              </div>

              <div className="p-6 bg-card rounded-2xl border border-white/10">
                <div className="text-3xl font-bold text-neon-blue mb-2">
                  {myMvps.reduce((sum, mvp) => sum + mvp.likes, 0)}
                </div>
                <div className="text-gray-400">총 좋아요</div>
              </div>

              <div className="p-6 bg-card rounded-2xl border border-white/10">
                <div className="text-3xl font-bold text-neon-blue mb-2">
                  {myMvps.reduce((sum, mvp) => sum + mvp.build_hours, 0)}시간
                </div>
                <div className="text-gray-400">총 제작 시간</div>
              </div>
            </div>
          </div>

          {/* 내가 제출한 MVP */}
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">
                내가 제출한 <span className="text-neon-blue">MVP</span>
              </h2>
              <button
                onClick={() => router.push('/submit')}
                className="px-6 py-3 bg-neon-blue rounded-full hover:bg-neon-blue/90 transition-colors"
              >
                + 새 MVP 제출
              </button>
            </div>

            {myMvps.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myMvps.map((mvp) => (
                  <MvpCard key={mvp.id} mvp={mvp} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-card rounded-2xl border border-white/10">
                <div className="text-6xl mb-4">📦</div>
                <p className="text-gray-400 mb-6">아직 제출한 MVP가 없습니다</p>
                <button
                  onClick={() => router.push('/submit')}
                  className="px-6 py-3 bg-neon-blue rounded-full hover:bg-neon-blue/90 transition-colors"
                >
                  첫 MVP 제출하기
                </button>
              </div>
            )}
          </section>

          {/* 구매한 MVP (예정) */}
          <section>
            <h2 className="text-2xl font-bold mb-6">
              구매한 <span className="text-neon-blue">소스코드</span>
            </h2>
            <div className="text-center py-20 bg-card rounded-2xl border border-white/10">
              <div className="text-6xl mb-4">🛒</div>
              <p className="text-gray-400">구매한 소스코드가 없습니다</p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
