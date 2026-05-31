# 📋 Phase 1 React Training — Post Dashboard

> **โปรเจคนี้คือคู่มือฝึก React Fundamentals แบบ Step-by-Step**
> อ่าน README นี้จากบนลงล่าง แล้วค่อยสร้างไฟล์ทีละ Step
> ห้ามข้าม Step และห้ามดู Solution ก่อนลองทำเอง

---

## 🎯 สิ่งที่เราจะสร้าง

**Post Dashboard** — แอปจัดการโพสต์ เชื่อมกับ JSONPlaceholder API

ฟีเจอร์ที่ต้องมี:
- แสดงรายการโพสต์ทั้งหมด (GET)
- ค้นหาโพสต์ด้วย title (Search/Filter)
- เพิ่มโพสต์ใหม่ (Create)
- แก้ไขโพสต์ (Edit)
- ลบโพสต์ (Delete)
- แสดง Loading และ Error state

**API ที่ใช้:** `https://jsonplaceholder.typicode.com/posts`

---

## 🗂️ Folder Structure เป้าหมาย

```
src/
├── components/
│   ├── PostCard.jsx        ← แสดงโพสต์ 1 ชิ้น
│   ├── PostList.jsx        ← วน loop แสดง PostCard หลายชิ้น
│   ├── PostForm.jsx        ← form สำหรับ Create / Edit
│   ├── SearchBar.jsx       ← input ค้นหา
│   ├── LoadingSpinner.jsx  ← แสดงตอนกำลังโหลด
│   └── ErrorMessage.jsx    ← แสดงตอนเกิด error
├── pages/
│   └── PostsPage.jsx       ← หน้าหลัก ควบคุม state ทั้งหมด
├── App.jsx                 ← root component
├── main.jsx                ← entry point (อย่าแก้ไข)
└── index.css               ← global styles
```

> **ทำไมต้องแยก folders แบบนี้?**
> - `pages/` = ไฟล์ที่เป็น "หน้า" มีหน้าที่จัดการ state และ logic ใหญ่ๆ
> - `components/` = ไฟล์ที่เป็น UI เล็กๆ รับ data ผ่าน props ไม่รู้จัก API

---

## 🌳 Component Tree (ความสัมพันธ์ระหว่าง Component)

```
App
└── PostsPage  (state หลักอยู่ที่นี่)
    ├── SearchBar       (รับ onSearch callback)
    ├── PostForm        (รับ onSubmit, editingPost, onCancel)
    ├── LoadingSpinner  (แสดงเมื่อ isLoading = true)
    ├── ErrorMessage    (แสดงเมื่อ error มีค่า)
    └── PostList        (รับ posts array)
        └── PostCard    (รับ post object, onEdit, onDelete)
```

> **กฎสำคัญ:** State อยู่ที่ `PostsPage` — ส่งข้อมูลลงไปหา children ผ่าน props
> Children ส่งสัญญาณกลับขึ้นมาผ่าน callback functions (onEdit, onDelete, onSearch...)

---

---

# 🚀 Step 1 — ทำความเข้าใจไฟล์เริ่มต้น

**ก่อนสร้างอะไรเลย อ่านไฟล์เหล่านี้ก่อน:**

### ไฟล์ที่มีอยู่แล้ว:
- `src/main.jsx` — entry point ของ React จะ render `<App />` ลงใน `#root`
- `src/App.jsx` — root component ปัจจุบัน (เราจะแก้ทีหลัง)
- `index.html` — HTML host ที่มี `<div id="root">`

### คำถามให้คิด:
1. `main.jsx` ทำงานอะไร? ทำไมต้องมี `ReactDOM.createRoot`?
2. ทำไม `App.jsx` ถึงเป็น root component ไม่ใช่ `main.jsx`?
3. Tailwind CSS ถูก import ที่ไหน?

---

# 🚀 Step 2 — สร้าง Folder Structure

**สร้าง folders เหล่านี้ใน `src/`:**

```
src/components/
src/pages/
```

> ยังไม่ต้องสร้างไฟล์ใดๆ ในนั้น แค่สร้าง folder ก่อน

---

# 🚀 Step 3 — สร้าง PostsPage (Page Component)

**สร้างไฟล์:** `src/pages/PostsPage.jsx`

