# Phase 1 — Interview Q&A และ บทเรียนจากการ Review

> สรุปคำถาม คำตอบ และข้อผิดพลาดที่พบตลอด Phase 1
> ใช้เป็น reference สำหรับทบทวนก่อนเข้า Phase 2

---

## 1. useEffect Dependency Array

**คำถาม:** `[]` ใน useEffect หมายความว่าอะไร? ถ้าใส่ `[posts]` แทนจะเกิดอะไรขึ้น?

**คำตอบ:**
- `[]` = รัน useEffect **แค่ครั้งเดียว** ตอน component mount (เหมือน componentDidMount)
- `[posts]` = รันใหม่ **ทุกครั้งที่ posts เปลี่ยน** → ถ้า fetch แล้ว setPosts → posts เปลี่ยน → fetch อีก → loop ไม่สิ้นสุด (infinite loop)
- ไม่ใส่เลย = รันใหม่ทุก render

```jsx
useEffect(() => { fetchData() }, [])      // mount ครั้งเดียว ✅
useEffect(() => { fetchData() }, [posts]) // infinite loop ❌
useEffect(() => { fetchData() })          // ทุก render ❌
```

---

## 2. Async ใน useEffect

**คำถาม:** ทำไม `async function` ถึงใส่โดยตรงใน `useEffect(() => async () => {})` ไม่ได้?

**คำตอบ:**
`async function` คืน **Promise** เสมอ และ `useEffect` คาดหวังให้ callback คืนค่าแค่ 2 อย่าง:
- `undefined` (ไม่คืนอะไร)
- `cleanup function` เช่น `return () => clearTimeout(timer)`

ถ้าคืน Promise → React รับไม่ได้ → warning และ memory leak

```jsx
// ❌ ห้ามใช้
useEffect(async () => {
  await fetch(...)
}, [])

// ✅ ห่อด้วย function ปกติ แล้วค่อยเรียก
useEffect(() => {
  const run = async () => { await fetch(...) }
  run()
}, [])
```

---

## 3. finally vs catch

**คำถาม:** `finally` ต่างจาก `catch` ยังไง? ถ้าไม่มี `finally` แก้ยังไงได้อีก?

**คำตอบ:**
- `catch` = รันเฉพาะ **เมื่อมี error**
- `finally` = รัน **เสมอ** ไม่ว่าจะสำเร็จหรือ error

```jsx
// ✅ วิธีที่ 1 — ใช้ finally (แนะนำ)
try {
  // fetch...
} catch (err) {
  setError(err.message)
} finally {
  setIsLoading(false) // รันเสมอ
}

// ✅ วิธีที่ 2 — เรียก 2 ที่ (โค้ดซ้ำ ไม่แนะนำ)
try {
  // fetch...
  setIsLoading(false)   // กรณีสำเร็จ
} catch (err) {
  setError(err.message)
  setIsLoading(false)   // กรณี error
}
```

---

## 4. การตั้งชื่อตัวแปรให้สื่อ Type

**คำถาม:** ทำไมการตั้งชื่อตัวแปรให้สื่อ type (`isX` สำหรับ boolean, `xList` สำหรับ array) ถึงสำคัญ?

**คำตอบ:**
ถ้าตั้งชื่อผิด type → ทำให้เขียน conditional rendering ผิดได้ และสับสนเมื่อแชร์โค้ด

```jsx
// ❌ isError ชื่อบอกว่าเป็น boolean แต่เก็บ string
const [isError, setIsError] = useState(null)
{isError && <ErrorMessage message={isError} />}
// อ่านแล้วสับสน — isError เป็น true/false หรือ string?

// ✅ ชัดเจน
const [error, setError] = useState(null) // null หรือ string
{error && <ErrorMessage message={error} />}
```

**กฎง่ายๆ:**
- `isX`, `hasX` → boolean
- `xList`, `posts`, `items` → array
- `error`, `message` → string หรือ null

---

## 5. && Operator ใน JSX

**คำถาม:** `&&` operator ใน JSX ทำงานยังไง? ต่างจาก ternary `? :` ยังไง?

**คำตอบ:**

```jsx
// && → แสดงเมื่อ condition เป็น true เท่านั้น
{isLoading && <Spinner />}
// = ถ้า isLoading เป็น true → render <Spinner />
// = ถ้า isLoading เป็น false → render nothing

// ternary → มี 2 ทางเลือก
{isLoading ? <Spinner /> : <Content />}
// = ถ้า isLoading เป็น true → render <Spinner />
// = ถ้า isLoading เป็น false → render <Content />
```

