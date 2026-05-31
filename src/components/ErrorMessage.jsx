export default function ErrorMessage({ message, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full mx-4">
        <div className="flex flex-col items-center text-center gap-3">
          <span className="text-5xl">⚠️</span>
          <h3 className="text-lg font-bold text-gray-800">เกิดข้อผิดพลาด</h3>
          <p className="text-red-500 text-sm">{message}</p>
          <button
            onClick={onClose}
            className="mt-2 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            ปิด
          </button>
        </div>
      </div>
    </div>
  );
}