### หน้าที่ของ PostsPage:
- เป็น "สมองหลัก" ของแอป
- เก็บ state ทั้งหมด: `posts`, `isLoading`, `error`, `searchQuery`
- เรียก fetch API
- ส่งข้อมูลลงไปหา children

### UI โครงสร้างที่ต้องมี:
```
<div>                           ← wrapper ทั้งหน้า
  <header>                      ← ชื่อแอปและ description
  <SearchBar />                 ← ค้นหาโพสต์
  <PostForm />                  ← form เพิ่ม/แก้ไข
  <LoadingSpinner />            ← แสดงเมื่อ loading
  <ErrorMessage />              ← แสดงเมื่อ error
  <PostList />                  ← รายการโพสต์
</div>
```

### Scaffold ให้เริ่มต้น:

```jsx
// src/pages/PostsPage.jsx

import { useState, useEffect } from 'react'
import PostList from '../components/PostList'
import PostForm from '../components/PostForm'
import SearchBar from '../components/SearchBar'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'

export default function PostsPage() {
  // TODO Step 7: สร้าง state สำหรับ posts (array เริ่มต้นเป็น [])
  // TODO Step 7: สร้าง state สำหรับ isLoading (boolean เริ่มต้นเป็น false)
  // TODO Step 7: สร้าง state สำหรับ error (เริ่มต้นเป็น null)
  // TODO Step 9: สร้าง state สำหรับ searchQuery (string เริ่มต้นเป็น '')
  // TODO Step 11: สร้าง state สำหรับ editingPost (เริ่มต้นเป็น null)

  // TODO Step 7: useEffect เพื่อ fetch posts ตอน component mount

  // TODO Step 9: สร้าง filteredPosts โดยใช้ .filter() จาก posts และ searchQuery

  // TODO Step 10: สร้าง function handleSearch(query) รับ query แล้ว setSearchQuery

  // TODO Step 11: สร้าง function handleCreate(newPostData) — POST ไป API
  // TODO Step 12: สร้าง function handleEdit(post) — set editingPost state
  // TODO Step 12: สร้าง function handleUpdate(updatedData) — PUT ไป API
  // TODO Step 13: สร้าง function handleDelete(postId) — DELETE ไป API

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Post Dashboard</h1>
          <p className="text-gray-500 mt-1">จัดการโพสต์ทั้งหมดของคุณ</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* TODO Step 9: ส่ง onSearch prop ไปให้ SearchBar */}
        <SearchBar />

        {/* TODO Step 11: ส่ง onSubmit, editingPost, onCancel props ไปให้ PostForm */}
        <PostForm />

        {/* TODO Step 8: แสดง LoadingSpinner เมื่อ isLoading เป็น true */}

        {/* TODO Step 8: แสดง ErrorMessage เมื่อ error มีค่า ส่ง message prop */}

        {/* TODO Step 4: ส่ง posts (หรือ filteredPosts) ไปให้ PostList */}
        {/* TODO Step 12-13: ส่ง onEdit และ onDelete ไปด้วย */}
        <PostList />
      </div>
    </div>
  )
}
```

---

# 🚀 Step 4 — สร้าง PostList (List Component)

**สร้างไฟล์:** `src/components/PostList.jsx`

### หน้าที่ของ PostList:
- รับ `posts` array จาก PostsPage ผ่าน props
- วน loop render `<PostCard>` สำหรับแต่ละโพสต์
- ไม่รู้จัก API หรือ state ใดๆ ทั้งสิ้น

### Props ที่จะรับ:
| Prop | Type | หน้าที่ |
|------|------|--------|
| `posts` | Array | รายการโพสต์ทั้งหมด |
| `onEdit` | Function | callback เมื่อกดปุ่ม Edit |
| `onDelete` | Function | callback เมื่อกดปุ่ม Delete |

### Scaffold ให้เริ่มต้น:

```jsx
// src/components/PostList.jsx

export default function PostList({ posts, onEdit, onDelete }) {
  // TODO: ถ้า posts เป็น array ว่าง ให้แสดงข้อความ "ยังไม่มีโพสต์"

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-700">
          {/* TODO: แสดงจำนวนโพสต์ เช่น "โพสต์ทั้งหมด (10)" */}
        </h2>
      </div>

      {/* TODO: วน loop posts ด้วย .map() และ render <PostCard> แต่ละตัว */}
      {/* อย่าลืม key prop! */}
      {/* ส่ง post, onEdit, onDelete ไปให้ PostCard */}
    </div>
  )
}
```

