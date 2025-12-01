'use client';

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { useSearchParams, useRouter } from 'next/navigation';
// import { useRouter } from 'next/router';

// Login Page Component
export default function LoginPage() {

  const router = useRouter();
  const [login_form, set_login_form] = useState({
    email: '',
    password: ''
  });

  const change_login_form = (e) => {
    const {name, value} = e.target;
    set_login_form((prev) => ({
      ...prev, [name]: value
    }));
  }

  const login = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/auth', login_form, {withCredentials: true});
      console.log(response);

      // router.push()
    }catch(e){
      console.log(e);
    }
    
  }

  const search_params = useSearchParams();
  console.log(search_params.get('from'));
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Login Form Container */}
      <div className="flex items-center justify-center px-4 py-16 sm:py-24">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-lg shadow-lg p-8 sm:p-10">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center">
                {search_params.get('from') === 'protected' ? 'Login terlebih dahulu' : 'Masuk ke Akun Anda'}
              </h1>
            </div>

            {/* Login Form */}
            <div className="space-y-6">
              {/* Email Field */}
              <div>
                <label 
                  htmlFor="email" 
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Alamat Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={login_form.email}
                  onChange={(e) => change_login_form(e)}
                  placeholder="Masukkan alamat email Anda"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                  required
                />
              </div>

              {/* Password Field */}
              <div>
                <label 
                  htmlFor="password" 
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Kata Sandi
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={login_form.password}
                  onChange={(e) => change_login_form(e)}
                  placeholder="Masukkan kata sandi Anda"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-md text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                onClick={login}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-3 rounded-md transition duration-200 shadow-sm hover:shadow-md"
              >
                Masuk
              </button>

              {/* Sign Up Link */}
              <div className="text-center pt-2">
                <p className="text-sm text-gray-600">
                  Belum punya akun?{' '}
                  <a 
                    href="/register" 
                    className="text-cyan-600 hover:text-cyan-700 font-medium hover:underline"
                  >
                    Daftar
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}