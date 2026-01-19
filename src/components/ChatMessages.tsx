import React from 'react';
import type { Message } from '../types';

interface ChatMessagesProps {
  messages: Message[];
}

export function ChatMessages({ messages }: ChatMessagesProps) {
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div style={styles.emptyState}>
        <div style={styles.emptyIcon}>💬</div>
        <h3 style={styles.emptyTitle}>开始对话</h3>
        <p style={styles.emptyText}>选择一个示例问题，或输入你的问题</p>
      </div>
    );
  }

  return (
    <div style={styles.messagesContainer}>
      {messages.map((message) => (
        <div
          key={message.id}
          style={{
            ...styles.messageWrapper,
            ...(message.role === 'user' ? styles.userMessageWrapper : styles.assistantMessageWrapper)
          }}
        >
          <div
            style={{
              ...styles.message,
              ...(message.role === 'user' ? styles.userMessage : styles.assistantMessage)
            }}
          >
            <div style={styles.messageHeader}>
              <span style={styles.messageRole}>
                {message.role === 'user' ? '👤 你' : '🤖 助手'}
              </span>
              <span style={styles.messageTime}>
                {new Date(message.timestamp).toLocaleTimeString('zh-CN', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>
            <div style={styles.messageContent}>
              {message.content}
            </div>
          </div>
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  messagesContainer: {
    flex: 1,
    overflowY: 'auto',
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  emptyState: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3rem',
    color: '#64748b',
  },
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: '1rem',
  },
  emptyTitle: {
    fontSize: '1.5rem',
    fontWeight: 600,
    margin: '0 0 0.5rem 0',
    color: '#334155',
  },
  emptyText: {
    fontSize: '1rem',
    margin: 0,
    color: '#64748b',
  },
  messageWrapper: {
    display: 'flex',
    width: '100%',
  },
  userMessageWrapper: {
    justifyContent: 'flex-end',
  },
  assistantMessageWrapper: {
    justifyContent: 'flex-start',
  },
  message: {
    maxWidth: '70%',
    padding: '1rem 1.25rem',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  userMessage: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
  },
  assistantMessage: {
    background: 'white',
    border: '1px solid #e2e8f0',
    color: '#1e293b',
  },
  messageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.5rem',
    fontSize: '0.85rem',
    opacity: 0.9,
  },
  messageRole: {
    fontWeight: 600,
  },
  messageTime: {
    fontSize: '0.75rem',
  },
  messageContent: {
    lineHeight: 1.6,
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
  },
};
