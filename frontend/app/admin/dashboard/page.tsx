'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import axios from 'axios'
import { Users, BookOpen, CheckCircle, XCircle, LogOut, Plus } from 'lucide-react'

interface Teacher {
  id: number
  email: string
  full_name: string
  role: string
  is_approved: boolean
}

interface Course {
  id: number
  title: string
  description: string
  category: string
}

export default function AdminDashboard() {
  const { user, token, logout } = useAuth()
  const router = useRouter()
  const [pendingTeachers, setPendingTeachers] = useState<Teacher[]>([])
  const [allTeachers, setAllTeachers] = useState<Teacher[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [showCourseForm, setShowCourseForm] = useState(false)
  const [showAssignForm, setShowAssignForm] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState<number | null>(null)
  const [courseForm, setCourseForm] = useState({ title: '', description: '', category: '' })
  const [assignForm, setAssignForm] = useState({ courseId: '', salary: '' })

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/login')
      return
    }
    fetchData()
  }, [user])

  const fetchData = async () => {
    try {
      const [pendingRes, allTeachersRes, coursesRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/teachers/pending`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/teachers`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/courses`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ])
      setPendingTeachers(pendingRes.data)
      setAllTeachers(allTeachersRes.data)
      setCourses(coursesRes.data || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const approveTeacher = async (teacherId: number) => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/teachers/${teacherId}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      fetchData()
      alert('Öğretmen onaylandı!')
    } catch (error) {
      alert('Onaylama sırasında bir hata oluştu')
    }
  }

  const createCourse = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/courses`,
        courseForm,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setCourseForm({ title: '', description: '', category: '' })
      setShowCourseForm(false)
      fetchData()
      alert('Ders oluşturuldu!')
    } catch (error) {
      alert('Ders oluşturulurken bir hata oluştu')
    }
  }

  const assignCourse = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedTeacher) return
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/teachers/${selectedTeacher}/courses/${assignForm.courseId}`,
        { salary: parseFloat(assignForm.salary) },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setAssignForm({ courseId: '', salary: '' })
      setSelectedTeacher(null)
      setShowAssignForm(false)
      fetchData()
      alert('Ders atandı!')
    } catch (error) {
      alert('Ders atanırken bir hata oluştu')
    }
  }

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
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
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
        {/* Pending Teachers Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Bekleyen Öğretmen Kayıtları</h2>
            </div>
          </div>
          
          {pendingTeachers.length === 0 ? (
            <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">
              Bekleyen öğretmen kaydı bulunmamaktadır.
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Ad Soyad
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      E-posta
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      İşlemler
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {pendingTeachers.map((teacher) => (
                    <tr key={teacher.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {teacher.full_name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {teacher.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => approveTeacher(teacher.id)}
                          className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Onayla
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Courses Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-primary-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Dersler</h2>
            </div>
            <button
              onClick={() => setShowCourseForm(!showCourseForm)}
              className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
            >
              <Plus className="h-5 w-5" />
              <span>Yeni Ders Ekle</span>
            </button>
          </div>

          {showCourseForm && (
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h3 className="text-xl font-bold mb-4">Yeni Ders Oluştur</h3>
              <form onSubmit={createCourse} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Başlık</label>
                  <input
                    type="text"
                    value={courseForm.title}
                    onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Açıklama</label>
                  <textarea
                    value={courseForm.description}
                    onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
                  <input
                    type="text"
                    value={courseForm.category}
                    onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                  >
                    Oluştur
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCourseForm(false)}
                    className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                  >
                    İptal
                  </button>
                </div>
              </form>
            </div>
          )}

          {courses.length === 0 ? (
            <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">
              Henüz ders bulunmamaktadır.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div key={course.id} className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-gray-600 mb-4">{course.description || 'Açıklama yok'}</p>
                  {course.category && (
                    <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm mb-4">
                      {course.category}
                    </span>
                  )}
                  <button
                    onClick={() => {
                      setAssignForm({ courseId: course.id.toString(), salary: '' })
                      setShowAssignForm(true)
                    }}
                    className="w-full mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                  >
                    Öğretmene Ata
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Assign Course Modal */}
        {showAssignForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
              <h3 className="text-xl font-bold mb-4">Ders Ata</h3>
              <form onSubmit={assignCourse} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Öğretmen Seç
                  </label>
                  <select
                    value={selectedTeacher || ''}
                    onChange={(e) => setSelectedTeacher(parseInt(e.target.value))}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Öğretmen seçin...</option>
                    {allTeachers
                      .filter(t => t.is_approved)
                      .map((teacher) => (
                        <option key={teacher.id} value={teacher.id}>
                          {teacher.full_name} ({teacher.email})
                        </option>
                      ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ücret</label>
                  <input
                    type="number"
                    step="0.01"
                    value={assignForm.salary}
                    onChange={(e) => setAssignForm({ ...assignForm, salary: e.target.value })}
                    required
                    placeholder="0.00"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                  >
                    Ata
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAssignForm(false)
                      setSelectedTeacher(null)
                      setAssignForm({ courseId: '', salary: '' })
                      fetchData()
                    }}
                    className="flex-1 px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                  >
                    İptal
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

