import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { defaultStudent } from '../data/student.js'

const STORAGE_KEY = 'bharat-vidya-student'
const StudentContext = createContext(null)

function readStudent() {
  try {
    const savedStudent = localStorage.getItem(STORAGE_KEY)
    return savedStudent ? JSON.parse(savedStudent) : null
  } catch {
    return null
  }
}

export function StudentProvider({ children }) {
  const [registeredStudent, setRegisteredStudent] = useState(readStudent)
  const student = registeredStudent || defaultStudent

  useEffect(() => {
    if (registeredStudent) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(registeredStudent))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [registeredStudent])

  const value = useMemo(() => ({
    student,
    isRegistered: Boolean(registeredStudent),
    saveStudent: (nextStudent) => setRegisteredStudent(nextStudent),
    resetStudent: () => setRegisteredStudent(null),
  }), [student, registeredStudent])

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
}

export function useStudent() {
  const context = useContext(StudentContext)
  if (!context) throw new Error('useStudent must be used within StudentProvider')
  return context
}
