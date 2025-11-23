'use client'

import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { GraduationCap, Users, BookOpen, Shield } from 'lucide-react'

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-2xl font-bold text-gray-900">Kampüsten</span>
            </div>
            <div className="flex items-center space-x-4">
              {user ? (
                <Link
                  href={`/${user.role}/dashboard`}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="px-4 py-2 text-gray-700 hover:text-primary-600 transition"
                  >
                    Giriş Yap
                  </Link>
                  <Link
                    href="/register"
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                  >
                    Kayıt Ol
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Kampüsten'e Hoş Geldiniz
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Modern eğitim platformumuz ile öğrenmeye başlayın. Ücretsiz kayıt olun ve 
            kaliteli eğitim içeriklerine erişin.
          </p>
          
          {!user && (
            <div className="flex justify-center space-x-4">
              <Link
                href="/register"
                className="px-8 py-3 bg-primary-600 text-white rounded-lg text-lg font-semibold hover:bg-primary-700 transition shadow-lg"
              >
                Hemen Başla
              </Link>
              <Link
                href="/login"
                className="px-8 py-3 bg-white text-primary-600 rounded-lg text-lg font-semibold hover:bg-gray-50 transition shadow-lg border-2 border-primary-600"
              >
                Giriş Yap
              </Link>
            </div>
          )}
        </div>

        {/* Features */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Öğrenci Girişi</h3>
            <p className="text-gray-600">
              Ücretsiz kayıt olun ve sunduğumuz tüm eğitim içeriklerine erişin. 
              Onaylanmış öğretmenlerimizi görüntüleyin.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <BookOpen className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Öğretmen Girişi</h3>
            <p className="text-gray-600">
              Öğretmen olarak kayıt olun. Admin onayından sonra size atanan dersleri 
              ve ücretleri görüntüleyin.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Shield className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Admin Paneli</h3>
            <p className="text-gray-600">
              Öğretmen kayıtlarını onaylayın ve ders atamaları yapın. 
              Platform yönetimini kolaylaştırın.
            </p>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-20 bg-white rounded-xl shadow-lg p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Ne Yapıyoruz?
          </h2>
          <div className="max-w-4xl mx-auto space-y-4 text-gray-600">
            <p>
              Kampüsten, modern eğitim teknolojileri ile öğrencilere ve öğretmenlere 
              hizmet veren bir platformdur. Ücretsiz kayıt sistemi ile herkesin 
              kaliteli eğitime erişmesini sağlıyoruz.
            </p>
            <p>
              Platformumuzda öğrenciler, admin tarafından onaylanmış öğretmenleri 
              görüntüleyebilir ve sunduğumuz eğitim hizmetlerine erişebilir. 
              Öğretmenler ise kendilerine atanan dersleri ve ücretleri takip edebilir.
            </p>
            <p>
              Admin paneli üzerinden öğretmen kayıtları onaylanır ve ders atamaları 
              yapılır. Bu sayede platformun düzenli ve kontrollü bir şekilde 
              yönetilmesi sağlanır.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

