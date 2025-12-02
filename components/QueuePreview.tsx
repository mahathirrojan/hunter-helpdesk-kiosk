"use client";

import React from "react";
import type { Entry } from "./useLocalQueue";
import { formatTime } from "./useLocalQueue";

type Props = {
  entries: Entry[]; // FIFO already
};

export default function QueuePreview({ entries }: Props) {
  // Split into two lines
  const staffFaculty = entries.filter(
    (e) => e.role === "Staff" || e.role === "Faculty"
  );

  const students = entries.filter((e) => e.role === "Student");

  const isEmpty = staffFaculty.length === 0 && students.length === 0;
  return(
    <div className="rounded-2xl shadow p-6 bg-white">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-semibold">Live Queue</h2>
        <span className="text-sm text-slate-500">
          Staff/Faculty prioritized · Oldest first within each line
        </span>
      </div>

      {isEmpty && (
        <p className="text-slate-500">No one has checked in yet.</p>
      )}

      {/* 🔹 Staff / Faculty Line */}
      {staffFaculty.length > 0 && (
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-slate-700 mb-2">
            Staff / Faculty Line
          </h3>
          <div className="space-y-3 max-h-[260px] overflow-auto pr-2">
            {staffFaculty.map((e) => (
              <div key={e.id} className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="font-medium text-lg">{e.nameOrNetId}</div>
                  <div className="text-sm text-slate-500">
                    {formatTime(e.ts)}
                  </div>
                </div>
                <div className="text-sm text-slate-600 mt-1">
                  EMPLID {e.emplid} · {e.role} · {e.purpose}
                </div>
                {e.details && (
                  <div className="text-sm text-slate-700 mt-1">
                    {e.details}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 🔹 Student Line */}
      {students.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-slate-700 mb-2">
            Student Line
          </h3>
          <div className="space-y-3 max-h-[260px] overflow-auto pr-2">
            {students.map((e) => (
              <div key={e.id} className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="font-medium text-lg">{e.nameOrNetId}</div>
                  <div className="text-sm text-slate-500">
                    {formatTime(e.ts)}
                  </div>
                </div>
                <div className="text-sm text-slate-600 mt-1">
                  EMPLID {e.emplid} · {e.role} · {e.purpose}
                </div>
                {e.details && (
                  <div className="text-sm text-slate-700 mt-1">
                    {e.details}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}