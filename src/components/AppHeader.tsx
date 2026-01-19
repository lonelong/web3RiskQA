import React from 'react';
import type { Mode } from '../types';
import { MODE_CONFIGS } from '../utils/constants';
import { History } from 'lucide-react';

interface AppHeaderProps {
  currentMode: Mode;
  onModeChange: (mode: Mode) => void;
  onOpenHistory: () => void;
  historyCount: number;
}

export function AppHeader({ currentMode, onModeChange, onOpenHistory, historyCount }: AppHeaderProps) {
  return (
    <header style={styles.header}>
      <div style={styles.headerContent}>
        <div style={styles.title}>
          <h1 style={styles.titleText}>🛡️ Web3 风险问答助手</h1>
          <p style={styles.subtitle}>本地 AI 驱动 · 结构化风险分析</p>
        </div>
        
        <div style={styles.controls}>
          <div style={styles.modeSelector}>
            {(Object.keys(MODE_CONFIGS) as Mode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => onModeChange(mode)}
                style={{
                  ...styles.modeButton,
                  ...(currentMode === mode ? styles.modeButtonActive : {})
                }}
              >
                <span style={styles.modeIcon}>{MODE_CONFIGS[mode].icon}</span>
                <span>{MODE_CONFIGS[mode].name}</span>
              </button>
            ))}
          </div>

          <button onClick={onOpenHistory} style={styles.historyButton}>
            <History size={20} />
            <span>历史记录</span>
            {historyCount > 0 && (
              <span style={styles.historyBadge}>{historyCount}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '1.5rem 2rem',
    borderBottom: '2px solid rgba(255,255,255,0.1)',
  },
  headerContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '2rem',
    flexWrap: 'wrap',
  },
  title: {
    flex: 1,
    minWidth: '250px',
  },
  titleText: {
    margin: 0,
    fontSize: '1.8rem',
    fontWeight: 700,
  },
  subtitle: {
    margin: '0.25rem 0 0 0',
    fontSize: '0.9rem',
    opacity: 0.9,
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  modeSelector: {
    display: 'flex',
    gap: '0.75rem',
  },
  modeButton: {
    padding: '0.6rem 1.2rem',
    border: '2px solid rgba(255,255,255,0.3)',
    background: 'rgba(255,255,255,0.1)',
    color: 'white',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.95rem',
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'all 0.2s',
  },
  modeButtonActive: {
    background: 'white',
    color: '#667eea',
    borderColor: 'white',
  },
  modeIcon: {
    fontSize: '1.2rem',
  },
  historyButton: {
    padding: '0.6rem 1.2rem',
    border: '2px solid rgba(255,255,255,0.3)',
    background: 'rgba(255,255,255,0.1)',
    color: 'white',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.95rem',
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'all 0.2s',
    position: 'relative',
  },
  historyBadge: {
    background: '#ef4444',
    color: 'white',
    padding: '0.15rem 0.5rem',
    borderRadius: '12px',
    fontSize: '0.75rem',
    fontWeight: 600,
    minWidth: '20px',
    textAlign: 'center',
  },
};
