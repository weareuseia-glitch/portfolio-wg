import React from "react";
import type { ProjectScreen } from "@/data/projects";
import styles from "./MobileAppRenderer.module.css";

interface MobileAppRendererProps {
  screens: ProjectScreen[];
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
}

export default function MobileAppRenderer({ screens, colors }: MobileAppRendererProps) {
  return (
    <div className={styles.container}>
      {screens.map((screen) => (
        <div key={screen.id} className={styles.screenSection}>
          <div className={styles.screenHeader}>
            <h3 className={styles.screenTitle}>{screen.title}</h3>
            <p className={styles.screenDescription}>{screen.description}</p>
          </div>

          <div className={styles.phoneContainer}>
            {/* iPhone Frame */}
            <div className={styles.phoneFrame}>
              {/* Notch */}
              <div className={styles.notch} />

              {/* Screen Content */}
              <div 
                className={styles.phoneScreen}
                style={{ 
                  backgroundColor: screen.content.mobileUI?.statusBar ? colors.background : "#ffffff"
                }}
              >
                {/* Status Bar */}
                {screen.content.mobileUI?.statusBar && (
                  <div className={styles.statusBar} style={{ color: colors.text }}>
                    <span>{screen.content.mobileUI.statusBar.time}</span>
                    <div className={styles.statusIcons}>
                      <span>{screen.content.mobileUI.statusBar.signal}</span>
                      <span>{screen.content.mobileUI.statusBar.battery}</span>
                    </div>
                  </div>
                )}

                {/* Header */}
                {screen.content.mobileUI?.header && (
                  <div 
                    className={styles.appHeader}
                    style={{ 
                      backgroundColor: colors.primary,
                      color: "#ffffff"
                    }}
                  >
                    {screen.content.mobileUI.header.leftIcon && (
                      <button className={styles.headerIcon}>
                        {screen.content.mobileUI.header.leftIcon}
                      </button>
                    )}
                    <h2 className={styles.headerTitle}>
                      {screen.content.mobileUI.header.title}
                    </h2>
                    {screen.content.mobileUI.header.rightIcon && (
                      <button className={styles.headerIcon}>
                        {screen.content.mobileUI.header.rightIcon}
                      </button>
                    )}
                  </div>
                )}

                {/* Body Content */}
                <div className={styles.appBody} style={{ color: colors.text }}>
                  {screen.content.mobileUI?.body.map((element, idx) => (
                    <div key={idx} className={styles[`element-${element.type}`]}>
                      {element.type === "text" && (
                        <p className={styles.text}>{element.content}</p>
                      )}
                      {element.type === "button" && (
                        <button 
                          className={styles.button}
                          style={{ 
                            backgroundColor: colors.primary,
                            color: "#ffffff"
                          }}
                        >
                          {element.icon && <span className={styles.buttonIcon}>{element.icon}</span>}
                          {element.content}
                        </button>
                      )}
                      {element.type === "input" && (
                        <input 
                          className={styles.input}
                          placeholder={element.content}
                          style={{ borderColor: colors.primary }}
                        />
                      )}
                      {element.type === "card" && (
                        <div 
                          className={styles.card}
                          style={{ borderLeftColor: colors.accent }}
                        >
                          {element.icon && <span className={styles.cardIcon}>{element.icon}</span>}
                          <span>{element.content}</span>
                        </div>
                      )}
                      {element.type === "list" && (
                        <div className={styles.listItem}>
                          {element.icon && <span className={styles.listIcon}>{element.icon}</span>}
                          <span>{element.content}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Navigation */}
                {screen.content.mobileUI?.navigation && (
                  <div className={styles.navigation}>
                    {screen.content.mobileUI.navigation.items.map((item, idx) => (
                      <button
                        key={idx}
                        className={`${styles.navItem} ${item.active ? styles.navItemActive : ""}`}
                        style={item.active ? { color: colors.primary } : {}}
                      >
                        <span className={styles.navIcon}>{item.icon}</span>
                        <span className={styles.navLabel}>{item.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Home Indicator */}
              <div className={styles.homeIndicator} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
