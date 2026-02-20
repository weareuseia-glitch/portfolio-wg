"use client";

import { motion } from "framer-motion";
import styles from "./ChatbotRenderer.module.css";
import type { ChatMessage } from "@/data/projects";

interface ChatbotRendererProps {
  messages: ChatMessage[];
  inputPlaceholder: string;
  suggestions?: string[];
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
  };
}

export default function ChatbotRenderer({ messages, inputPlaceholder, suggestions, colors }: ChatbotRendererProps) {
  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header} style={{ background: colors.primary }}>
        <div className={styles.headerLeft}>
          <div className={styles.avatar}>🤖</div>
          <div className={styles.headerInfo}>
            <div className={styles.botName}>Assistant IA</div>
            <div className={styles.status}>
              <span className={styles.statusDot}></span>
              En ligne
            </div>
          </div>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.iconBtn}>⋯</button>
        </div>
      </div>

      {/* Messages */}
      <div className={styles.messages} style={{ background: colors.background }}>
        {messages.map((message, index) => (
          <motion.div
            key={index}
            className={`${styles.messageWrapper} ${message.role === "user" ? styles.userMessage : styles.botMessage}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.2 }}
          >
            {message.role === "bot" && (
              <div className={styles.messageAvatar}>🤖</div>
            )}
            <div className={styles.messageContent}>
              <div
                className={styles.messageBubble}
                style={{
                  background: message.role === "user" ? colors.primary : "#f3f4f6",
                  color: message.role === "user" ? "#ffffff" : colors.text,
                }}
              >
                <div className={styles.messageText}>{message.content}</div>
                <div className={styles.messageTime}>{message.timestamp}</div>
              </div>
              {message.actions && message.actions.length > 0 && (
                <div className={styles.messageActions}>
                  {message.actions.map((action, i) => (
                    <button
                      key={i}
                      className={styles.actionBtn}
                      style={{ borderColor: colors.primary, color: colors.primary }}
                    >
                      {action}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {message.role === "user" && (
              <div className={styles.messageAvatar} style={{ background: colors.secondary }}>
                👤
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Suggestions */}
      {suggestions && suggestions.length > 0 && (
        <div className={styles.suggestions}>
          {suggestions.map((suggestion, index) => (
            <motion.button
              key={index}
              className={styles.suggestionBtn}
              style={{ borderColor: colors.primary, color: colors.primary }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: messages.length * 0.2 + index * 0.1 }}
            >
              {suggestion}
            </motion.button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className={styles.inputArea}>
        <button className={styles.attachBtn}>📎</button>
        <input
          type="text"
          className={styles.input}
          placeholder={inputPlaceholder}
          style={{ color: colors.text }}
        />
        <button className={styles.sendBtn} style={{ background: colors.primary }}>
          ➤
        </button>
      </div>
    </div>
  );
}
