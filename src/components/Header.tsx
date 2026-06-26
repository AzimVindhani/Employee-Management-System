import React from "react";

export default function Header({ title }: { title: string }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <h1 className="header-title">{title}</h1>
      </div>
    </header>
  )
}

