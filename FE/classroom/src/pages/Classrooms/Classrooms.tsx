import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useClassrooms } from "../../hooks/useClassrooms";
import { PageHeader, SearchBar, ConfirmDeleteModal } from "../../components/ui";
import { ClassroomTable } from "./ClassroomTable";
import { ClassroomFormModal } from "./ClassroomFormModal";
import type { ClassroomResponse, CreateClassroomRequest, UpdateClassroomRequest } from "../../types/classroom";

function Classrooms() {
  const { isAdmin, isScheduler } = useAuth();
  const canManage = isAdmin || isScheduler;

  const { classrooms, loading, fetchClassrooms, createClassroom, updateClassroom, deleteClassroom } =
    useClassrooms();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  // Add / Edit modal
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingClassroom, setEditingClassroom] = useState<ClassroomResponse | null>(null);

  // Delete modal
  const [deletingClassroom, setDeletingClassroom] = useState<ClassroomResponse | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchClassrooms(statusFilter);
  }, [statusFilter]);

  const handleOpenAdd = () => {
    setEditingClassroom(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (c: ClassroomResponse) => {
    setEditingClassroom(c);
    setIsFormOpen(true);
  };

  const handleCreate = async (data: CreateClassroomRequest): Promise<boolean> => {
    const result = await createClassroom(data);
    return result !== null;
  };

  const handleUpdate = async (id: number, data: UpdateClassroomRequest): Promise<boolean> => {
    const result = await updateClassroom(id, data);
    return result !== null;
  };

  const handleDelete = async () => {
    if (!deletingClassroom) return;
    setIsDeleting(true);
    const success = await deleteClassroom(deletingClassroom.id);
    setIsDeleting(false);
    if (success) setDeletingClassroom(null);
  };

  const filtered = classrooms.filter((c) =>
    c.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title="Quản lý Lớp Học"
        subtitle="Danh sách các lớp học, sĩ số và trạng thái đào tạo"
        actions={
          <>
            <button
              onClick={() => fetchClassrooms(statusFilter)}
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
                Thêm lớp học
              </button>
            )}
          </>
        }
      />

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-4 sm:p-5 rounded-2xl shadow-xs border border-slate-200/80">
        <div className="sm:col-span-2">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Tìm kiếm theo mã lớp..."
          />
        </div>
        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-2xs font-medium"
          >
            <option value="ALL">Tất cả trạng thái</option>
            <option value="STUDYING">Đang học (STUDYING)</option>
            <option value="PAUSED">Tạm dừng (PAUSED)</option>
            <option value="FINISHED">Kết thúc (FINISHED)</option>
          </select>
        </div>
      </div>

      <ClassroomTable
        classrooms={filtered}
        loading={loading}
        canManage={canManage}
        isAdmin={isAdmin}
        onEdit={handleOpenEdit}
        onDelete={setDeletingClassroom}
      />

      <ClassroomFormModal
        key={editingClassroom?.id ?? "new"}
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        editing={editingClassroom}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
      />

      <ConfirmDeleteModal
        isOpen={!!deletingClassroom}
        onClose={() => setDeletingClassroom(null)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        title="Xác nhận xóa lớp học"
        message={`Bạn có chắc muốn xóa lớp học ${deletingClassroom?.code} không?`}
      />
    </div>
  );
}

export default Classrooms;
