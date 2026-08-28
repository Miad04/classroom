import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useTimetable } from "../../hooks/useTimetable";
import { PageHeader, ConfirmDeleteModal } from "../../components/ui";
import { TimetableGrid } from "./TimetableGrid";
import { TimetableFormModal } from "./TimetableFormModal";
import accountService from "../../services/account.service";
import enrollmentService from "../../services/enrollment.service";
import type { TimetableResponse, DayOfWeek, Slot, CreateTimetableRequest, UpdateTimetableRequest } from "../../types/timetable";

function Timetable() {
  const { isAdmin, isScheduler, isStudent, isTeacher } = useAuth();
  const canManage = isAdmin || isScheduler;

  const {
    timetables, classrooms, subjects, teachers, loading,
    fetchDependencies, fetchTimetables,
    createTimetable, updateTimetable, deleteTimetable,
  } = useTimetable();

  const [selectedClassroomId, setSelectedClassroomId] = useState<string>("ALL");
  const [studentEnrolledClassIds, setStudentEnrolledClassIds] = useState<number[]>([]);
  const [currentTeacherId, setCurrentTeacherId] = useState<number | null>(null);

  // Form modal
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTimetable, setEditingTimetable] = useState<TimetableResponse | null>(null);
  const [defaultDay, setDefaultDay] = useState<DayOfWeek>("MONDAY");
  const [defaultSlot, setDefaultSlot] = useState<Slot>("SLOT_1");

  // Delete modal
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchDependencies();
    if (isStudent) {
      accountService.getCurrentAccount().then((me) => {
        enrollmentService.getEnrollments({ studentId: me.id, status: "ENROLLED" }).then((list) => {
          setStudentEnrolledClassIds(list.map((e) => e.classroomId));
        });
      }).catch(() => {});
    } else if (isTeacher && !isAdmin && !isScheduler) {
      accountService.getCurrentAccount().then((me) => {
        setCurrentTeacherId(me.id);
      }).catch(() => {});
    }
  }, [fetchDependencies, isStudent, isTeacher, isAdmin, isScheduler]);

  useEffect(() => {
    const classroomId = selectedClassroomId !== "ALL" ? Number(selectedClassroomId) : undefined;
    fetchTimetables(classroomId);
  }, [selectedClassroomId, fetchTimetables]);

  const handleOpenAdd = (day: DayOfWeek = "MONDAY", slot: Slot = "SLOT_1") => {
    setEditingTimetable(null);
    setDefaultDay(day);
    setDefaultSlot(slot);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (item: TimetableResponse) => {
    setEditingTimetable(item);
    setIsFormOpen(true);
  };

  const handleCreate = async (data: CreateTimetableRequest): Promise<boolean> => {
    const result = await createTimetable(data);
    return result !== null;
  };

  const handleUpdate = async (id: number, data: UpdateTimetableRequest): Promise<boolean> => {
    const result = await updateTimetable(id, data);
    return result !== null;
  };

  const handleDelete = async () => {
    if (!deletingId) return;
    setIsDeleting(true);
    const success = await deleteTimetable(deletingId);
    setIsDeleting(false);
    if (success) setDeletingId(null);
  };

  const isTeacherOnly = isTeacher && !isAdmin && !isScheduler;

  // Filter classrooms and timetables based on role
  const displayClassrooms = isStudent
    ? classrooms.filter((c) => studentEnrolledClassIds.includes(c.id))
    : isTeacherOnly && currentTeacherId
    ? classrooms.filter((c) => timetables.some((t) => t.classroomId === c.id && t.teacherId === currentTeacherId))
    : classrooms;

  const displayTimetables = isStudent
    ? timetables.filter((t) => studentEnrolledClassIds.includes(t.classroomId))
    : isTeacherOnly && currentTeacherId
    ? timetables.filter((t) => t.teacherId === currentTeacherId)
    : timetables;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title={
          isStudent
            ? "Thời Khóa Biểu Của Tôi"
            : isTeacherOnly
            ? "Lịch Dạy Của Tôi"
            : "Thời Khóa Biểu"
        }
        subtitle={
          isStudent
            ? "Lịch học hàng tuần của các lớp bạn đã được ghi danh"
            : isTeacherOnly
            ? "Lịch giảng dạy các lớp được phân công phụ trách"
            : "Lịch giảng dạy và học tập theo tuần"
        }
        actions={
          <>
            <select
              value={selectedClassroomId}
              onChange={(e) => setSelectedClassroomId(e.target.value)}
              className="px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-bold bg-white text-slate-900 focus:ring-2 focus:ring-blue-500 shadow-2xs"
            >
              <option value="ALL">
                {isStudent
                  ? "Tất cả lớp đã ghi danh"
                  : isTeacherOnly
                  ? "Tất cả lớp phụ trách"
                  : "Tất cả lớp học"}
              </option>
              {displayClassrooms.map((c) => (
                <option key={c.id} value={c.id}>Lớp {c.code}</option>
              ))}
            </select>
            <button
              onClick={() => {
                const id = selectedClassroomId !== "ALL" ? Number(selectedClassroomId) : undefined;
                fetchTimetables(id);
              }}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 text-sm font-semibold rounded-xl border border-slate-200 shadow-2xs transition"
            >
              Làm mới
            </button>
            {canManage && (
              <button
                onClick={() => handleOpenAdd()}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-xs shadow-blue-500/20 transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Xếp lịch
              </button>
            )}
          </>
        }
      />

      <TimetableGrid
        timetables={displayTimetables}
        loading={loading}
        canManage={canManage}
        onAdd={handleOpenAdd}
        onEdit={handleOpenEdit}
        onDelete={setDeletingId}
      />

      <TimetableFormModal
        key={editingTimetable?.id ?? "new"}
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        editing={editingTimetable}
        classrooms={classrooms}
        subjects={subjects}
        teachers={teachers}
        defaultDay={defaultDay}
        defaultSlot={defaultSlot}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
      />

      <ConfirmDeleteModal
        isOpen={deletingId !== null}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        title="Xác nhận xóa slot học"
        message="Bạn có chắc muốn xóa slot thời khóa biểu này không?"
      />
    </div>
  );
}

export default Timetable;
