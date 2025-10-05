import { NextRequest, NextResponse } from 'next/server';

// 목업 데이터 (실제로는 데이터베이스 사용)
let mvps: any[] = [];

// POST /api/admin/mvp/:id/approve - MVP 승인
export async function POST(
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

  mvp.status = 'approved';
  mvp.updatedAt = new Date().toISOString();

  // TODO: 이메일 알림 전송
  if (mvp.submitterEmail) {
    console.log(`Send approval email to ${mvp.submitterEmail}`);
  }

  return NextResponse.json({
    success: true,
    data: mvp,
    message: 'MVP가 승인되었습니다.',
  });
}
