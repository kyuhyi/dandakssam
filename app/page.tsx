'use client';

import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import MvpCard from '@/components/MvpCard';
import { dummyMvps } from '@/lib/dummy-data';

export default function Home() {
  // 인기순 정렬 (좋아요 많은 순) 상위 9개
  const topMvps = [...dummyMvps]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 9);

  return (
    <>
      <Navigation />
      <main>
        <Hero />

        {/* 탑 제출물 섹션 */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              오늘의 <span className="text-neon-blue">3만원 전략</span>
            </h2>
            <p className="text-center text-gray-400 mb-12">
              하루 만에 만든 바이브코더들의 MVP버전을 확인해보세요
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topMvps.map((mvp) => (
                <MvpCard key={mvp.id} mvp={mvp} />
              ))}
            </div>
          </div>
        </section>

        {/* 이메일 알림 구독 섹션 */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              신규 MVP 알림 받기
            </h2>
            <p className="text-gray-400 mb-8">
              새로운 아이디어가 올라오면 가장 먼저 알려드릴게요
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="이메일 주소를 입력하세요"
                className="flex-1 px-6 py-4 bg-bg border border-white/20 rounded-full focus:outline-none focus:border-neon-blue transition-colors"
                required
              />
              <button
                type="submit"
                className="px-8 py-4 bg-neon-blue text-white rounded-full font-semibold hover:bg-neon-blue/90 transition-all duration-200 hover:scale-105"
              >
                구독하기
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* 푸터 */}
      <footer className="bg-card border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* 로고 및 회사 정보 */}
            <div className="space-y-4">
              <img
                src="/images/logo/bsd-white.png"
                alt="BSD 로고"
                className="h-10 w-auto object-contain"
              />
              <div className="text-sm text-gray-400 space-y-2">
                <p className="font-semibold text-white">구이와쏘니 (BSD)</p>
                <p>경기도 화성시 병점노을5로 20</p>
                <p>골든스퀘어2차 1201~1202호</p>
                <p className="pt-2">
                  <a href="mailto:ifo@bsdclasses.com" className="hover:text-neon-blue transition-colors">
                    ifo@bsdclasses.com
                  </a>
                </p>
                <p>
                  <a href="tel:010-8284-8258" className="hover:text-neon-blue transition-colors">
                    010-8284-8258
                  </a>
                </p>
              </div>
            </div>

            {/* 링크 */}
            <div className="space-y-4">
              <h3 className="font-semibold text-white">바로가기</h3>
              <div className="flex flex-col gap-3 text-sm text-gray-400">
                <a href="/about" className="hover:text-white transition-colors">
                  소개
                </a>
                <a href="/gallery" className="hover:text-white transition-colors">
                  갤러리
                </a>
                <a href="/submit" className="hover:text-white transition-colors">
                  제출하기
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  문의하기
                </a>
              </div>
            </div>

            {/* SNS */}
            <div className="space-y-4">
              <h3 className="font-semibold text-white">소셜 미디어</h3>
              <div className="flex gap-4">
                {/* YouTube */}
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>

                {/* Instagram */}
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-pink-600 transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                  </svg>
                </a>

                {/* Threads */}
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-black transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142l-.126.742c-.96-.15-1.95-.213-2.894-.185-1.16.066-2.095.406-2.78.998-.632.548-.96 1.283-.919 2.062.037.845.463 1.497 1.205 1.839.656.303 1.473.42 2.297.37 1.255-.073 2.236-.57 2.915-1.477.582-.78.951-1.84 1.097-3.154.027-.253.038-.51.038-.767.01-.82-.072-1.635-.253-2.423-.224-.943-.596-1.791-1.107-2.52a5.753 5.753 0 0 0-1.843-1.717c-1.348-.82-2.977-1.233-4.84-1.233h-.026c-1.863 0-3.492.413-4.84 1.233a5.754 5.754 0 0 0-1.843 1.717c-.511.729-.883 1.577-1.107 2.52-.181.788-.263 1.603-.253 2.423 0 .257.011.514.038.767.146 1.314.515 2.374 1.097 3.154.679.907 1.66 1.404 2.915 1.477.824.05 1.641-.067 2.297-.37.742-.342 1.168-.994 1.205-1.839.04-.779-.287-1.514-.919-2.062-.685-.592-1.62-.932-2.78-.998-.944-.028-1.934.035-2.894.185l-.126-.742a13.853 13.853 0 0 1 3.02-.142c1.464.084 2.703.531 3.583 1.29.922.798 1.395 1.893 1.33 3.083-.067 1.225-.689 2.276-1.752 2.964-.898.583-2.057.866-3.259.801-1.59-.086-2.844-.688-3.73-1.79-.662-.826-1.092-1.92-1.284-3.272-.761.45-1.324 1.04-1.634 1.75-.528 1.205-.557 3.185 1.09 4.798 1.442 1.414 3.177 2.025 5.8 2.045z"/>
                  </svg>
                </a>

                {/* Naver Blog */}
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-green-600 transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.273 12.845L7.376 0H0v24h7.726V11.156L16.624 24H24V0h-7.727v12.845z"/>
                  </svg>
                </a>

                {/* Naver Cafe */}
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-green-500 transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.5 3h7c.828 0 1.5.672 1.5 1.5v15c0 .828-.672 1.5-1.5 1.5h-7c-.828 0-1.5-.672-1.5-1.5v-15C7 3.672 7.672 3 8.5 3zm-.5 2v14h8V5H8zm2 3h4v2h-4V8zm0 3h4v2h-4v-2z"/>
                  </svg>
                </a>

                {/* KakaoTalk Open Chat */}
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3c5.799 0 10.5 3.664 10.5 8.185 0 4.52-4.701 8.184-10.5 8.184a13.5 13.5 0 0 1-1.727-.11l-4.408 2.883c-.501.265-.678.236-.472-.413l.892-3.678c-2.88-1.46-4.785-3.99-4.785-6.866C1.5 6.665 6.201 3 12 3zm5.907 8.06l1.47-1.424a.472.472 0 0 0-.656-.678l-1.928 1.866V9.282a.472.472 0 0 0-.944 0v2.557a.471.471 0 0 0 0 .222V13.5a.472.472 0 0 0 .944 0v-1.363l.427-.413 1.428 2.033a.472.472 0 1 0 .773-.543l-1.514-2.155zm-2.958 1.924h-1.46V9.297a.472.472 0 0 0-.943 0v4.159c0 .26.21.472.471.472h1.932a.472.472 0 1 0 0-.944zm-5.857-1.092l.696-1.707.638 1.707H9.092zm2.523.488l.002-.016a.469.469 0 0 0-.127-.32l-1.046-2.8a.69.69 0 0 0-.627-.474.696.696 0 0 0-.653.447l-1.661 4.075a.472.472 0 0 0 .874.357l.33-.813h2.07l.293.801a.472.472 0 1 0 .886-.325l-.341-.932zM8.293 9.302a.472.472 0 0 0-.471-.472H5.136a.472.472 0 1 0 0 .944h1.01v3.736a.472.472 0 0 0 .944 0V9.774h1.01c.261 0 .472-.212.472-.472z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* 하단 정보 */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <div>
              © 2024 구이와쏘니 (BSD). All rights reserved.
            </div>

            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                이용약관
              </a>
              <button
                onClick={() => alert('개인정보처리방침 동의')}
                className="hover:text-white transition-colors"
              >
                개인정보처리방침
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
