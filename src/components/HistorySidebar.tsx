import React from 'react';
import type { ChatHistory, Mode } from '../types';
import { History, Trash2, X, Search } from 'lucide-react';
import { MODE_CONFIGS } from '../utils/constants';

interface HistorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  histories: ChatHistory[];
  onSelectHistory: (history: ChatHistory) => void;
  onDeleteHistory: (id: string) => void;
  onClearAll: () => void;
}

export function HistorySidebar({
  isOpen,
  onClose,
  histories,
  onSelectHistory,
  onDeleteHistory,
  onClearAll
}: HistorySidebarProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filterMode, setFilterMode] = React.useState<Mode | 'all'>('all');

  const filteredHistories = React.useMemo(() => {
    let result = histories;

    // 按模式筛选
    if (filterMode !== 'all') {
      result = result.filter(h => h.mode === filterMode);
    }

    // 按搜索关键词筛选
    if (searchQuery.trim()) {
      const keyword = searchQuery.toLowerCase();
      result = result.filter(h =>
        h.messages.some(msg => msg.content.toLowerCase().includes(keyword))
      );
    }

    return result;
  }, [histories, filterMode, searchQuery]);

  if (!isOpen) return null;

  return (
    <>
      {/* 遮罩层 */}
      <div style={styles.overlay} onClick={onClose} />

      {/* 侧边栏 */}
      <div style={styles.sidebar}>
        {/* 头部 */}
        <div style={styles.header}>
          <div style={styles.headerTitle}>
            <History size={24} />
            <h2 style={styles.title}>历史记录</h2>
          </div>
          <button onClick={onClose} style={styles.closeButton}>
            <X size={24} />
          </button>
        </div>

        {/* 搜索和筛选 */}
        <div style={styles.controls}>
          <div style={styles.searchBox}>
            <Search size={18} style={styles.searchIcon} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索对话..."
              style={styles.searchInput}
            />
          </div>

          <div style={styles.filterTabs}>
            <button
              onClick={() => setFilterMode('all')}
              style={{
                ...styles.filterTab,
                ...(filterMode === 'all' ? styles.filterTabActive : {})
              }}
            >
              全部 ({histories.length})
            </button>
            {(Object.keys(MODE_CONFIGS) as Mode[]).map(mode => (
              <button
                key={mode}
                onClick={() => setFilterMode(mode)}
                style={{
                  ...styles.filterTab,
                  ...(filterMode === mode ? styles.filterTabActive : {})
                }}
              >
                {MODE_CONFIGS[mode].icon} {MODE_CONFIGS[mode].name}
              </button>
            ))}
          </div>
        </div>

        {/* 历史记录列表 */}
        <div style={styles.listContainer}>
          {filteredHistories.length === 0 ? (
            <div style={styles.emptyState}>
              <History size={48} style={{ opacity: 0.3 }} />
              <p style={styles.emptyText}>
                {searchQuery ? '没有找到相关对话' : '暂无历史记录'}
              </p>
            </div>
          ) : (
            filteredHistories.map(history => (
              <HistoryItem
                key={history.id}
                history={history}
                onSelect={() => onSelectHistory(history)}
                onDelete={() => onDeleteHistory(history.id)}
              />
            ))
          )}
        </div>

        {/* 底部操作 */}
        {histories.length > 0 && (
          <div style={styles.footer}>
            <button
              onClick={() => {
                if (window.confirm('确定要清空所有历史记录吗？此操作不可恢复。')) {
                  onClearAll();
                }
              }}
              style={styles.clearButton}
            >
              <Trash2 size={18} />
              清空所有记录
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function HistoryItem({
  history,
  onSelect,
  onDelete
}: {
  history: ChatHistory;
  onSelect: () => void;
  onDelete: () => void;
}) {
  const firstUserMessage = history.messages.find(m => m.role === 'user');
  const preview = firstUserMessage?.content || '无内容';
  const mode = MODE_CONFIGS[history.mode];

  return (
    <div style={styles.historyItem} onClick={onSelect}>
      <div style={styles.itemHeader}>
        <span style={styles.modeIcon}>{mode.icon}</span>
        <span style={styles.modeName}>{mode.name}</span>
        <span style={styles.messageCount}>
          {history.messages.length} 条消息
        </span>
      </div>
      <p style={styles.itemPreview}>{preview}</p>
      <div style={styles.itemFooter}>
        <span style={styles.itemTime}>
          {new Date(history.createdAt).toLocaleString('zh-CN', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (window.confirm('确定要删除这条记录吗？')) {
              onDelete();
            }
          }}
          style={styles.deleteButton}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.5)',
    zIndex: 999,
  },
  sidebar: {
    position: 'fixed',
    top: 0,
    right: 0,
    bottom: 0,
    width: '400px',
    maxWidth: '90vw',
    background: 'white',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '-4px 0 12px rgba(0, 0, 0, 0.15)',
  },
  header: {
    padding: '1.5rem',
    borderBottom: '1px solid #e2e8f0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
  },
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  title: {
    margin: 0,
    fontSize: '1.3rem',
    fontWeight: 600,
  },
  closeButton: {
    background: 'rgba(255, 255, 255, 0.2)',
    border: 'none',
    color: 'white',
    padding: '0.5rem',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.2s',
  },
  controls: {
    padding: '1rem',
    borderBottom: '1px solid #e2e8f0',
    background: '#f8fafc',
  },
  searchBox: {
    position: 'relative',
    marginBottom: '0.75rem',
  },
  searchIcon: {
    position: 'absolute',
    left: '1rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#64748b',
  },
  searchInput: {
    width: '100%',
    padding: '0.75rem 1rem 0.75rem 2.75rem',
    border: '1px solid #cbd5e1',
    borderRadius: '8px',
    fontSize: '0.95rem',
    outline: 'none',
  },
  filterTabs: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
  },
  filterTab: {
    padding: '0.5rem 1rem',
    background: 'white',
    border: '1px solid #cbd5e1',
    borderRadius: '6px',
    fontSize: '0.85rem',
    cursor: 'pointer',
    transition: 'all 0.2s',
    color: '#334155',
  },
  filterTabActive: {
    background: '#667eea',
    color: 'white',
    borderColor: '#667eea',
  },
  listContainer: {
    flex: 1,
    overflowY: 'auto',
    padding: '0.5rem',
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3rem 1rem',
    color: '#64748b',
  },
  emptyText: {
    marginTop: '1rem',
    fontSize: '0.95rem',
  },
  historyItem: {
    padding: '1rem',
    margin: '0.5rem',
    background: 'white',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  itemHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '0.5rem',
    fontSize: '0.85rem',
    color: '#64748b',
  },
  modeIcon: {
    fontSize: '1rem',
  },
  modeName: {
    fontWeight: 600,
    color: '#334155',
  },
  messageCount: {
    marginLeft: 'auto',
    fontSize: '0.8rem',
  },
  itemPreview: {
    margin: '0.5rem 0',
    fontSize: '0.9rem',
    color: '#1e293b',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    lineHeight: 1.5,
  },
  itemFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '0.5rem',
  },
  itemTime: {
    fontSize: '0.75rem',
    color: '#94a3b8',
  },
  deleteButton: {
    background: 'transparent',
    border: 'none',
    color: '#ef4444',
    padding: '0.25rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    borderRadius: '4px',
    transition: 'background 0.2s',
  },
  footer: {
    padding: '1rem',
    borderTop: '1px solid #e2e8f0',
    background: '#f8fafc',
  },
  clearButton: {
    width: '100%',
    padding: '0.75rem',
    background: 'white',
    border: '1px solid #fca5a5',
    color: '#dc2626',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.95rem',
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    transition: 'all 0.2s',
  },
};
