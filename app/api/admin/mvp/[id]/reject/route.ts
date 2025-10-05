import { NextRequest, NextResponse } from 'next/server';

// 목업 데이터 (실제로는 데이터베이스 사용)
let mvps: any[] = [];

// POST /api/admin/mvp/:id/reject - MVP 반려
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

  const body = await request.json();
  const reason = body.reason || '기타 사유';

  mvp.status = 'rejected';
  mvp.updatedAt = new Date().toISOString();

  // TODO: 반려 사유 이메일 전송
  if (mvp.submitterEmail) {
    console.log(`Send rejection email to ${mvp.submitterEmail} with reason: ${reason}`);
  }

  return NextResponse.json({
    success: true,
    data: mvp,
    message: `MVP가 반려되었습니다. 사유: ${reason}`,
  });
}