> **คำถาม:** ทำไมต้องมี `key` prop เวลาใช้ `.map()`?
> ลอง search ดูแล้วอธิบายกับตัวเองก่อนไปต่อ

---

# 🚀 Step 5 — สร้าง PostCard (Card Component)

**สร้างไฟล์:** `src/components/PostCard.jsx`

### หน้าที่ของ PostCard:
- รับ `post` object เดียว และแสดง UI
- มีปุ่ม Edit และ Delete
- เมื่อกดปุ่ม ส่งสัญญาณกลับขึ้นไปหา parent ด้วย callback

### Props ที่จะรับ:
| Prop | Type | หน้าที่ |
|------|------|--------|
| `post` | Object | ข้อมูลโพสต์ `{ id, title, body, userId }` |
| `onEdit` | Function | เรียกเมื่อกดปุ่ม Edit ส่ง `post` กลับไป |
| `onDelete` | Function | เรียกเมื่อกดปุ่ม Delete ส่ง `post.id` กลับไป |

### Scaffold ให้เริ่มต้น:

```jsx
// src/components/PostCard.jsx

export default function PostCard({ post, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      {/* Badge แสดง ID */}
      <div className="flex items-start justify-between gap-4">
        <span className="inline-block bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded-full">
          #{post.id}
        </span>
        <span className="text-xs text-gray-400">User {post.userId}</span>
      </div>

      {/* Title */}
      <h3 className="mt-3 text-lg font-semibold text-gray-800 capitalize leading-snug">
        {/* TODO: แสดง post.title */}
      </h3>

      {/* Body */}
      <p className="mt-2 text-gray-500 text-sm leading-relaxed line-clamp-3">
        {/* TODO: แสดง post.body */}
      </p>

      {/* Action Buttons */}
      <div className="mt-4 flex gap-2 justify-end">
        <button
          className="px-4 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
          // TODO: onClick เรียก onEdit แล้วส่ง post object ทั้งก้อนกลับไป
        >
          Edit
        </button>
        <button
          className="px-4 py-1.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
          // TODO: onClick เรียก onDelete แล้วส่ง post.id กลับไป
        >
          Delete
        </button>
      </div>
    </div>
  )
}
```

> **คำถาม:** ทำไม PostCard ไม่ลบโพสต์เอง แต่ต้องเรียก `onDelete` กลับขึ้นไป?
> นี่คือหลักการ "Lifting State Up" — ลองอธิบายด้วยคำของตัวเองก่อนไปต่อ

---

# 🚀 Step 6 — เชื่อม App.jsx → PostsPage

**แก้ไขไฟล์:** `src/App.jsx`

ให้ App.jsx import และ render `<PostsPage />`

```jsx
// src/App.jsx
import PostsPage from './pages/PostsPage'

export default function App() {
  return <PostsPage />
}
```

> **ทดสอบ:** `pnpm dev` แล้วดูว่า UI โครงสร้างแสดงขึ้นมาไหม (จะยังไม่มีข้อมูล)

---

# 🚀 Step 7 — Fetch Posts จาก API

**แก้ไขไฟล์:** `src/pages/PostsPage.jsx`

### สิ่งที่ต้องทำ:

**7.1 สร้าง state:**
```jsx
const [posts, setPosts] = useState([])
const [isLoading, setIsLoading] = useState(false)
const [error, setError] = useState(null)
```

**7.2 สร้าง useEffect เพื่อ fetch:**
```jsx
useEffect(() => {
  // TODO: ตั้ง isLoading เป็น true ก่อน fetch
  // TODO: fetch จาก 'https://jsonplaceholder.typicode.com/posts?_limit=20'
  // TODO: แปลง response เป็น JSON
  // TODO: setPosts ด้วยข้อมูลที่ได้
  // TODO: ถ้า error ให้ setError ด้วย error.message
  // TODO: ตั้ง isLoading เป็น false เสมอ ไม่ว่าจะสำเร็จหรือไม่
}, [])
```

> **คำถาม:** `[]` ใน useEffect หมายความว่าอะไร?
> ถ้าใส่ `[posts]` แทน `[]` จะเกิดอะไรขึ้น?

