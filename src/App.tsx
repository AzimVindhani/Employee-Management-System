import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import EmployeeForm from './components/EmployeeForm'
import EmployeeTable from './components/EmployeeTable'
import Search from './components/Search'
import Footer from './components/Footer'
import type { Employee } from './types/employee'
import { loadEmployees, saveEmployees } from './utils/storage'
import React from 'react'

const STORAGE_KEY = 'employee-management-employees-v1'

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const saved = loadEmployees<Employee>(STORAGE_KEY)
    if (saved?.length) setEmployees(saved)
  }, [])

  useEffect(() => {
    saveEmployees(STORAGE_KEY, employees)
  }, [employees])

  const totalEmployees = employees.length

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return employees

    return employees.filter((e) => {
      return (
        e.employeeId.toLowerCase().includes(q) ||
        e.name.toLowerCase().includes(q)
      )
    })
  }, [employees, query])

  const editingEmployee = useMemo(() => {
    if (!editingId) return null
    return employees.find((e) => e.id === editingId) ?? null
  }, [employees, editingId])

  function upsertEmployee(payload: Omit<Employee, 'id'> & { id?: string }) {
    if (payload.id) {
      setEmployees((prev) => prev.map((e) => (e.id === payload.id ? { ...e, ...payload } : e)))
      setEditingId(null)
      return
    }

    const newEmployee: Employee = {
      id: crypto.randomUUID(),
      employeeId: payload.employeeId,
      name: payload.name,
      department: payload.department,
      designation: payload.designation,
      salary: payload.salary,
    }
    setEmployees((prev) => [newEmployee, ...prev])
  }

  function requestEdit(id: string) {
    setEditingId(id)
  }

  function cancelEdit() {
    setEditingId(null)
  }

  function removeEmployee(id: string) {
    setEmployees((prev) => prev.filter((e) => e.id !== id))
    if (editingId === id) setEditingId(null)
  }

  return (
    <div className="app-shell">
      <Header title="Employee Management System" />

      <main className="container">
        <section className="panel">
          <div className="panel-head">
            <h2 className="panel-title">Employee Details</h2>
            <div className="pill" aria-label="Total employees">
              Total Employees: <strong>{totalEmployees}</strong>
            </div>
          </div>

          <EmployeeForm
            key={editingId ?? 'new'}
            initial={editingEmployee}
            onCancel={cancelEdit}
            onSubmit={upsertEmployee}
            existingEmployees={employees}
          />
        </section>

        <section className="panel">
          <div className="panel-head">
            <h2 className="panel-title">Records</h2>
            <Search value={query} onChange={setQuery} />
          </div>

          <EmployeeTable
            employees={filtered}
            onEdit={requestEdit}
            onDelete={removeEmployee}
          />
        </section>
      </main>

      <Footer />
    </div>
  )
}