**เลือกใช้แบบไหน:**
- `&&` → เมื่อต้องการแสดง หรือไม่แสดงเลย
- `? :` → เมื่อต้องการแสดง A หรือ B

**ข้อระวัง:**
```jsx
// ❌ อันตราย — ถ้า posts.length เป็น 0 จะ render ตัวเลข 0 ออกหน้าจอ
{posts.length && <PostList />}

// ✅ แปลงเป็น boolean ก่อน
{posts.length > 0 && <PostList />}
```

---

## 6. Key Prop ใน .map()

**คำถาม:** ทำไมต้องมี `key` prop เวลาใช้ `.map()`?

**คำตอบ:**
React ใช้ `key` เพื่อระบุว่า element ไหนเปลี่ยนแปลง เพิ่ม หรือถูกลบ — ช่วยให้ React update DOM ได้แม่นยำและเร็วขึ้น ไม่ต้อง re-render ทั้งหมด

```jsx
// ❌ ไม่มี key → React ไม่รู้ว่า item ไหนเปลี่ยน → warning + อาจ bug
{posts.map(post => <PostCard post={post} />)}

// ✅ ใช้ id ที่ unique และไม่เปลี่ยน
{posts.map(post => <PostCard key={post.id} post={post} />)}

// ❌ ห้ามใช้ index เป็น key (ถ้า list มีการ sort หรือ delete)
{posts.map((post, index) => <PostCard key={index} post={post} />)}
```

---

## 7. Lifting State Up

**คำถาม:** อธิบาย Lifting State Up ด้วยตัวอย่างจากโปรเจคนี้

**คำตอบ:**
Lifting State Up = ยก state ขึ้นไปหา **nearest common ancestor** ที่ทุก component ที่ต้องใช้ข้อมูลนั้นมาบรรจบกัน — ไม่ใช่ "ต้องอยู่ที่ App เสมอ"

```
App
└── PostsPage  ← state อยู่ที่นี่ เพราะทุก component ใต้นี้ต้องใช้ posts
    ├── SearchBar  → รับ onSearch (callback)
    ├── PostForm   → รับ editingPost, onSubmit, onCancel
    └── PostList   → รับ posts, onEdit, onDelete
        └── PostCard → รับ post, onEdit, onDelete
```

**หลักการ:**
- State ไหลลงมาเป็น **props**
- Events ไหลขึ้นไปเป็น **callback functions**
- Children ไม่มี state ของตัวเอง — แค่แสดงผลและส่งสัญญาณกลับ

---

## 8. Derived Value vs State

**คำถาม:** `filteredPosts` เป็น state หรือ derived value? ต่างกันยังไง?

**คำตอบ:**
`filteredPosts` เป็น **derived value** — คำนวณจาก state ที่มีอยู่แล้ว ไม่ต้องมี useState

```jsx
// state → เก็บข้อมูลหลัก ต้องมี useState
const [posts, setPosts] = useState([])
const [searchQuery, setSearchQuery] = useState('')

// derived value → คำนวณจาก state อัตโนมัติ ไม่ต้องมี useState
const filteredPosts = posts.filter(post =>
  post.title.toLowerCase().includes(searchQuery.toLowerCase())
)
// ทุกครั้งที่ posts หรือ searchQuery เปลี่ยน → filteredPosts คำนวณใหม่เอง
```

**กฎง่ายๆ:** ถ้าค่านั้นคำนวณได้จาก state ที่มีอยู่แล้ว → **ไม่ต้องเป็น state**

---

## 9. onClick Arrow Function

**คำถาม:** ทำไม `onClick={() => onEdit(post)}` ถึงต้องใช้ arrow function แทน `onClick={onEdit}`?

**คำตอบ:**
`onClick` เรียก handler โดยส่ง **event** เป็น argument แรกเสมอ

```jsx
onClick={onEdit}              // → onEdit(clickEvent)   ❌ ได้ event ไม่ใช่ post
onClick={() => onEdit(post)}  // → anonymous(clickEvent)
                              //   anonymous เรียก onEdit(post) ✅ ได้ post
```

Arrow function ทำหน้าที่เป็น "ตัวกั้น" — รับ event แล้วเลือกส่ง argument ที่ต้องการแทน

