import { useEffect, useState } from 'react';
import PostList from '../components/PostList';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import SearchBar from '../components/SearchBar';
import PostForm from '../components/PostForm';

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingPost, setEditingPost] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const result = await res.json();
        setPosts(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  function handleSearch(query) {
    setSearchQuery(query);
  }

  const handleCreate = async (formData) => {
    try {
      setIsLoading(true);
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, userId: 99 }),
      });
      if (!res.ok) {
        throw new Error('ส่งข้อมูลไม่สำเร็จ!' + res.status);
      }
      const result = await res.json();
      setPosts((prev) => [result, ...prev]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (post) => {
    setEditingPost(post);
  };

  const handleUpdate = async (formData) => {
    try {
      setIsLoading(true);
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${editingPost.id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        },
      );
      if (!res.ok) {
        throw new Error('ส่งข้อมูลไม่สำเร็จ!' + res.status);
      }
      const updatedPost = await res.json();
      setPosts((prev) =>
        prev.map((p) => (p.id === editingPost.id ? updatedPost : p)),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
      setEditingPost(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingPost(null);
  };

  const handleDelete = async (postId) => {
    const confirmed = window.confirm('ยืนยันการลบโพสต์?');
    if (!confirmed) return;
    try {
      setIsLoading(true);
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}`,
        {
          method: 'DELETE',
        },
      );
      if (!res.ok) {
        throw new Error('ลบไม่สำเร็จ!' + res.status);
      }
      setPosts((prev) => prev.filter((p) => p.id !== postId));
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
      setEditingPost(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {isLoading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} onClose={() => setError(null)} />}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Post Dashboard</h1>
          <p className="text-gray-500 mt-1">จัดการโพสต์ทั้งหมดของคุณ</p>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <SearchBar onSearch={handleSearch} />
        <PostForm
          editingPost={editingPost}
          onSubmit={editingPost ? handleUpdate : handleCreate}
          onCancel={handleCancelEdit}
        />
        <div>
          {!isLoading && !error && (
            <PostList
              posts={filteredPosts}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </main>
    </div>
  );
}
