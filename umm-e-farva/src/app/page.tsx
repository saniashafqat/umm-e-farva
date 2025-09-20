'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 py-12">
      <h1 className="text-5xl font-bold text-blue-800 mb-8 text-center">Welcome to Global University</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Image
          src="/university1.jpg"
          alt="University Front View"
          width={500}
          height={300}
          className="rounded-lg shadow-md"
        />
        <Image
          src="/university2.jpg"
          alt="Campus Life"
          width={500}
          height={300}
          className="rounded-lg shadow-md"
        />
      </div>

      <div className="space-x-6">
        <Link href="/about" className="text-blue-600 text-lg hover:underline">About</Link>
        <Link href="/contact" className="text-blue-600 text-lg hover:underline">Contact</Link>
      </div>
    </div>
  )
}

export default Home