---

---

# Bugs ที่พบและบทเรียน

## Bug 1 — try/catch ไม่ครอบ async function

```jsx
// ❌ try ครอบแค่การ "นิยาม" ฟังก์ชัน ไม่ใช่การ "เรียก"
try {
  const fetchData = async () => { ... }
} catch (err) { ... }
fetchData() // ← อยู่นอก try → error ไม่ถูกจับ

// ✅ try/catch ต้องอยู่ข้างใน async function
const fetchData = async () => {
  try { ... } catch (err) { ... } finally { ... }
}
fetchData()
```

## Bug 2 — setState ใน Template Literal

```jsx
// ❌ setError() คือ setter คืนค่า undefined เสมอ
throw new Error(`HTTP ${setError(res.status)}`) // → "HTTP undefined"

// ✅ throw ก่อน ให้ catch จัดการ state
if (!res.ok) throw new Error(`HTTP ${res.status}`)
// catch block จะ setError เอง
```

## Bug 3 — JSX นอก return ไม่ถูก Render

```jsx
// ❌ นอก return → React ไม่เห็น → ไม่แสดงผล
{isLoading && <LoadingSpinner />}
{error && <ErrorMessage />}
return ( ... )

// ✅ ต้องอยู่ใน return
return (
  <div>
    {isLoading && <LoadingSpinner />}
    {error && <ErrorMessage />}
  </div>
)
```

## Bug 4 — .map() ใช้ {} ต้องมี return

```jsx
// ❌ {} = block body ต้องเขียน return เอง
posts.map(post => {
  <PostCard key={post.id} post={post} /> // ← ไม่มี return → undefined
})

// ✅ วิธี 1: () = implicit return
posts.map(post => (
  <PostCard key={post.id} post={post} />
))

// ✅ วิธี 2: {} พร้อม return
posts.map(post => {
  return <PostCard key={post.id} post={post} />
})
```

## Bug 5 — Props ไม่ Destructure

```jsx
// ❌ รับ props object ทั้งก้อน
function ErrorMessage(message) {
  return <p>{message}</p> // render object → crash
}

// ✅ destructure ออกมาก่อน
function ErrorMessage({ message }) {
  return <p>{message}</p> // render string ✅
}
```

## Bug 6 — Variable Shadowing

```jsx
const [error, setError] = useState(null) // ← outer 'error'

useEffect(() => {
  const fetchData = async () => {
    try { ... }
    catch (error) { // ← ชื่อซ้ำ! ทับ outer error state
      setError(error)
    }
  }
})

// ✅ เปลี่ยนชื่อ catch parameter
catch (err) {
  setError(err.message)
}
```

## Bug 7 — onClick ส่ง Event แทน Data

```jsx
// ❌ onEdit ได้รับ clickEvent ไม่ใช่ post → JSON.stringify crash
<button onClick={onEdit} value={post}>Edit</button>

// ✅
<button onClick={() => onEdit(post)}>Edit</button>
<button onClick={() => onDelete(post.id)}>Delete</button>
```

## Bug 8 — window.confirm ไม่ได้เรียก

```jsx
// ❌ แค่ชี้ไปที่ function ไม่ได้เรียก
window.confirm
if (cancel) { return } // cancel ไม่มีอยู่จริง

// ✅
const confirmed = window.confirm('ยืนยันการลบโพสต์?')
if (!confirmed) return
```

---

# JSONPlaceholder Limitation

JSONPlaceholder เป็น **Fake API** — ไม่ได้ save ข้อมูลจริง

| Action | Post id 1-100 | Post id 101+ (ที่ Create ใหม่) |
|--------|--------------|-------------------------------|
| Read | ✅ | ❌ ไม่มีในระบบ |
| Create | ✅ simulate | ✅ คืน id: 101 แต่ไม่ save |
| Update | ✅ simulate | ❌ ไม่รู้จัก id นี้ |
| Delete | ✅ simulate | ❌ ไม่รู้จัก id นี้ |
| Refresh | ✅ ข้อมูลเดิม | ❌ หายไป |

**สรุป:** Post ที่ Create ใหม่ใน session นี้ แก้ไข/ลบไม่ได้ผ่าน API — นี่คือ limitation ของ mock API ไม่ใช่ bug ในโค้ด

---

