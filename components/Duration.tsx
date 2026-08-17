"use client";

import { formatDuration } from "@/lib/duration";

export function Duration({ startDate, endDate }: { startDate: string; endDate: string | null }) {
  return <>{formatDuration(startDate, endDate)}</>;
}
