import PostCard from './PostCard';

export default function PostList({ posts, onEdit, onDelete }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-700">
          All Posts {posts.length}
        </h2>
      </div>
      {posts.map((post) => {
        return (
          <PostCard
            key={post.id}
            post={post}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        );
      })}
    </div>
  );
}
