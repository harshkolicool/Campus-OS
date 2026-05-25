import { NextResponse } from "next/server";
import { notifications } from "@/data/demoData";

export async function GET() {
  return NextResponse.json({ notifications });
}

export async function PATCH(request: Request) {
  const body = (await request.json()) as { id?: string; read?: boolean };
  return NextResponse.json({
    notification: {
      ...(notifications.find((item) => item.id === body.id) ?? notifications[0]),
      read: body.read ?? true
    }
  });
}
