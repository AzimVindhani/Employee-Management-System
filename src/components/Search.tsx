import React from "react";

export default function Search({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="search">
      <label className="sr-only" htmlFor="search">
        Search employees
      </label>
      <input
        id="search"
        type="text"
        value={value}
        placeholder="Search by Name or Employee ID"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

