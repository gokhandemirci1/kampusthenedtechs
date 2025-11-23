'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import axios from 'axios'
import { BookOpen, LogOut, DollarSign } from 'lucide-react'

interface TeacherCourse {
  id: number
  title: string
  description: string
  category: string
  salary: number
  assigned_at: string
}

export default function TeacherDashboard() {
  const { user, token, logout } = useAuth()
  const router = useRouter()
  const [courses, setCourses] = useState<TeacherCourse[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user || user.role !== 'teacher') {
      router.push('/login')
      return
    }
    if (!user.is_approved) {
      alert('Hesabınız henüz admin tarafından onaylanmamıştır.')
      router.push('/')
      return
    }
    fetchCourses()
  }, [user])

  const fetchCourses = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/teacher/courses`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )
      setCourses(response.data)
    } catch (error) {
      console.error('Error fetching courses:', error)
    } finally {
      setLoading(false)
    }
  }

  const totalSalary = courses.reduce((sum, course) => sum + Number(course.salary), 0)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Yükleniyor...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Öğretmen Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Hoş geldiniz, {user?.full_name}</span>
              <button
                onClick={logout}
                className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                <LogOut className="h-5 w-5" />
                <span>Çıkış</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Card */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl shadow-lg p-6 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-100 mb-2">Toplam Ücret</p>
              <p className="text-4xl font-bold">{totalSalary.toFixed(2)} ₺</p>
            </div>
            <DollarSign className="h-16 w-16 text-primary-200" />
          </div>
        </div>

        {/* Courses Section */}
        <div>
          <div className="flex items-center mb-6">
            <BookOpen className="h-8 w-8 text-primary-600 mr-3" />
            <h2 className="text-3xl font-bold text-gray-900">Atanan Derslerim</h2>
          </div>
          
          {courses.length === 0 ? (
            <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">
              Size henüz ders atanmamıştır.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div key={course.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-gray-600 mb-4">{course.description || 'Açıklama bulunmamaktadır.'}</p>
                  {course.category && (
                    <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm mb-4">
                      {course.category}
                    </span>
                  )}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Ücret:</span>
                      <span className="text-2xl font-bold text-primary-600">{Number(course.salary).toFixed(2)} ₺</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      Atanma Tarihi: {new Date(course.assigned_at).toLocaleDateString('tr-TR')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

