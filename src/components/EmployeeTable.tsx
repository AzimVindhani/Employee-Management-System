import React from 'react'
import type { Employee } from '../types/employee'

type Props = {
  employees: Employee[]
  onEdit: (id: string) => void
  onDelete: (id: string) => void
}

export default function EmployeeTable({ employees, onEdit, onDelete }: Props) {
  return (
    <div className="table-wrap">
      {employees.length === 0 ? (
        <div className="empty">No records available.</div>
      ) : (
        <div className="table-scroll">
          <table className="table">
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Salary</th>
                <th style={{ width: 160 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((e) => (
                <tr key={e.id}>
                  <td>{e.employeeId}</td>
                  <td>{e.name}</td>
                  <td>{e.department}</td>
                  <td>{e.designation}</td>
                  <td>{e.salary.toLocaleString()}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn small" type="button" onClick={() => onEdit(e.id)}>
                        Edit
                      </button>
                      <button
                        className="btn small danger"
                        type="button"
                        onClick={() => {
                          const ok = window.confirm('Are you sure you want to delete this employee?')
                          if (!ok) return
                          onDelete(e.id)
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

