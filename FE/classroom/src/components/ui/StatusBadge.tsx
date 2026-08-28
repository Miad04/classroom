type ClassroomStatus = "STUDYING" | "PAUSED" | "FINISHED";
type AccountStatus = "ACTIVE" | "LOCKED";
type EnrollmentStatus = "ENROLLED" | "CANCELLED";
type AttendanceStatus = "PRESENT" | "LATE" | "EXCUSED" | "ABSENT";

type StatusVariant =
  | { type: "classroom"; status: ClassroomStatus }
  | { type: "account"; status: AccountStatus }
  | { type: "enrollment"; status: EnrollmentStatus }
  | { type: "attendance"; status: AttendanceStatus }
  | { type: "role"; status: string };

function getConfig(variant: StatusVariant): { label: string; className: string } {
  switch (variant.type) {
    case "classroom":
      return variant.status === "STUDYING"
        ? { label: "Đang học", className: "bg-emerald-50 text-emerald-700 border-emerald-200" }
        : variant.status === "PAUSED"
        ? { label: "Tạm dừng", className: "bg-amber-50 text-amber-700 border-amber-200" }
        : { label: "Kết thúc", className: "bg-slate-100 text-slate-600 border-slate-200" };

    case "account":
      return variant.status === "ACTIVE"
        ? { label: "Hoạt động", className: "bg-emerald-50 text-emerald-700 border-emerald-200" }
        : { label: "Bị khóa", className: "bg-rose-50 text-rose-700 border-rose-200" };

    case "enrollment":
      return variant.status === "ENROLLED"
        ? { label: "Đang học", className: "bg-emerald-50 text-emerald-700 border-emerald-200" }
        : { label: "Đã hủy", className: "bg-rose-50 text-rose-700 border-rose-200" };

    case "attendance":
      return variant.status === "PRESENT"
        ? { label: "Có mặt", className: "bg-emerald-50 text-emerald-700 border-emerald-200" }
        : variant.status === "LATE"
        ? { label: "Đi trễ", className: "bg-amber-50 text-amber-700 border-amber-200" }
        : variant.status === "EXCUSED"
        ? { label: "Có phép", className: "bg-blue-50 text-blue-700 border-blue-200" }
        : { label: "Vắng", className: "bg-rose-50 text-rose-700 border-rose-200" };

    case "role":
      return variant.status === "ROLE_ADMIN"
        ? { label: "ADMIN", className: "bg-purple-50 text-purple-700 border-purple-200" }
        : variant.status === "ROLE_TEACHER"
        ? { label: "TEACHER", className: "bg-amber-50 text-amber-700 border-amber-200" }
        : variant.status === "ROLE_SCHEDULER"
        ? { label: "SCHEDULER", className: "bg-indigo-50 text-indigo-700 border-indigo-200" }
        : { label: variant.status.replace("ROLE_", ""), className: "bg-blue-50 text-blue-700 border-blue-200" };

    default:
      return { label: String((variant as StatusVariant).status), className: "bg-slate-100 text-slate-600 border-slate-200" };
  }
}

export function StatusBadge(props: StatusVariant) {
  const { label, className } = getConfig(props);
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${className}`}>
      {label}
    </span>
  );
}

export default StatusBadge;
