const statusBadge = (status) => {
  const map = {
    paid: "badge-paid",
    pending: "badge-pending",
    overdue: "badge-overdue",
    partial: "badge-partial",
  };
  return <span className={map[status] || "badge-pending"}>{status}</span>;
};

const methodIcon = (method) => {
  const icons = {
    cash: "💵",
    bank_transfer: "🏦",
    online: "💳",
    cheque: "📄",
  };
  return icons[method] || "💵";
};

const BillingCard = ({ payment, onEdit, onDelete }) => {
  const balance = payment.amountDue - payment.amountPaid;

  return (
    <div className="card p-5 hover:shadow-md transition-shadow duration-200">
      {/* Top row */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-sm shrink-0">
            {payment.student?.name?.charAt(0).toUpperCase() || "?"}
          </div>
          <div>
            <p className="font-semibold text-slate-900 text-sm">
              {payment.student?.name || "Unknown"}
            </p>
            <p className="text-xs text-slate-400">
              {payment.course?.name || "No course"}
            </p>
          </div>
        </div>
        {statusBadge(payment.status)}
      </div>

      {/* Amount row */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-slate-50 rounded-xl p-3 text-center">
          <p className="text-xs text-slate-400 font-medium">Due</p>
          <p className="text-sm font-bold text-slate-900 mt-0.5">
            Rs. {payment.amountDue}
          </p>
        </div>
        <div className="bg-emerald-50 rounded-xl p-3 text-center">
          <p className="text-xs text-emerald-500 font-medium">Paid</p>
          <p className="text-sm font-bold text-emerald-700 mt-0.5">
            Rs. {payment.amountPaid}
          </p>
        </div>
        <div
          className={`rounded-xl p-3 text-center ${balance > 0 ? "bg-red-50" : "bg-slate-50"}`}
        >
          <p
            className={`text-xs font-medium ${balance > 0 ? "text-red-400" : "text-slate-400"}`}
          >
            Balance
          </p>
          <p
            className={`text-sm font-bold mt-0.5 ${balance > 0 ? "text-red-600" : "text-slate-900"}`}
          >
            Rs. {balance}
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-1.5 mb-4">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Due Date</span>
          <span className="text-slate-700 font-medium">
            {new Date(payment.dueDate).toLocaleDateString("en-NP", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>
        {payment.month && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Month</span>
            <span className="text-slate-700 font-medium">{payment.month}</span>
          </div>
        )}
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Method</span>
          <span className="text-slate-700 font-medium capitalize">
            {methodIcon(payment.paymentMethod)}{" "}
            {payment.paymentMethod?.replace("_", " ")}
          </span>
        </div>
        {payment.paidDate && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">Paid On</span>
            <span className="text-emerald-600 font-medium">
              {new Date(payment.paidDate).toLocaleDateString("en-NP", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
        )}
        {payment.notes && (
          <div className="flex items-start justify-between text-xs gap-2">
            <span className="text-slate-400 shrink-0">Notes</span>
            <span className="text-slate-600 text-right">{payment.notes}</span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-3 border-t border-slate-100">
        <button
          onClick={() => onEdit(payment)}
          className="btn-secondary flex-1 flex items-center justify-center gap-1.5"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
          Edit
        </button>
        <button
          onClick={() => onDelete(payment._id)}
          className="btn-danger flex-1 flex items-center justify-center gap-1.5"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
          Delete
        </button>
      </div>
    </div>
  );
};

export default BillingCard;
