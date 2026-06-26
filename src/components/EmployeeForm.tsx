import { useMemo, useState } from 'react'
import type { Employee } from '../types/employee'
import React from 'react'

type Props = {
  initial: Employee | null
  onSubmit: (payload: Omit<Employee, 'id'> & { id?: string }) => void
  onCancel: () => void
  existingEmployees: Employee[]
}

type FormState = {
  employeeId: string
  name: string
  department: string
  designation: string
  salary: string
}

const initialState: FormState = {
  employeeId: '',
  name: '',
  department: '',
  designation: '',
  salary: '',
}

export default function EmployeeForm({ initial, onSubmit, onCancel, existingEmployees }: Props) {
  const [form, setForm] = useState<FormState>(() => {
    if (!initial) return initialState
    return {
      employeeId: initial.employeeId,
      name: initial.name,
      department: initial.department,
      designation: initial.designation,
      salary: String(initial.salary),
    }
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const isEdit = !!initial

  const employeeIdTaken = useMemo(() => {
    if (!initial) return false
    return existingEmployees.some(
      (e) => e.employeeId === form.employeeId && e.id !== initial.id,
    )
  }, [existingEmployees, form.employeeId, initial])

  function validate(next: FormState) {
    const nextErrors: Record<string, string> = {}

    if (!next.employeeId.trim()) nextErrors.employeeId = 'Employee ID is required.'
    if (!next.name.trim()) nextErrors.name = 'Employee Name is required.'
    if (!next.department.trim()) nextErrors.department = 'Department is required.'
    if (!next.designation.trim()) nextErrors.designation = 'Designation is required.'

    const salaryNum = Number(next.salary)
    if (!next.salary.trim()) {
      nextErrors.salary = 'Salary is required.'
    } else if (Number.isNaN(salaryNum) || salaryNum <= 0) {
      nextErrors.salary = 'Salary must be a positive number.'
    }

    const normalizedId = next.employeeId.trim()
    const duplicateInCreate = !initial && existingEmployees.some((e) => e.employeeId === normalizedId)
    if (duplicateInCreate) nextErrors.employeeId = 'Employee ID already exists.'

    if (initial && employeeIdTaken) nextErrors.employeeId = 'Employee ID already exists.'

    return nextErrors
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const salaryNum = Number(form.salary)

    if (initial) {
      onSubmit({
        id: initial.id,
        employeeId: form.employeeId.trim(),
        name: form.name.trim(),
        department: form.department.trim(),
        designation: form.designation.trim(),
        salary: salaryNum,
      })
      return
    }

    onSubmit({
      employeeId: form.employeeId.trim(),
      name: form.name.trim(),
      department: form.department.trim(),
      designation: form.designation.trim(),
      salary: salaryNum,
    })

    setForm(initialState)
    setErrors({})
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="grid">
        <div className="field">
          <label htmlFor="employeeId">Employee ID</label>
          <input
            id="employeeId"
            value={form.employeeId}
            onChange={(e) => setForm((p) => ({ ...p, employeeId: e.target.value }))}
            placeholder="e.g. EMP-1001"
            disabled={isEdit}
          />
          {errors.employeeId && <div className="error">{errors.employeeId}</div>}
        </div>

        <div className="field">
          <label htmlFor="name">Employee Name</label>
          <input
            id="name"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            placeholder="e.g. Alice"
          />
          {errors.name && <div className="error">{errors.name}</div>}
        </div>

        <div className="field">
          <label htmlFor="department">Department</label>
          <input
            id="department"
            value={form.department}
            onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
            placeholder="e.g. IT"
          />
          {errors.department && <div className="error">{errors.department}</div>}
        </div>

        <div className="field">
          <label htmlFor="designation">Designation</label>
          <input
            id="designation"
            value={form.designation}
            onChange={(e) => setForm((p) => ({ ...p, designation: e.target.value }))}
            placeholder="e.g. Developer"
          />
          {errors.designation && <div className="error">{errors.designation}</div>}
        </div>

        <div className="field">
          <label htmlFor="salary">Salary</label>
          <input
            id="salary"
            type="number"
            min="0"
            step="0.01"
            value={form.salary}
            onChange={(e) => setForm((p) => ({ ...p, salary: e.target.value }))}
            placeholder="e.g. 75000"
          />
          {errors.salary && <div className="error">{errors.salary}</div>}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn primary">
          {isEdit ? 'Update Employee' : 'Add Employee'}
        </button>

        {isEdit && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

