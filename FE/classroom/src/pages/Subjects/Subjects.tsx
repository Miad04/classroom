import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useSubjects } from "../../hooks/useSubjects";
import { PageHeader, SearchBar, ConfirmDeleteModal } from "../../components/ui";
import { SubjectTable } from "./SubjectTable";
import { SubjectFormModal } from "./SubjectFormModal";
import type { SubjectResponse, CreateSubjectRequest, UpdateSubjectRequest } from "../../types/subject";

function Subjects() {
  const { isAdmin, isScheduler } = useAuth();
  const canManage = isAdmin || isScheduler;

  const { subjects, loading, fetchSubjects, createSubject, updateSubject, deleteSubject } = useSubjects();

  const [searchTerm, setSearchTerm] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<SubjectResponse | null>(null);
  const [deletingSubject, setDeletingSubject] = useState<SubjectResponse | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => { fetchSubjects(); }, []);

  const handleOpenEdit = (sub: SubjectResponse) => {
    setEditingSubject(sub);
    setIsFormOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingSubject(null);
    setIsFormOpen(true);
  };

  const handleCreate = async (data: CreateSubjectRequest): Promise<boolean> => {
    const result = await createSubject(data);
    return result !== null;
  };

  const handleUpdate = async (id: number, data: UpdateSubjectRequest): Promise<boolean> => {
    const result = await updateSubject(id, data);
    return result !== null;
  };

  const handleDelete = async () => {
    if (!deletingSubject) return;
    setIsDeleting(true);
    const success = await deleteSubject(deletingSubject.id);
    setIsDeleting(false);
    if (success) setDeletingSubject(null);
  };

  const filtered = subjects.filter((s) =>
    s.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.description && s.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title="Quản lý Môn Học"
        subtitle="Danh mục các môn học trong chương trình đào tạo"
        actions={
          <>
            <button
              onClick={fetchSubjects}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 text-sm font-semibold rounded-xl border border-slate-200 shadow-2xs transition"
            >
              Làm mới
            </button>
            {canManage && (
              <button
                onClick={handleOpenAdd}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-xs shadow-blue-500/20 transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Thêm môn học
              </button>
            )}
          </>
        }
      />

      <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-xs border border-slate-200/80">
        <SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Tìm kiếm môn học theo mã hoặc mô tả..." />
      </div>

      <SubjectTable
        subjects={filtered}
        loading={loading}
        canManage={canManage}
        isAdmin={isAdmin}
        onEdit={handleOpenEdit}
        onDelete={setDeletingSubject}
      />

      <SubjectFormModal
        key={editingSubject?.id ?? "new"}
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        editing={editingSubject}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
      />

      <ConfirmDeleteModal
        isOpen={!!deletingSubject}
        onClose={() => setDeletingSubject(null)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        title="Xác nhận xóa môn học"
        message={`Bạn có chắc chắn muốn xóa môn học ${deletingSubject?.code} không?`}
      />
    </div>
  );
}

export default Subjects;
