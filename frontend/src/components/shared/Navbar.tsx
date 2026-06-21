"use client";

import Link from "next/link";

const links = [
  {
    href: "/",
    label: "Graph",
  },
  {
    href: "/services",
    label: "Services",
  },
  {
    href: "/dependencies",
    label: "Dependencies",
  },
  {
    href: "/simulations",
    label: "Simulations",
  },
  {
    href: "/dashboard",
    label: "Dashboard",
  },
  {
    href: "/history",
    label: "History",
  },
];

export default function Navbar() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <h1 className="font-bold text-xl">Dependency Blast Radius</h1>

        <nav className="flex gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
