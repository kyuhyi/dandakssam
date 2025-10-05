import { NextRequest, NextResponse } from 'next/server';
import type { Mvp } from '@/types';

// 목업 데이터 (실제로는 데이터베이스 사용)
let mvps: Mvp[] = [];

// GET /api/mvp - MVP 목록 조회
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get('category');
  const sort = searchParams.get('sort') || 'latest';
  const q = searchParams.get('q');

  let filteredMvps = mvps.filter((mvp) => mvp.status === 'approved');

  // 카테고리 필터
  if (category && category !== 'all') {
    filteredMvps = filteredMvps.filter((mvp) => mvp.category === category);
  }

  // 검색
  if (q) {
    filteredMvps = filteredMvps.filter((mvp) =>
      mvp.title.toLowerCase().includes(q.toLowerCase())
    );
  }

  // 정렬
  if (sort === 'latest') {
    filteredMvps.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } else if (sort === 'popular') {
    filteredMvps.sort((a, b) => b.likes - a.likes);
  }

  return NextResponse.json({
    success: true,
    data: filteredMvps,
    total: filteredMvps.length,
  });
}

// POST /api/mvp - MVP 제출
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 유효성 검증
    if (!body.title || !body.tagline || !body.core_feature || !body.revenue_hypothesis) {
      return NextResponse.json(
        { success: false, error: '필수 항목을 모두 입력해주세요.' },
        { status: 400 }
      );
    }

    if (!body.url && !body.image_url) {
      return NextResponse.json(
        { success: false, error: 'URL 또는 이미지를 제공해주세요.' },
        { status: 400 }
      );
    }

    // 새 MVP 생성
    const newMvp: Mvp = {
      id: Date.now().toString(),
      title: body.title,
      tagline: body.tagline,
      core_feature: body.core_feature,
      revenue_hypothesis: body.revenue_hypothesis,
      url: body.url,
      image_url: body.image_url,
      category: body.category || '기타',
      stack: body.stack ? body.stack.split(',').map((s: string) => s.trim()) : [],
      build_hours: Number(body.build_hours) || 0,
      likes: 0,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      submitterEmail: body.submitterEmail,
    };

    mvps.push(newMvp);

    return NextResponse.json({
      success: true,
      data: newMvp,
      message: '제출되었습니다. 검수 후 승인됩니다.',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: '제출 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
