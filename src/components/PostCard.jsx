export default function PostCard({ post, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <span className="inline-block bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded-full">
          #{post.id}
        </span>
        <span className="text-xs text-gray-400">User {post.userId}</span>
      </div>
      <h3 className="mt-3 text-lg font-semibold text-gray-800 capitalize leading-snug">
        {post.title}
      </h3>
      <p className="mt-2 text-gray-500 text-sm leading-relaxed line-clamp-3">
        {post.body}
      </p>
      <div className="mt-4 flex gap-4 justify-end">
        <button
          className="px-4 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
          onClick={() => onEdit(post)}
        >
          Edit
        </button>
        <button
          className="px-4 py-1.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
          onClick={() => onDelete(post.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
