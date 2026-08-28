import type { SubjectResponse } from "../../types/subject";
import { DataTable } from "../../components/ui";

interface SubjectTableProps {
  subjects: SubjectResponse[];
  loading: boolean;
  canManage: boolean;
  isAdmin: boolean;
  onEdit: (s: SubjectResponse) => void;
  onDelete: (s: SubjectResponse) => void;
}

const BASE_COLUMNS = [
  { key: "id", label: "ID" },
  { key: "code", label: "Mã môn học" },
  { key: "description", label: "Mô tả" },
];

export function SubjectTable({ subjects, loading, canManage, isAdmin, onEdit, onDelete }: SubjectTableProps) {
  const columns = canManage
    ? [...BASE_COLUMNS, { key: "actions", label: "Thao tác", align: "right" as const }]
    : BASE_COLUMNS;

  return (
    <DataTable loading={loading} empty={subjects.length === 0} emptyMessage="Không tìm thấy môn học nào." columns={columns}>
      {subjects.map((sub) => (
        <tr key={sub.id} className="hover:bg-slate-50/60 transition">
          <td className="px-6 py-4 font-mono text-xs text-slate-400">{sub.id}</td>
          <td className="px-6 py-4">
            <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-mono text-xs font-bold rounded-lg border border-indigo-200">
              {sub.code}
            </span>
          </td>
          <td className="px-6 py-4 font-medium text-slate-800">
            {sub.description || <span className="text-slate-400 italic font-normal">Chưa có mô tả</span>}
          </td>
          {canManage && (
            <td className="px-6 py-4 text-right space-x-2">
              <button
                onClick={() => onEdit(sub)}
                className="px-3 py-1.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition"
              >
                Sửa
              </button>
              {isAdmin && (
                <button
                  onClick={() => onDelete(sub)}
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

export default SubjectTable;
