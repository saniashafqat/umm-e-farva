'use client'
import React from 'react'
import Link from 'next/link'

const About = () => {
  return (
    <div className="min-h-screen bg-white px-8 py-12">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">About Global University</h1>
      <p className="text-lg text-gray-700 leading-8">
        Global University is a center of excellence, dedicated to developing future leaders through cutting-edge education and innovation. 
        Established in 2010, the university has quickly grown into one of the most dynamic and diverse academic institutions in South Asia.
      </p>
      <p className="text-lg text-gray-700 leading-8 mt-4">
        With a strong focus on research, sustainability, and global impact, Global University offers a range of programs in engineering, health sciences, 
        information technology, and liberal arts. Our mission is to empower students to think critically, act ethically, and serve society.
      </p>
      <Link href="/" className="text-blue-600 hover:underline mt-6 inline-block">← Back to Home</Link>
    </div>
  )
}

export default About
