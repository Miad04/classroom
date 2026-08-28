import type { EnrollmentResponse } from "../../types/enrollment";
import { StatusBadge, DataTable } from "../../components/ui";

interface EnrollmentTableProps {
  enrollments: EnrollmentResponse[];
  loading: boolean;
  canManage: boolean;
  isStudent?: boolean;
  onCancel: (id: number, name: string) => void;
}

export function EnrollmentTable({ enrollments, loading, canManage, isStudent = false, onCancel }: EnrollmentTableProps) {
  const columns = isStudent
    ? [
        { key: "id", label: "Mã GD" },
        { key: "classroom", label: "Lớp học" },
        { key: "date", label: "Ngày ghi danh" },
        { key: "status", label: "Trạng thái" },
      ]
    : canManage
    ? [
        { key: "id", label: "ID" },
        { key: "student", label: "Học sinh" },
        { key: "email", label: "Email" },
        { key: "date", label: "Ngày ghi danh" },
        { key: "status", label: "Trạng thái" },
        { key: "actions", label: "Thao tác", align: "right" as const },
      ]
    : [
        { key: "id", label: "ID" },
        { key: "student", label: "Học sinh" },
        { key: "email", label: "Email" },
        { key: "date", label: "Ngày ghi danh" },
        { key: "status", label: "Trạng thái" },
      ];

  return (
    <DataTable
      loading={loading}
      empty={enrollments.length === 0}
      emptyMessage={isStudent ? "Bạn chưa được ghi danh vào lớp học nào." : "Chưa có học sinh nào trong danh sách."}
      columns={columns}
    >
      {enrollments.map((e) => (
        <tr key={e.id} className="hover:bg-slate-50/60 transition">
          <td className="px-6 py-4 font-mono text-xs text-slate-400">{e.id}</td>
          {isStudent ? (
            <td className="px-6 py-4">
              <span className="font-bold text-slate-900 text-sm">Lớp {e.classroomCode}</span>
            </td>
          ) : (
            <>
              <td className="px-6 py-4">
                <div className="font-bold text-slate-900">{e.studentFullName || e.studentUsername}</div>
                <div className="text-xs text-slate-400 font-mono">@{e.studentUsername}</div>
              </td>
              <td className="px-6 py-4 font-medium">{e.studentEmail}</td>
            </>
          )}
          <td className="px-6 py-4 text-xs text-slate-500 font-medium">
            {new Date(e.enrolledAt).toLocaleDateString("vi-VN")}
          </td>
          <td className="px-6 py-4">
            <StatusBadge type="enrollment" status={e.status} />
          </td>
          {canManage && (
            <td className="px-6 py-4 text-right">
              {e.status === "ENROLLED" && (
                <button
                  onClick={() => onCancel(e.id, e.studentFullName || e.studentUsername)}
                  className="px-3 py-1.5 text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-xl transition"
                >
                  Hủy ghi danh
                </button>
              )}
            </td>
          )}
        </tr>
      ))}
    </DataTable>
  );
}

export default EnrollmentTable;
