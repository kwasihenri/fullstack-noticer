# 🗞️ Fullstack Noticer

A **React + Node.js Notice Board** where stakeholders (Course Reps, Lecturers) can post class notices, schedules, or updates — for example, “We have class at 10am.”  
Students of that class can easily view all posted notices in a clean and interactive interface.

---

## 🚀 About the Project

**Fullstack Noticer** is a simple but powerful full-stack application designed for university environments like **Takoradi Technical University**.  
It demonstrates seamless communication between **frontend (React)** and **backend (Node.js + Express)**, showcasing how real-time academic updates can be shared effortlessly.

---

## 🧠 Features

- 📝 **Add Notices:** Lecturers and Course Reps can post class updates or announcements.  
- 👀 **View Notices:** Students can view notices specific to their class or department.  
- 🗂️ **Categorized Notices:** Notices are organized by course or department.  
- 🔄 **Auto-Sorted:** Newer notices appear at the top.  
- 💾 **Persistent Storage:** Data is stored in a JSON file (or database if configured).  
- 💡 **Full Stack Integration:** React frontend communicates with Node.js backend via REST API.

---

## ⚙️ Tech Stack

### **Frontend**
- React (Vite or CRA)
- Fetch (for API requests)
- React Hooks
-  plain CSS (for styling)

### **Backend**
- Node.js
- Express.js
- CORS middleware
- JSON file (for simple data persistence)

---

## 🧩 Folder Structure

```bash
├── frontend/ # React frontend
│ ├── src/
│ │ ├── App.js
│ │ ├── components/
│ │ │ ├── NoticeList.js
│ │ │ ├── AddNoticeForm.js
│ │ │ └── NoticeCard.js
│ │ └── api/
│ │ └── noticeService.js
│ └── package.json
│
├── server/ # Express, Node.js backend
│ ├── models/
│ │ └── notices.json
│ ├── routes/
│ │ └── noticeRoutes.js
│ ├── controllers/
│ │ └── noticeControllers.json
│ ├── server.js
│ └── package.json
│
└── README.md

```
```yaml

---

## 🖥️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/kwasihenri/fullstack-noticer.git
cd fullstack-noticer

```