**7.3 ส่ง posts ลงไปให้ PostList:**
```jsx
<PostList posts={posts} onEdit={handleEdit} onDelete={handleDelete} />
```

**7.4 ใน PostList — วน loop ด้วย .map():**
```jsx
{posts.map((post) => (
  <PostCard
    key={post.id}
    post={post}
    onEdit={onEdit}
    onDelete={onDelete}
  />
))}
```

> **ทดสอบ:** รีเฟรชหน้า ดูว่า PostCard แสดงข้อมูลโพสต์ไหม

---

# 🚀 Step 8 — Loading และ Error State

**แก้ไขไฟล์ที่ต้องสร้าง:**

### 8.1 สร้าง LoadingSpinner

**สร้างไฟล์:** `src/components/LoadingSpinner.jsx`

```jsx
// src/components/LoadingSpinner.jsx

export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-16">
      <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
      <span className="ml-3 text-gray-500">กำลังโหลด...</span>
    </div>
  )
}
```

### 8.2 สร้าง ErrorMessage

**สร้างไฟล์:** `src/components/ErrorMessage.jsx`

```jsx
// src/components/ErrorMessage.jsx

export default function ErrorMessage({ message }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
      <span className="text-red-500 text-xl">⚠️</span>
      <div>
        <p className="font-medium text-red-700">เกิดข้อผิดพลาด</p>
        <p className="text-red-600 text-sm mt-1">{message}</p>
      </div>
    </div>
  )
}
```

### 8.3 ใน PostsPage — แสดง Conditional Rendering

```jsx
{/* TODO: แสดง LoadingSpinner เฉพาะเมื่อ isLoading เป็น true */}
{isLoading && <LoadingSpinner />}

{/* TODO: แสดง ErrorMessage เฉพาะเมื่อ error มีค่า */}
{error && <ErrorMessage message={error} />}

{/* TODO: แสดง PostList เฉพาะเมื่อ ไม่ loading และไม่มี error */}
{!isLoading && !error && <PostList posts={posts} ... />}
```

> **คำถาม:** อธิบาย `&&` operator ใน JSX ทำงานยังไง?
> ต่างจาก ternary `? :` ยังไง? ใช้อันไหนกับสถานการณ์แบบไหน?

---

# 🚀 Step 9 — Search / Filter Feature

**แก้ไขไฟล์ที่ต้องสร้าง:**

### 9.1 สร้าง SearchBar

**สร้างไฟล์:** `src/components/SearchBar.jsx`

```jsx
// src/components/SearchBar.jsx

export default function SearchBar({ onSearch }) {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input
        type="text"
        placeholder="ค้นหาโพสต์จาก title..."
        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        // TODO: onChange ส่งค่า input กลับขึ้นไปหา parent ผ่าน onSearch(e.target.value)
      />
    </div>
  )
}
```

### 9.2 ใน PostsPage — เพิ่ม state และ filter logic

```jsx
const [searchQuery, setSearchQuery] = useState('')

// TODO: สร้าง filteredPosts ด้วย .filter()
// filter เฉพาะโพสต์ที่ post.title มี searchQuery อยู่ด้วย
// hint: ใช้ .toLowerCase() และ .includes()
const filteredPosts = // ???

// handler function
const handleSearch = (query) => {
  // TODO: setSearchQuery ด้วย query ที่รับมา
}
```

```jsx
{/* ส่ง onSearch ลงไป SearchBar */}
<SearchBar onSearch={handleSearch} />

{/* ส่ง filteredPosts แทน posts ลงไป PostList */}
<PostList posts={filteredPosts} ... />
```

> **คำถาม:**
> 1. ทำไม `filteredPosts` ถึงเป็น derived value ไม่ใช่ state?
> 2. ถ้า `searchQuery` เป็น `''` (ว่าง) `filteredPosts` ควรแสดงอะไร?
> 3. `.includes('')` คืนค่าอะไรเสมอ?

---

# 🚀 Step 10 — สร้าง PostForm (Create / Edit)

**สร้างไฟล์:** `src/components/PostForm.jsx`

### หน้าที่ของ PostForm:
- ถ้า `editingPost` มีค่า → แสดงเป็น "Edit Mode" พร้อม prefill ข้อมูล
- ถ้า `editingPost` เป็น null → แสดงเป็น "Create Mode"
- เมื่อ Submit ส่งข้อมูล form กลับไปหา parent ผ่าน `onSubmit`

