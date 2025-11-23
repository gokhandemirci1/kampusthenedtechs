from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import Optional, List
import os

from database import SessionLocal, engine, Base
from models import User, Course, TeacherCourse
from schemas import (
    UserCreate, UserResponse, UserLogin, 
    CourseCreate, CourseResponse, TeacherCourseAssign,
    Token, TokenData
)
from auth import (
    verify_password, get_password_hash, 
    create_access_token, get_current_user, 
    get_current_admin, get_current_teacher
)

# Create tables (only if they don't exist)
try:
    Base.metadata.create_all(bind=engine)
except Exception as e:
    print(f"Warning: Could not create tables: {e}")
    print("Tables may already exist or database connection issue.")

app = FastAPI(title="Kampüsten API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "https://*.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/auth/login")

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
async def root():
    return {"message": "Kampüsten API", "version": "1.0.0"}


# Authentication endpoints
@app.post("/api/auth/register", response_model=UserResponse)
async def register(user_data: UserCreate, db: Session = Depends(get_db)):
    try:
        # Check if user exists
        db_user = db.query(User).filter(User.email == user_data.email).first()
        if db_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Validate role
        if user_data.role not in ["admin", "teacher", "student"]:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid role. Must be admin, teacher, or student"
            )
        
        # Create user
        hashed_password = get_password_hash(user_data.password)
        db_user = User(
            email=user_data.email,
            full_name=user_data.full_name,
            hashed_password=hashed_password,
            role=user_data.role,
            is_approved=False if user_data.role == "teacher" else True
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        
        return db_user
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Registration failed: {str(e)}"
        )


@app.post("/api/auth/login", response_model=Token)
async def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.email == form_data.username).first()
    
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Check if teacher is approved
    if user.role == "teacher" and not user.is_approved:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Teacher account pending approval"
        )
    
    access_token = create_access_token(data={"sub": user.email, "role": user.role})
    return {"access_token": access_token, "token_type": "bearer"}


@app.get("/api/auth/me", response_model=UserResponse)
async def get_current_user_info(
    current_user: User = Depends(get_current_user)
):
    return current_user


# Admin endpoints
@app.get("/api/admin/teachers/pending", response_model=List[UserResponse])
async def get_pending_teachers(
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    teachers = db.query(User).filter(
        User.role == "teacher",
        User.is_approved == False
    ).all()
    return teachers


@app.get("/api/admin/teachers", response_model=List[UserResponse])
async def get_all_teachers(
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    teachers = db.query(User).filter(User.role == "teacher").all()
    return teachers


@app.post("/api/admin/teachers/{teacher_id}/approve", response_model=UserResponse)
async def approve_teacher(
    teacher_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    teacher = db.query(User).filter(User.id == teacher_id).first()
    if not teacher or teacher.role != "teacher":
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Teacher not found"
        )
    
    teacher.is_approved = True
    db.commit()
    db.refresh(teacher)
    return teacher


@app.get("/api/admin/courses", response_model=List[CourseResponse])
async def get_all_courses(
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    courses = db.query(Course).all()
    return courses


@app.post("/api/admin/courses", response_model=CourseResponse)
async def create_course(
    course_data: CourseCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    db_course = Course(
        title=course_data.title,
        description=course_data.description,
        category=course_data.category
    )
    db.add(db_course)
    db.commit()
    db.refresh(db_course)
    return db_course


@app.post("/api/admin/teachers/{teacher_id}/courses/{course_id}", response_model=dict)
async def assign_course_to_teacher(
    teacher_id: int,
    course_id: int,
    assignment_data: TeacherCourseAssign,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    teacher = db.query(User).filter(User.id == teacher_id, User.role == "teacher").first()
    if not teacher:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Teacher not found"
        )
    
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found"
        )
    
    # Check if assignment already exists
    existing = db.query(TeacherCourse).filter(
        TeacherCourse.teacher_id == teacher_id,
        TeacherCourse.course_id == course_id
    ).first()
    
    if existing:
        existing.salary = assignment_data.salary
        db.commit()
        return {"message": "Assignment updated", "teacher_course": existing}
    
    teacher_course = TeacherCourse(
        teacher_id=teacher_id,
        course_id=course_id,
        salary=assignment_data.salary
    )
    db.add(teacher_course)
    db.commit()
    db.refresh(teacher_course)
    
    return {"message": "Course assigned successfully", "teacher_course": teacher_course}


# Student endpoints
@app.get("/api/student/services", response_model=List[CourseResponse])
async def get_services(
    db: Session = Depends(get_db),
    student: User = Depends(get_current_user)
):
    if student.role != "student":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only students can access this endpoint"
        )
    
    courses = db.query(Course).all()
    return courses


@app.get("/api/student/teachers", response_model=List[UserResponse])
async def get_approved_teachers(
    db: Session = Depends(get_db),
    student: User = Depends(get_current_user)
):
    if student.role != "student":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only students can access this endpoint"
        )
    
    teachers = db.query(User).filter(
        User.role == "teacher",
        User.is_approved == True
    ).all()
    return teachers


# Teacher endpoints
@app.get("/api/teacher/courses", response_model=List[dict])
async def get_teacher_courses(
    db: Session = Depends(get_db),
    teacher: User = Depends(get_current_teacher)
):
    teacher_courses = db.query(TeacherCourse).filter(
        TeacherCourse.teacher_id == teacher.id
    ).all()
    
    result = []
    for tc in teacher_courses:
        course = db.query(Course).filter(Course.id == tc.course_id).first()
        result.append({
            "id": course.id,
            "title": course.title,
            "description": course.description,
            "category": course.category,
            "salary": tc.salary,
            "assigned_at": tc.assigned_at
        })
    
    return result


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

