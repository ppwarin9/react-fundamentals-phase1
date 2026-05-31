import { useState, useEffect } from 'react';

export default function PostForm({ editingPost, onSubmit, onCancel }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setBody(editingPost.body);
    } else {
      setTitle('');
      setBody('');
    }
  }, [editingPost]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      return;
    }
    if (editingPost) {
      onSubmit({ ...editingPost, title, body });
    } else {
      onSubmit({ title, body });
    }

    setTitle('');
    setBody('');
  };

  const isEditMode = !!editingPost;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        {' '}
        {isEditMode ? 'Edit Posts' : 'Create Posts'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            type="text"
            value={title}
            placeholder="หัวข้อโพสต์..."
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Body
          </label>
          <textarea
            value={body}
            rows={3}
            placeholder="เนื้อหาโพสต์..."
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            onChange={(e) => setBody(e.target.value)}
          />
        </div>

        <div className="flex gap-3 justify-end">
          {isEditMode && (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 border border-gray-300 text-gray-600 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              ยกเลิก
            </button>
          )}
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            {isEditMode ? 'บันทึกการแก้ไข' : 'เพิ่มโพสต์'}
          </button>
        </div>
      </form>
    </div>
  );
}