### Props ที่จะรับ:
| Prop | Type | หน้าที่ |
|------|------|--------|
| `editingPost` | Object หรือ null | ถ้ามีค่า = edit mode |
| `onSubmit` | Function | เรียกเมื่อกด submit ส่ง form data กลับ |
| `onCancel` | Function | เรียกเมื่อกด cancel ใน edit mode |

### Scaffold:

```jsx
// src/components/PostForm.jsx

import { useState, useEffect } from 'react'

export default function PostForm({ editingPost, onSubmit, onCancel }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  // TODO: useEffect ที่ดู editingPost
  // ถ้า editingPost มีค่า ให้ setTitle(editingPost.title) และ setBody(editingPost.body)
  // ถ้า editingPost เป็น null ให้ reset form เป็น '' ทั้งคู่
  // (เพื่อให้ form sync กับ editingPost เสมอ)

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: validate ว่า title และ body ไม่ว่าง
    // TODO: เรียก onSubmit({ title, body }) หรือ onSubmit({ ...editingPost, title, body })
    // TODO: reset form หลัง submit
  }

  // TODO: isEditMode = editingPost ไม่ใช่ null

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        {/* TODO: ถ้า isEditMode แสดง "แก้ไขโพสต์" ถ้าไม่ใช่แสดง "เพิ่มโพสต์ใหม่" */}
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
            // TODO: onChange อัปเดต title state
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
            // TODO: onChange อัปเดต body state
          />
        </div>

        <div className="flex gap-3 justify-end">
          {/* TODO: แสดงปุ่ม Cancel เฉพาะใน edit mode และเรียก onCancel เมื่อกด */}

          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            {/* TODO: ถ้า isEditMode แสดง "บันทึกการแก้ไข" ถ้าไม่ใช่แสดง "เพิ่มโพสต์" */}
          </button>
        </div>
      </form>
    </div>
  )
}
```

> **คำถาม:**
> 1. ทำไม `useEffect` ใน PostForm ต้องดู `[editingPost]` เป็น dependency?
> 2. `e.preventDefault()` ทำงานอะไร? ถ้าไม่มีจะเกิดอะไรขึ้น?
> 3. ทำไม state `title` และ `body` อยู่ใน PostForm ไม่ใช่ PostsPage?

---

# 🚀 Step 11 — Create Post (POST Request)

**แก้ไขไฟล์:** `src/pages/PostsPage.jsx`

### สร้าง handleCreate function:

```jsx
const handleCreate = async (formData) => {
  // TODO: fetch POST ไปที่ 'https://jsonplaceholder.typicode.com/posts'
  // method: 'POST'
  // headers: { 'Content-Type': 'application/json' }
  // body: JSON.stringify({ ...formData, userId: 1 })
  //
  // TODO: แปลง response เป็น JSON
  // TODO: เพิ่ม post ใหม่เข้าไปใน posts state
  // hint: setPosts(prev => [newPost, ...prev])
}
```

```jsx
{/* ส่ง onSubmit={handleCreate} ลงไป PostForm */}
<PostForm
  editingPost={editingPost}
  onSubmit={editingPost ? handleUpdate : handleCreate}
  onCancel={handleCancelEdit}
/>
```

> **หมายเหตุ:** JSONPlaceholder ไม่ได้ save ข้อมูลจริงๆ แต่จะ return object ที่สร้างขึ้นมา
> เราต้อง add มันเข้า state เอง

> **คำถาม:**
> 1. `setPosts(prev => [newPost, ...prev])` คือ pattern อะไร? ทำไมต้องใช้ `prev`?
> 2. ทำไมไม่ทำแบบนี้? `setPosts([newPost, ...posts])`

---

# 🚀 Step 12 — Edit / Update Post (PUT Request)

**แก้ไขไฟล์:** `src/pages/PostsPage.jsx`

### สร้าง functions:

