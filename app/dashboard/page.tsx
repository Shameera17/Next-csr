"use client";

import { useState } from "react";

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen flex bg-background text-on-background">
      {/* Side Navigation - Desktop */}
      <aside
        className="hidden md:flex flex-col fixed left-0 top-0 h-full w-[280px] bg-surface-container-low z-40"
        style={{ padding: "24px 16px", gap: "8px" }}
      >
        <div style={{ marginBottom: "40px", padding: "0 16px" }}>
          <h1 className="headline-md text-primary font-bold">FinClarity</h1>
          <p className="label-md text-on-surface-variant opacity-70">
            Financial Clarity
          </p>
        </div>

        <nav className="flex-1 flex flex-col" style={{ gap: "8px" }}>
          <a
            href="/dashboard"
            className="flex items-center font-bold bg-secondary-container text-on-secondary-container rounded-lg transition-all duration-200"
            style={{ gap: "12px", padding: "12px 16px" }}
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
            </svg>
            <span className="label-md">Overview</span>
          </a>

          <a
            href="/transactions"
            className="flex items-center text-on-surface-variant hover:bg-surface-variant rounded-lg transition-all duration-200"
            style={{ gap: "12px", padding: "12px 16px" }}
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M19 5v14H5V5h14m2-2H3v18h18V3zm-4 14H7v-1h10v1zm0-2H7v-1h10v1zm0-3H7V7h10v5z" />
            </svg>
            <span className="label-md">Transactions</span>
          </a>

          <a
            href="/goals"
            className="flex items-center text-on-surface-variant hover:bg-surface-variant rounded-lg transition-all duration-200"
            style={{ gap: "12px", padding: "12px 16px" }}
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm1-13h-2v6l5.25 3.15.75-1.23-4-2.42z" />
            </svg>
            <span className="label-md">Goals</span>
          </a>

          <a
            href="/settings"
            className="flex items-center text-on-surface-variant hover:bg-surface-variant rounded-lg transition-all duration-200"
            style={{ gap: "12px", padding: "12px 16px" }}
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94L14.4 2.81c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
            </svg>
            <span className="label-md">Settings</span>
          </a>
        </nav>

        <div
          className="mt-auto flex flex-col border-t border-outline-variant"
          style={{ gap: "8px", paddingTop: "24px" }}
        >
          <button
            className="w-full bg-primary text-on-primary rounded-xl label-md hover:opacity-90 transition-all flex items-center justify-center"
            style={{ padding: "12px 16px", gap: "8px", marginBottom: "16px" }}
          >
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
            </svg>
            Add Transaction
          </button>

          <a
            href="/help"
            className="flex items-center text-on-surface-variant hover:bg-surface-variant rounded-lg transition-all"
            style={{ gap: "12px", padding: "8px 16px" }}
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" />
            </svg>
            <span className="label-md">Help Center</span>
          </a>

          <a
            href="/logout"
            className="flex items-center text-on-surface-variant hover:bg-surface-variant rounded-lg transition-all"
            style={{ gap: "12px", padding: "8px 16px" }}
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
            </svg>
            <span className="label-md">Logout</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-[280px] min-h-screen">
        {/* Top Header */}
        <header
          className="flex justify-between items-center h-16 w-full sticky top-0 z-30 bg-surface shadow-sm md:static md:bg-transparent md:shadow-none"
          style={{ padding: "0 24px" }}
        >
          <div className="md:hidden">
            <h1 className="headline-md font-bold text-primary">FinClarity</h1>
          </div>

          <div className="hidden md:flex flex-1 items-center">
            <div className="relative w-full max-w-md">
              <svg
                className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
              <input
                className="w-full bg-surface-container rounded-full border-none focus:ring-2 focus:ring-secondary transition-all body-lg"
                placeholder="Search transactions..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  paddingLeft: "40px",
                  paddingRight: "16px",
                  paddingTop: "8px",
                  paddingBottom: "8px",
                }}
              />
            </div>
          </div>

          <div className="flex items-center" style={{ gap: "16px" }}>
            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
              </svg>
            </button>

            <div
              className="flex items-center cursor-pointer"
              style={{ gap: "12px" }}
            >
              <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-variant border border-outline-variant">
                <div className="w-full h-full flex items-center justify-center text-on-surface-variant headline-md">
                  A
                </div>
              </div>
              <div className="hidden sm:block">
                <p className="label-md text-primary">Alex Mercer</p>
                <p
                  className="text-on-surface-variant uppercase tracking-wider"
                  style={{ fontSize: "10px" }}
                >
                  Premium Member
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto" style={{ padding: "24px" }}>
          {/* Welcome Header */}
          <section style={{ marginBottom: "40px" }}>
            <h2
              className="headline-lg text-on-background"
              style={{ marginBottom: "4px" }}
            >
              Good morning, Alex
            </h2>
            <p className="body-lg text-on-surface-variant">
              Here&apos;s what&apos;s happening with your finances today.
            </p>
          </section>

          {/* Summary Cards */}
          <section
            className="grid grid-cols-1 md:grid-cols-3"
            style={{ gap: "16px", marginBottom: "24px" }}
          >
            {/* Current Balance */}
            <div
              className="bg-surface-container-lowest rounded-xl card-elevated flex flex-col justify-between"
              style={{ padding: "24px", minHeight: "160px" }}
            >
              <div>
                <div
                  className="flex justify-between items-start"
                  style={{ marginBottom: "8px" }}
                >
                  <h3 className="label-md text-on-surface-variant uppercase tracking-widest">
                    Current Balance
                  </h3>
                  <svg
                    className="w-6 h-6 text-on-surface-variant opacity-50"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                  </svg>
                </div>
                <p className="headline-lg text-primary">$24,560.00</p>
              </div>
              <div
                className="flex items-center"
                style={{ gap: "8px", marginTop: "16px" }}
              >
                <div className="flex items-end h-8" style={{ gap: "4px" }}>
                  <div
                    className="w-1.5 bg-secondary opacity-30 rounded-full"
                    style={{ height: "50%" }}
                  ></div>
                  <div
                    className="w-1.5 bg-secondary opacity-50 rounded-full"
                    style={{ height: "67%" }}
                  ></div>
                  <div
                    className="w-1.5 bg-secondary opacity-40 rounded-full"
                    style={{ height: "33%" }}
                  ></div>
                  <div
                    className="w-1.5 bg-secondary opacity-70 rounded-full"
                    style={{ height: "75%" }}
                  ></div>
                  <div
                    className="w-1.5 bg-secondary rounded-full"
                    style={{ height: "100%" }}
                  ></div>
                </div>
                <span
                  className="text-secondary font-semibold"
                  style={{ fontSize: "12px" }}
                >
                  +2.4% this week
                </span>
              </div>
            </div>

            {/* Monthly Spending */}
            <div
              className="bg-surface-container-lowest rounded-xl card-elevated flex flex-col justify-between"
              style={{ padding: "24px", minHeight: "160px" }}
            >
              <div>
                <div
                  className="flex justify-between items-start"
                  style={{ marginBottom: "8px" }}
                >
                  <h3 className="label-md text-on-surface-variant uppercase tracking-widest">
                    Monthly Spending
                  </h3>
                  <svg
                    className="w-6 h-6 text-on-surface-variant opacity-50"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
                  </svg>
                </div>
                <p className="headline-lg text-primary">$3,240.50</p>
              </div>
              <div
                className="flex items-center"
                style={{ gap: "8px", marginTop: "16px" }}
              >
                <svg
                  className="w-4 h-4 text-error"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M16 18l2.29-2.29-4.88-4.88-4 4L2 7.41 3.41 6l6 6 4-4 6.3 6.29L22 12v6z" />
                </svg>
                <span
                  className="text-error font-semibold"
                  style={{ fontSize: "12px" }}
                >
                  12% more than last month
                </span>
              </div>
            </div>

            {/* Savings Goal */}
            <div
              className="bg-surface-container-lowest rounded-xl card-elevated flex items-center justify-between"
              style={{ padding: "24px", minHeight: "160px" }}
            >
              <div className="flex-1">
                <h3
                  className="label-md text-on-surface-variant uppercase tracking-widest"
                  style={{ marginBottom: "4px" }}
                >
                  Savings Goal
                </h3>
                <p
                  className="headline-md text-primary"
                  style={{ marginBottom: "4px" }}
                >
                  New Car
                </p>
                <p className="body-sm text-on-surface-variant">
                  82% of $10,000
                </p>
              </div>
              <div className="relative w-20 h-20">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#e0e3e5"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#006c49"
                    strokeWidth="8"
                    strokeDasharray="251.2"
                    strokeDashoffset="45"
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                  />
                  <text
                    x="50"
                    y="50"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="label-md text-primary"
                    fontSize="14"
                    fontWeight="600"
                  >
                    82%
                  </text>
                </svg>
              </div>
            </div>
          </section>

          {/* Monthly Spending Chart */}
          <section
            className="bg-surface-container-lowest rounded-xl card-elevated"
            style={{ padding: "24px", marginBottom: "24px" }}
          >
            <div
              className="flex justify-between items-center"
              style={{ marginBottom: "32px" }}
            >
              <h3 className="headline-md text-primary">Monthly Spending</h3>
              <div className="flex" style={{ gap: "8px" }}>
                <button
                  className="rounded-full font-medium bg-surface-container-high text-primary"
                  style={{ padding: "4px 12px", fontSize: "12px" }}
                >
                  Last 6 Months
                </button>
                <button
                  className="rounded-full font-medium text-on-surface-variant hover:bg-surface-container-high"
                  style={{ padding: "4px 12px", fontSize: "12px" }}
                >
                  Year View
                </button>
              </div>
            </div>

            <div
              className="h-64 flex items-end justify-between"
              style={{ gap: "16px", padding: "0 16px" }}
            >
              {[
                { month: "Jan", height: "45%" },
                { month: "Feb", height: "65%" },
                { month: "Mar", height: "55%" },
                { month: "Apr", height: "85%", active: true, value: "$4,200" },
                { month: "May", height: "70%" },
                { month: "Jun", height: "60%" },
              ].map((bar, index) => (
                <div
                  key={index}
                  className="flex-1 flex flex-col items-center group"
                  style={{ gap: "12px" }}
                >
                  <div
                    className={`w-full rounded-t-lg relative transition-all ${
                      bar.active
                        ? "bg-secondary"
                        : "bg-primary-container opacity-30 group-hover:opacity-50"
                    }`}
                    style={{ height: bar.height }}
                  >
                    {bar.active && (
                      <div
                        className="absolute left-1/2 -translate-x-1/2 bg-primary text-on-primary rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{
                          top: "-32px",
                          fontSize: "10px",
                          padding: "4px 8px",
                        }}
                      >
                        {bar.value}
                      </div>
                    )}
                  </div>
                  <span
                    className={`font-medium ${
                      bar.active
                        ? "text-primary font-bold"
                        : "text-on-surface-variant"
                    }`}
                    style={{ fontSize: "12px" }}
                  >
                    {bar.month}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Transactions */}
          <section
            className="bg-surface-container-lowest rounded-xl card-elevated"
            style={{ padding: "24px" }}
          >
            <div
              className="flex justify-between items-center"
              style={{ marginBottom: "24px" }}
            >
              <h3 className="headline-md text-primary">Recent Transactions</h3>
              <a
                href="/transactions"
                className="text-secondary label-md hover:underline"
              >
                View All History
              </a>
            </div>

            <div className="flex flex-col" style={{ gap: "4px" }}>
              {/* Transaction 1 */}
              <div
                className="flex items-center justify-between hover:bg-surface-container-low rounded-xl transition-colors cursor-pointer border-b border-outline-variant last:border-0"
                style={{ padding: "12px" }}
              >
                <div className="flex items-center" style={{ gap: "16px" }}>
                  <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.11 0 2-.9 2-2V5c0-1.11-.89-2-2-2zm0 5h-2V5h2v3zM4 19h16v2H4z" />
                    </svg>
                  </div>
                  <div>
                    <p className="body-lg font-bold text-primary">Starbucks</p>
                    <p
                      className="text-on-surface-variant"
                      style={{ fontSize: "12px" }}
                    >
                      Coffee • Today
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="body-lg font-bold text-primary">-$5.40</p>
                  <p
                    className="text-on-surface-variant font-bold uppercase tracking-tighter"
                    style={{ fontSize: "10px" }}
                  >
                    Pending
                  </p>
                </div>
              </div>

              {/* Transaction 2 */}
              <div
                className="flex items-center justify-between hover:bg-surface-container-low rounded-xl transition-colors cursor-pointer border-b border-outline-variant last:border-0"
                style={{ padding: "12px" }}
              >
                <div className="flex items-center" style={{ gap: "16px" }}>
                  <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="body-lg font-bold text-primary">
                      Apple Store
                    </p>
                    <p
                      className="text-on-surface-variant"
                      style={{ fontSize: "12px" }}
                    >
                      Electronics • Yesterday
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="body-lg font-bold text-primary">-$1,299.00</p>
                  <p
                    className="text-on-surface-variant font-bold uppercase tracking-tighter"
                    style={{ fontSize: "10px" }}
                  >
                    Cleared
                  </p>
                </div>
              </div>

              {/* Transaction 3 - Income */}
              <div
                className="flex items-center justify-between hover:bg-surface-container-low rounded-xl transition-colors cursor-pointer border-b border-outline-variant last:border-0"
                style={{ padding: "12px" }}
              >
                <div className="flex items-center" style={{ gap: "16px" }}>
                  <div className="w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="body-lg font-bold text-primary">
                      Monthly Salary
                    </p>
                    <p
                      className="text-on-surface-variant"
                      style={{ fontSize: "12px" }}
                    >
                      Income • 2 days ago
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="body-lg font-bold text-secondary">+$4,500.00</p>
                  <p
                    className="text-secondary font-bold uppercase tracking-tighter"
                    style={{ fontSize: "10px" }}
                  >
                    Deposited
                  </p>
                </div>
              </div>

              {/* Transaction 4 */}
              <div
                className="flex items-center justify-between hover:bg-surface-container-low rounded-xl transition-colors cursor-pointer border-b border-outline-variant last:border-0"
                style={{ padding: "12px" }}
              >
                <div className="flex items-center" style={{ gap: "16px" }}>
                  <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="body-lg font-bold text-primary">
                      Whole Foods
                    </p>
                    <p
                      className="text-on-surface-variant"
                      style={{ fontSize: "12px" }}
                    >
                      Groceries • 3 days ago
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="body-lg font-bold text-primary">-$124.30</p>
                  <p
                    className="text-on-surface-variant font-bold uppercase tracking-tighter"
                    style={{ fontSize: "10px" }}
                  >
                    Cleared
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Navigation */}
      <nav
        className="md:hidden fixed bottom-0 left-0 w-full h-16 bg-surface flex items-center justify-around z-50 border-t border-outline-variant"
        style={{ padding: "0 16px" }}
      >
        <a
          href="/dashboard"
          className="flex flex-col items-center text-primary"
        >
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
          </svg>
          <span className="font-bold" style={{ fontSize: "10px" }}>
            Overview
          </span>
        </a>

        <a
          href="/transactions"
          className="flex flex-col items-center text-on-surface-variant"
        >
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M19 5v14H5V5h14m2-2H3v18h18V3zm-4 14H7v-1h10v1zm0-2H7v-1h10v1zm0-3H7V7h10v5z" />
          </svg>
          <span style={{ fontSize: "10px" }}>History</span>
        </a>

        <button className="bg-primary text-on-primary w-12 h-12 rounded-full -translate-y-6 shadow-lg flex items-center justify-center">
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
          </svg>
        </button>

        <a
          href="/goals"
          className="flex flex-col items-center text-on-surface-variant"
        >
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm1-13h-2v6l5.25 3.15.75-1.23-4-2.42z" />
          </svg>
          <span style={{ fontSize: "10px" }}>Goals</span>
        </a>

        <a
          href="/settings"
          className="flex flex-col items-center text-on-surface-variant"
        >
          <svg
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94L14.4 2.81c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
          </svg>
          <span style={{ fontSize: "10px" }}>Settings</span>
        </a>
      </nav>
    </div>
  );
}