> Phase 1 เสร็จสมบูรณ์ — พร้อมไป Phase 2: localStorage persistence

---

---

# Interview Questions — React

## R1. useState และ useEffect ต่างกันยังไง?

| | useState | useEffect |
|---|---|---|
| หน้าที่ | เก็บและอัปเดตข้อมูลของ component | จัดการ side effects |
| trigger re-render | ✅ ทุกครั้งที่ set | ❌ ไม่ trigger |
| ใช้เมื่อ | ข้อมูลที่เปลี่ยนได้และต้องแสดงผล | fetch API, timer, subscription |

```jsx
// useState → เก็บข้อมูล
const [posts, setPosts] = useState([])

// useEffect → ทำงานหลัง render
useEffect(() => {
  fetch('/posts').then(r => r.json()).then(setPosts)
}, [])
```

**สรุป:** `useState` คือ "ตู้เก็บข้อมูล" — `useEffect` คือ "ทำงานหลังบ้านหลัง render เสร็จ"

---

## R2. Component Lifecycle ของ Functional Component

```
1. Mount   → component ถูกสร้างและแสดงผลครั้งแรก
             useEffect(..., []) รันที่นี่

2. Update  → state หรือ props เปลี่ยน → render ใหม่
             useEffect(..., [dependency]) รันเมื่อ dependency เปลี่ยน

3. Unmount → component ถูกลบออกจากหน้า
             cleanup function ใน useEffect รันที่นี่
```

```jsx
useEffect(() => {
  // Mount: รันครั้งแรก
  const timer = setInterval(() => {}, 1000)

  return () => {
    // Unmount: cleanup ก่อนหายไป
    clearInterval(timer)
  }
}, []) // [] = mount และ unmount เท่านั้น
```

---

## R3. ทำไม React ต้องการ key prop ใน list?

React ใช้ `key` เพื่อ **ระบุ identity** ของแต่ละ element ใน list — ช่วยให้ React รู้ว่า element ไหน เพิ่ม / เปลี่ยน / ลบ โดยไม่ต้อง re-render ทั้งหมด

```jsx
// ❌ ไม่มี key → React render ใหม่ทั้ง list ทุกครั้ง
posts.map(post => <PostCard post={post} />)

// ✅ มี key → React update เฉพาะที่เปลี่ยน
posts.map(post => <PostCard key={post.id} post={post} />)

// ❌ ห้ามใช้ index ถ้า list มีการ sort/delete
posts.map((post, i) => <PostCard key={i} post={post} />)
// เพราะ index เปลี่ยนเมื่อลบ item → React งง → bug
```

---

## R4. Lifting State Up คืออะไร?

