'use client';

import { useState } from 'react';
import Navigation from '@/components/Navigation';
import type { MvpCategory } from '@/types';

const categories: MvpCategory[] = [
  '자동화',
  '크롤링',
  '이미지/영상',
  '교육',
  '생산성',
  '마케팅',
  '기타',
];

export default function SubmitPage() {
  const [formData, setFormData] = useState({
    title: '',
    tagline: '',
    core_feature: '',
    revenue_hypothesis: '',
    url: '',
    category: '자동화' as MvpCategory,
    build_hours: '',
    stack: '',
    submitterEmail: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: API 호출
    await new Promise((resolve) => setTimeout(resolve, 1000));

    alert('제출되었습니다! 검수 후 승인됩니다.');
    setIsSubmitting(false);
  };

  return (
    <>
      <Navigation />
      <main className="pt-24 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            내 MVP <span className="text-neon-blue">올리기</span>
          </h1>
          <p className="text-gray-400 mb-8">
            하루 만에 만든 단일 기능 MVP를 공유하세요
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 제목 */}
            <div>
              <label className="block text-sm font-medium mb-2">
                제목 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="하루 만에 만든 한 기능 리사이즈 봇"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-neon-blue"
              />
            </div>

            {/* 한줄 설명 */}
            <div>
              <label className="block text-sm font-medium mb-2">
                한줄 설명 (최대 80자) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                maxLength={80}
                placeholder="PNG만 던지면 1초 컷! 인스타 리사이즈"
                value={formData.tagline}
                onChange={(e) =>
                  setFormData({ ...formData, tagline: e.target.value })
                }
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-neon-blue"
              />
              <p className="text-sm text-gray-500 mt-1">
                {formData.tagline.length}/80
              </p>
            </div>

            {/* 핵심 기능 */}
            <div>
              <label className="block text-sm font-medium mb-2">
                핵심 기능 (1~3줄) <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows={3}
                placeholder="이미지 업로드 → 자동 리사이즈 → 다운로드"
                value={formData.core_feature}
                onChange={(e) =>
                  setFormData({ ...formData, core_feature: e.target.value })
                }
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-neon-blue resize-none"
              />
            </div>

            {/* 수익 가설 */}
            <div>
              <label className="block text-sm font-medium mb-2">
                하루 3만원은 이렇게 <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows={3}
                placeholder="소상공 SNS 매니저 대상 월 구독 3천원, 10명=하루 3만원 목표"
                value={formData.revenue_hypothesis}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    revenue_hypothesis: e.target.value,
                  })
                }
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-neon-blue resize-none"
              />
            </div>

            {/* URL 또는 이미지 */}
            <div>
              <label className="block text-sm font-medium mb-2">
                URL 또는 대표 이미지 <span className="text-red-500">*</span>
              </label>
              <input
                type="url"
                placeholder="https://example.com"
                value={formData.url}
                onChange={(e) =>
                  setFormData({ ...formData, url: e.target.value })
                }
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-neon-blue mb-2"
              />
              <div className="text-center text-gray-500 text-sm my-2">또는</div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setImageFile(e.target.files ? e.target.files[0] : null)
                }
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-neon-blue"
              />
              <p className="text-sm text-gray-500 mt-1">
                URL 또는 이미지 1개만 올려 주세요
              </p>
            </div>

            {/* 카테고리 */}
            <div>
              <label className="block text-sm font-medium mb-2">
                카테고리 <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value as MvpCategory,
                  })
                }
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-neon-blue"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* 제작 시간 */}
            <div>
              <label className="block text-sm font-medium mb-2">
                제작 시간 (시간) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                required
                min="1"
                max="24"
                placeholder="6"
                value={formData.build_hours}
                onChange={(e) =>
                  setFormData({ ...formData, build_hours: e.target.value })
                }
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-neon-blue"
              />
            </div>

            {/* 스택/툴 */}
            <div>
              <label className="block text-sm font-medium mb-2">
                스택/툴 (쉼표로 구분)
              </label>
              <input
                type="text"
                placeholder="Next.js, Tailwind, Vercel"
                value={formData.stack}
                onChange={(e) =>
                  setFormData({ ...formData, stack: e.target.value })
                }
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-neon-blue"
              />
            </div>

            {/* 이메일 */}
            <div>
              <label className="block text-sm font-medium mb-2">
                이메일 (선택)
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                value={formData.submitterEmail}
                onChange={(e) =>
                  setFormData({ ...formData, submitterEmail: e.target.value })
                }
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-neon-blue"
              />
              <p className="text-sm text-gray-500 mt-1">
                승인 알림을 받으시려면 이메일을 입력하세요
              </p>
            </div>

            {/* 제출 버튼 */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-neon-blue text-white rounded-lg font-semibold hover:bg-neon-blue/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? '제출 중...' : '제출하기'}
            </button>

            <p className="text-sm text-gray-500 text-center">
              보통 몇 시간 내 승인돼요. 부적절한 내용은 반려될 수 있어요.
            </p>
          </form>
        </div>
      </main>
    </>
  );
}
