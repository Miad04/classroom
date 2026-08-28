import type { ClassroomResponse } from "../../types/classroom";
import { StatusBadge } from "../../components/ui";
import { DataTable } from "../../components/ui";

interface ClassroomTableProps {
  classrooms: ClassroomResponse[];
  loading: boolean;
  canManage: boolean;
  isAdmin: boolean;
  onEdit: (c: ClassroomResponse) => void;
  onDelete: (c: ClassroomResponse) => void;
}

const COLUMNS = [
  { key: "id", label: "ID" },
  { key: "code", label: "Mã lớp" },
  { key: "status", label: "Trạng thái" },
  { key: "time", label: "Thời gian" },
  { key: "capacity", label: "Sĩ số" },
];

export function ClassroomTable({
  classrooms,
  loading,
  canManage,
  isAdmin,
  onEdit,
  onDelete,
}: ClassroomTableProps) {
  const columns = canManage
    ? [...COLUMNS, { key: "actions", label: "Thao tác", align: "right" as const }]
    : COLUMNS;

  return (
    <DataTable
      loading={loading}
      empty={classrooms.length === 0}
      emptyMessage="Không tìm thấy lớp học nào."
      columns={columns}
    >
      {classrooms.map((c) => (
        <tr key={c.id} className="hover:bg-slate-50/60 transition">
          <td className="px-6 py-4 font-mono text-xs text-slate-400">{c.id}</td>
          <td className="px-6 py-4">
            <span className="px-2.5 py-1 bg-blue-50 text-blue-700 font-mono text-xs font-bold rounded-lg border border-blue-200">
              {c.code}
            </span>
          </td>
          <td className="px-6 py-4">
            <StatusBadge type="classroom" status={c.status} />
          </td>
          <td className="px-6 py-4 text-xs text-slate-500 font-medium">
            {c.startDate ? `${c.startDate} → ${c.endDate || "..."}` : "Chưa ấn định"}
          </td>
          <td className="px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-24 bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
                <div
                  className={`h-full ${c.currentEnrollments >= c.capacity ? "bg-rose-500" : "bg-blue-600"}`}
                  style={{ width: `${Math.min(100, (c.currentEnrollments / (c.capacity || 1)) * 100)}%` }}
                />
              </div>
              <span className="font-bold text-xs text-slate-800">
                {c.currentEnrollments} / {c.capacity}
              </span>
            </div>
          </td>
          {canManage && (
            <td className="px-6 py-4 text-right space-x-2">
              <button
                onClick={() => onEdit(c)}
                className="px-3 py-1.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition"
              >
                Sửa
              </button>
              {isAdmin && (
                <button
                  onClick={() => onDelete(c)}
                  className="px-3 py-1.5 text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl transition"
                >
                  Xóa
                </button>
              )}
            </td>
          )}
        </tr>
      ))}
    </DataTable>
  );
}

export default ClassroomTable;