```jsx
const [editingPost, setEditingPost] = useState(null)

const handleEdit = (post) => {
  // TODO: setEditingPost ด้วย post ที่รับมา (เพื่อให้ PostForm เข้า edit mode)
}

const handleCancelEdit = () => {
  // TODO: setEditingPost(null) เพื่อออกจาก edit mode
}

const handleUpdate = async (formData) => {
  // TODO: fetch PUT ไปที่ `https://jsonplaceholder.typicode.com/posts/${editingPost.id}`
  // method: 'PUT'
  // headers: { 'Content-Type': 'application/json' }
  // body: JSON.stringify(formData)
  //
  // TODO: รับ response กลับมาแล้วแปลงเป็น JSON ก่อน
  // const updatedPost = await res.json()   ← ต้องประกาศตัวแปรนี้ก่อนใช้
  //
  // TODO: อัปเดต posts state โดย map และเปลี่ยนเฉพาะโพสต์ที่มี id ตรงกัน
  // hint: setPosts(prev => prev.map(p => p.id === editingPost.id ? updatedPost : p))
  //
  // TODO: setEditingPost(null) เพื่อออกจาก edit mode (ใส่ใน finally)
}
```

> **คำถาม:**
> 1. ทำไมใช้ `.map()` เพื่ออัปเดต item ใน array แทนที่จะแก้ตรงๆ?
> 2. นี่คือ concept อะไรใน React? (hint: immutability)

---

# 🚀 Step 13 — Delete Post (DELETE Request)

**แก้ไขไฟล์:** `src/pages/PostsPage.jsx`

### สร้าง handleDelete function:

```jsx
const handleDelete = async (postId) => {
  // TODO: ถาม confirm ก่อนลบ เช่น window.confirm('ยืนยันการลบโพสต์?')
  // ถ้า user กด Cancel ให้ return เลย
  //
  // TODO: fetch DELETE ไปที่ `https://jsonplaceholder.typicode.com/posts/${postId}`
  // method: 'DELETE'
  //
  // TODO: ลบโพสต์ออกจาก posts state ด้วย .filter()
  // hint: setPosts(prev => prev.filter(p => p.id !== postId))
}
```

> **คำถาม:**
> 1. `.filter()` ทำงานยังไง? อธิบาย `p.id !== postId`
> 2. ทำไมไม่ใช้ `.splice()` หรือ `delete` แก้ array ตรงๆ?

---

---

# ✅ Checklist ก่อนส่ง Review

หลังจากทำทุก Step แล้ว ตรวจสอบสิ่งเหล่านี้:

### Functionality
- [ ] โหลดและแสดงโพสต์จาก API ได้
- [ ] แสดง Loading Spinner ระหว่างรอ API
- [ ] แสดง Error message เมื่อ API ล้มเหลว
- [ ] ค้นหาโพสต์ด้วย title ได้ real-time
- [ ] เพิ่มโพสต์ใหม่ได้ (แสดงใน list ทันที)
- [ ] กดปุ่ม Edit แล้ว form prefill ข้อมูลได้
- [ ] บันทึกการแก้ไขได้ (list อัปเดตทันที)
- [ ] กดปุ่ม Cancel ออกจาก edit mode ได้
- [ ] ลบโพสต์ได้ (มี confirm ก่อน)

### Code Quality
- [ ] ไม่มี `console.log` เหลืออยู่ใน production code
- [ ] ทุก `.map()` มี `key` prop
- [ ] ไม่ mutate state ตรงๆ (ใช้ spread หรือ filter เสมอ)
- [ ] `useEffect` มี dependency array ที่ถูกต้อง
- [ ] Component แต่ละตัวทำหน้าที่เดียว

---

# 🎓 Interview Questions หลังจบ Phase 1

เตรียมตอบคำถามเหล่านี้:

### React
1. `useState` และ `useEffect` ต่างกันยังไง?
2. อธิบาย component lifecycle ของ functional component
3. ทำไม React ต้องการ `key` prop ใน list?
4. "Lifting State Up" คืออะไร? ยกตัวอย่างจากโปรเจคนี้
5. Controlled vs Uncontrolled component คืออะไร?
6. ทำไม state ต้องอยู่ใน PostsPage ไม่ใช่ PostCard?

### JavaScript
1. `async/await` กับ `.then()` ต่างกันยังไง?
2. Spread operator `...` ทำงานยังไง?
3. ทำไม state management ใน React ถึงต้องการ immutability?
4. `array.filter()`, `array.map()`, `array.find()` ต่างกันยังไง?
5. `null` กับ `undefined` ต่างกันยังไง? ในโปรเจคนี้ใช้ตัวไหนและทำไม?

---

> **เมื่อทำเสร็จแต่ละ Step ให้แจ้ง และจะมีการ Review + ถาม Interview Questions**
