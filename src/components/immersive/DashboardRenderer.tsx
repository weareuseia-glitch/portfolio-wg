"use client";

import { motion } from "framer-motion";
import styles from "./DashboardRenderer.module.css";
import type { DashboardWidget, SidebarItem } from "@/data/projects";

interface DashboardRendererProps {
  widgets: DashboardWidget[];
  sidebar?: { items: SidebarItem[] };
  header?: { title: string; actions: string[] };
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
  };
}

export default function DashboardRenderer({ widgets, sidebar, header, colors }: DashboardRendererProps) {
  return (
    <div className={styles.container} style={{ background: colors.background }}>
      {/* Sidebar */}
      {sidebar && (
        <div className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <div className={styles.logo} style={{ color: colors.primary }}>
              Dashboard
            </div>
          </div>
          <nav className={styles.sidebarNav}>
            {sidebar.items.map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className={`${styles.navItem} ${item.active ? styles.navItemActive : ""}`}
                style={{
                  background: item.active ? `${colors.primary}15` : "transparent",
                  color: item.active ? colors.primary : colors.text
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span className={styles.navLabel}>{item.label}</span>
                {item.badge && (
                  <span className={styles.navBadge} style={{ background: colors.primary }}>
                    {item.badge}
                  </span>
                )}
              </motion.a>
            ))}
          </nav>
        </div>
      )}

      {/* Main Content */}
      <div className={styles.main}>
        {/* Header */}
        {header && (
          <div className={styles.header}>
            <h1 className={styles.headerTitle} style={{ color: colors.text }}>
              {header.title}
            </h1>
            <div className={styles.headerActions}>
              {header.actions.map((action, index) => (
                <button
                  key={index}
                  className={styles.actionBtn}
                  style={{
                    background: index === 0 ? colors.primary : "transparent",
                    color: index === 0 ? "#ffffff" : colors.text,
                    borderColor: colors.primary
                  }}
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Widgets Grid */}
        <div className={styles.widgets}>
          {widgets.map((widget, index) => (
            <motion.div
              key={widget.id}
              className={`${styles.widget} ${styles[`widget${widget.size.charAt(0).toUpperCase() + widget.size.slice(1)}`]}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className={styles.widgetHeader}>
                <h3 className={styles.widgetTitle} style={{ color: colors.text }}>
                  {widget.title}
                </h3>
              </div>
              <div className={styles.widgetContent}>
                {widget.type === "metric" && widget.value && (
                  <div className={styles.metricValue} style={{ color: colors.primary }}>
                    {widget.value}
                  </div>
                )}
                {widget.type === "chart" && (
                  <div className={styles.chartPlaceholder}>
                    <div className={styles.chartBars}>
                      {[60, 80, 45, 90, 70, 85, 65].map((height, i) => (
                        <motion.div
                          key={i}
                          className={styles.chartBar}
                          style={{
                            height: `${height}%`,
                            background: colors.primary
                          }}
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