ดูคำตอบที่ [หัวข้อ 7 ด้านบน](#7-lifting-state-up)

เพิ่มเติม — **ทำไม state ต้องอยู่ใน PostsPage ไม่ใช่ PostCard:**

```
PostCard รู้จักแค่โพสต์ตัวเองใบเดียว
PostsPage รู้จักโพสต์ทั้งหมด, search query, editing state

ถ้า state อยู่ใน PostCard:
→ PostCard A ลบโพสต์ → PostCard B ไม่รู้ → list ไม่อัปเดต

ถ้า state อยู่ใน PostsPage:
→ ลบโพสต์ → setPosts → ทุก PostCard render ใหม่จาก filteredPosts ✅
```

---

## R5. Controlled vs Uncontrolled Component

| | Controlled | Uncontrolled |
|---|---|---|
| ข้อมูล form อยู่ที่ | React state | DOM โดยตรง |
| อ่านค่าด้วย | state variable | `ref.current.value` |
| ใช้ใน Phase นี้ | ✅ PostForm | ❌ |

```jsx
// ✅ Controlled — React เป็นเจ้าของข้อมูล
const [title, setTitle] = useState('')
<input value={title} onChange={e => setTitle(e.target.value)} />

// Uncontrolled — DOM เป็นเจ้าของข้อมูล
const inputRef = useRef()
<input ref={inputRef} />
// อ่านค่า: inputRef.current.value
```

**แนะนำ:** ใช้ Controlled เสมอใน React — ควบคุมได้ง่ายกว่า validate ง่ายกว่า

---

---

# Interview Questions — JavaScript

## J1. async/await กับ .then() ต่างกันยังไง?

ทั้งคู่จัดการ Promise เหมือนกัน ต่างกันแค่รูปแบบการเขียน

```jsx
// .then() — chain
fetch('/posts')
  .then(res => res.json())
  .then(data => setPosts(data))
  .catch(err => setError(err.message))

// async/await — อ่านง่ายกว่า เหมือนโค้ด synchronous
const fetchData = async () => {
  try {
    const res = await fetch('/posts')
    const data = await res.json()
    setPosts(data)
  } catch (err) {
    setError(err.message)
  }
}
```

**เลือกใช้:** `async/await` อ่านง่ายกว่าและ error handling ชัดเจนกว่า — แนะนำสำหรับ React

---

## J2. Spread Operator ... ทำงานยังไง?

"คัดลอกทุกอย่างออกมา" — ใช้ได้ทั้ง array และ object

```jsx
// Object spread
const post = { id: 1, title: 'Hello', body: 'World' }
const updated = { ...post, title: 'Updated' }
// → { id: 1, title: 'Updated', body: 'World' }
// property ทีหลังทับ property เดิม

// Array spread
const posts = [1, 2, 3]
const newPosts = [newPost, ...posts]
// → [newPost, 1, 2, 3]

// ใช้ใน PostForm
onSubmit({ ...editingPost, title, body })
// → คัดลอกทุก field จาก editingPost แล้วทับ title และ body ด้วยค่าใหม่
```

---

## J3. ทำไม State Management ใน React ต้องการ Immutability?

React เปรียบเทียบ state เดิมกับใหม่โดย **reference** — ถ้าแก้ object/array ตรงๆ reference ไม่เปลี่ยน → React คิดว่าไม่มีอะไรเปลี่ยน → ไม่ re-render

```jsx
// ❌ mutate ตรงๆ → React ไม่รู้ → ไม่ re-render
posts.push(newPost)
setPosts(posts) // reference เดิม → React ไม่ทำอะไร

// ✅ สร้าง array ใหม่ → reference ใหม่ → React รู้ว่าเปลี่ยน → re-render
setPosts([newPost, ...posts])    // create
setPosts(prev => prev.filter(p => p.id !== id))   // delete
setPosts(prev => prev.map(p => p.id === id ? updated : p)) // update
```

---

## J4. filter() map() find() ต่างกันยังไง?

| method | คืนค่า | ใช้เมื่อ |
|--------|--------|---------|
| `.filter()` | array ใหม่ (เฉพาะที่ผ่าน condition) | กรองข้อมูล |
| `.map()` | array ใหม่ (ขนาดเท่าเดิม) | แปลงข้อมูลทุกตัว |
| `.find()` | element เดียว หรือ undefined | หาตัวแรกที่ตรงเงื่อนไข |

```jsx
const posts = [
  { id: 1, title: 'React' },
  { id: 2, title: 'Vue' },
  { id: 3, title: 'React Native' },
]

// filter → เอาเฉพาะที่มีคำว่า "React"
posts.filter(p => p.title.includes('React'))
// → [{ id: 1 }, { id: 3 }]  ← array 2 ตัว

// map → แปลงทุกตัว
posts.map(p => p.title)
// → ['React', 'Vue', 'React Native']  ← array 3 ตัว

// find → หาตัวแรกที่ id = 2
posts.find(p => p.id === 2)
// → { id: 2, title: 'Vue' }  ← object เดียว (ไม่ใช่ array)
```

---

## J5. null กับ undefined ต่างกันยังไง?

| | null | undefined |
|---|---|---|
| ความหมาย | "ตั้งใจให้ว่าง" | "ยังไม่มีค่า / ไม่ได้กำหนด" |
| กำหนดโดย | นักพัฒนา | JavaScript เอง |
| typeof | `"object"` (quirk ของ JS) | `"undefined"` |

```jsx
// ในโปรเจคนี้ใช้ null เพราะ "ตั้งใจ" ให้ไม่มีค่า
const [error, setError] = useState(null)       // ยังไม่มี error
const [editingPost, setEditingPost] = useState(null) // ยังไม่ได้เลือก

// null ชัดเจนกว่า undefined ว่า "เราตั้งใจให้ว่าง"
// undefined = "ลืมกำหนดค่า" หรือ "ไม่มีอยู่จริง"

// เช็ค
if (editingPost !== null) { ... }  // edit mode
if (!editingPost) { ... }          // create mode (null และ undefined ผ่านทั้งคู่)
```
