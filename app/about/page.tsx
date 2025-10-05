import Navigation from '@/components/Navigation';

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="pt-24 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">
            About <span className="text-neon-blue">프로젝트</span>
          </h1>

          {/* 프로젝트 철학 */}
          <section className="mb-12">
            {/* 프로필 이미지 */}
            <div className="flex justify-center mb-8">
              <img
                src="/images/logo/KakaoTalk_20251001_133201053.jpg"
                alt="프로필"
                className="w-full max-w-4xl h-auto rounded-[2%] transition-all duration-500 hover:scale-105 hover:rotate-2"
                style={{
                  boxShadow: '0 0 30px rgba(255, 255, 255, 0.3), 0 0 60px rgba(255, 255, 255, 0.2)',
                }}
              />
            </div>

            <h2 className="text-2xl font-semibold mb-4 text-neon-blue">
              프로젝트 철학
            </h2>
            <div className="prose prose-invert max-w-none">
              <p className="text-gray-300 leading-relaxed mb-4">
                <strong className="text-neon-blue">단 하루</strong>만에,{' '}
                <strong className="text-neon-blue">딱 하나의 기능</strong>으로,{' '}
                <strong className="text-neon-blue">삼 만원</strong>을 버는
                프로젝트를 만들어보세요.
              </p>
              <p className="text-gray-300 leading-relaxed">
                완벽한 서비스를 만들려고 하지 마세요. 핵심 가치를 전달하는 최소
                기능만 빠르게 만들고, 실험하고, 배우세요. 바로 이것이 바이브코딩의
                정신입니다.
              </p>
            </div>
          </section>

          {/* 제출 가이드 */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-neon-blue">
              제출 가이드
            </h2>
            <div className="space-y-4">
              <div className="p-4 bg-card rounded-lg border border-white/10">
                <h3 className="font-semibold mb-2 text-neon-blue">
                  1. 단일 기능에 집중하세요
                </h3>
                <p className="text-gray-400 text-sm">
                  하나의 명확한 문제를 해결하는 하나의 기능만 구현하세요. 복잡한
                  시스템보다 심플한 솔루션이 낫습니다.
                </p>
              </div>

              <div className="p-4 bg-card rounded-lg border border-white/10">
                <h3 className="font-semibold mb-2 text-neon-blue">
                  2. 하루 안에 완성하세요
                </h3>
                <p className="text-gray-400 text-sm">
                  24시간 이내에 만들 수 있어야 합니다. 빠른 실행과 학습이
                  목표입니다.
                </p>
              </div>

              <div className="p-4 bg-card rounded-lg border border-white/10">
                <h3 className="font-semibold mb-2 text-neon-blue">
                  3. 수익 가설을 세우세요
                </h3>
                <p className="text-gray-400 text-sm">
                  하루 3만원을 어떻게 벌 수 있을지 구체적인 전략을 생각해보세요.
                  실현 가능성보다 창의성이 중요합니다.
                </p>
              </div>

              <div className="p-4 bg-card rounded-lg border border-white/10">
                <h3 className="font-semibold mb-2 text-neon-blue">
                  4. URL 또는 이미지로 공유하세요
                </h3>
                <p className="text-gray-400 text-sm">
                  배포된 URL이나 대표 이미지 1개로 핵심을 보여주세요. 간단할수록
                  좋습니다.
                </p>
              </div>
            </div>
          </section>

          {/* 규칙 */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-neon-blue">
              커뮤니티 규칙
            </h2>
            <div className="bg-card rounded-lg border border-white/10 p-6">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-neon-blue">✅</span>
                  <p className="text-gray-300">
                    교육 및 학습 목적의 MVP, 합법적인 실험
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-red-500">❌</span>
                  <p className="text-gray-300">
                    저작권 침해, 불법 수익, 사행성, 성인물, 개인정보 수집용 링크
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                부적절한 콘텐츠는 관리자 검수 시 반려되며, 반려 사유가 자동으로
                전송됩니다.
              </p>
            </div>
          </section>

          {/* 카테고리 예시 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-neon-blue">
              카테고리 예시
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                '자동화',
                '크롤링',
                '이미지/영상',
                '교육',
                '생산성',
                '마케팅',
                '기타',
              ].map((category) => (
                <div
                  key={category}
                  className="p-3 bg-white/10 rounded-lg text-center"
                >
                  {category}
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
