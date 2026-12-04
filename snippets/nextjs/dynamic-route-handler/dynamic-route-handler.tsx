// app/api/users/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }) {
  const { id } = await params;

  const user = await db.user.findUnique({ where: { id } });
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, data: user });
}

export async function PATCH(request: NextRequest, { params }) {
  const { id } = await params;
  const body = await request.json();

  const user = await db.user.update({ where: { id }, data: body });
  return NextResponse.json({ success: true, data: user });
}

export async function DELETE(request: NextRequest, { params }) {
  const { id } = await params;

  await db.user.delete({ where: { id } });
  return NextResponse.json({ success: true }, { status: 200 });
}
