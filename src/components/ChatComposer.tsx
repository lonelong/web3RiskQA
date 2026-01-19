import React from 'react';
import type { Mode } from '../types';
import { MODE_CONFIGS } from '../utils/constants';
import { Send } from 'lucide-react';

interface ChatComposerProps {
  currentMode: Mode;
  onSendMessage: (message: string) => void;
  disabled: boolean;
}

export function ChatComposer({ currentMode, onSendMessage, disabled }: ChatComposerProps) {
  const [input, setInput] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleExampleClick = (example: string) => {
    if (!disabled) {
      onSendMessage(example);
    }
  };

  const examples = MODE_CONFIGS[currentMode].examples;

  return (
    <div style={styles.container}>
      <div style={styles.examplesSection}>
        <p style={styles.examplesLabel}>💡 试试这些问题：</p>
        <div style={styles.examplesGrid}>
          {examples.map((example, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(example)}
              disabled={disabled}
              style={{
                ...styles.exampleChip,
                ...(disabled ? styles.exampleChipDisabled : {})
              }}
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`问我关于 ${MODE_CONFIGS[currentMode].name} 的问题...`}
          disabled={disabled}
          style={{
            ...styles.input,
            ...(disabled ? styles.inputDisabled : {})
          }}
        />
        <button
          type="submit"
          disabled={disabled || !input.trim()}
          style={{
            ...styles.sendButton,
            ...(disabled || !input.trim() ? styles.sendButtonDisabled : {})
          }}
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '1.5rem',
    borderTop: '1px solid #e2e8f0',
    background: '#f8fafc',
  },
  examplesSection: {
    marginBottom: '1rem',
  },
  examplesLabel: {
    margin: '0 0 0.75rem 0',
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#64748b',
  },
  examplesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '0.5rem',
  },
  exampleChip: {
    padding: '0.6rem 1rem',
    background: 'white',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    textAlign: 'left',
    transition: 'all 0.2s',
    color: '#334155',
  },
  exampleChipDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
  form: {
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    padding: '0.875rem 1.25rem',
    fontSize: '1rem',
    border: '2px solid #cbd5e1',
    borderRadius: '12px',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  inputDisabled: {
    background: '#f1f5f9',
    cursor: 'not-allowed',
  },
  sendButton: {
    padding: '0.875rem 1.5rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 0.2s',
  },
  sendButtonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
};
