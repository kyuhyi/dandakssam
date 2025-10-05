import { NextRequest, NextResponse } from 'next/server';

// 목업 데이터 (실제로는 데이터베이스 사용)
let mvps: any[] = [];

// GET /api/mvp/:id - MVP 상세 조회
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const mvp = mvps.find((m) => m.id === params.id);

  if (!mvp) {
    return NextResponse.json(
      { success: false, error: 'MVP를 찾을 수 없습니다.' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: mvp,
  });
}

// PATCH /api/mvp/:id/like - 좋아요
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const mvp = mvps.find((m) => m.id === params.id);

  if (!mvp) {
    return NextResponse.json(
      { success: false, error: 'MVP를 찾을 수 없습니다.' },
      { status: 404 }
    );
  }

  const body = await request.json();
  const action = body.action; // 'like' or 'unlike'

  if (action === 'like') {
    mvp.likes += 1;
  } else if (action === 'unlike') {
    mvp.likes = Math.max(0, mvp.likes - 1);
  }

  return NextResponse.json({
    success: true,
    data: mvp,
  });
}
