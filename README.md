# Smart Assignment Submission System with Plagiarism Detection

A full-stack application for assignment submission and automatic plagiarism detection using **Cosine Similarity**.
Built for the purpose of an internship evaluation.

## 🚀 Features

### 👨‍🏫 Teacher Dashboard
- **Create Assignments**: Easy interface to post new coursework.
- **View Submissions**: comprehensive list of student work.
- **Plagiarism Detection**: 
  - **Automatic Analysis**: Runs immediately upon student submission.
  - **Color-Coded Reports**: 
    - 🔴 **Red**: High similarity (>60%)
    - 🟠 **Orange**: Moderate similarity (30-60%)
    - 🟢 **Green**: Unique work (<30%)

### 👨‍🎓 Student Dashboard
- **View Work**: See pending assignments and due dates.
- **Submit Work**: Direct text submission interface.
- **Real-time Status**: Track successful submissions.

## 🛠️ Tech Stack

- **Backend**: Java 17, Spring Boot 3.2
  - **Security**: Spring Security + JWT
  - **Database**: JPA / Hibernate + MySQL
  - **Algorithm**: Vector Space Model (Cosine Similarity)
- **Frontend**: React.js 18 + Vite
  - **Styling**: Modern, Clean CSS (No frameworks)
  - **Network**: Axios
  - **Routing**: React Router DOM 6

## ⚙️ Setup & Run

### Prerequisites
- Java 17+
- Node.js 16+
- MySQL 8.0+

### 1. Database Setup
Create a schema in MySQL:
```sql
CREATE DATABASE plagiarism_db;
```

### 2. Backend
Navigate to `backend/` and run:
```bash
mvn spring-boot:run
```
*Port: 8080*

### 3. Frontend
Navigate to `frontend/` and run:
```bash
npm install
npm run dev
```
*Port: 5173*

## 🧪 Testing

1. **Register** a Teacher account -> Create an Assignment.
2. **Register** a Student account -> Submit text.
3. **Register** another Student -> Submit likely text.
4. **Log in** as Teacher -> Check the similarity score!

## 📝 License
This project is open source.
