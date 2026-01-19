import React from 'react';
import type { StructuredAnswer } from '../types';
import { AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface AnswerPanelProps {
  answer: StructuredAnswer | null;
  isLoading: boolean;
}

export function AnswerPanel({ answer, isLoading }: AnswerPanelProps) {
  if (isLoading) {
    return (
      <div style={styles.container}>
        <div style={styles.loadingState}>
          <div className="spinner" style={styles.spinner} />
          <p style={styles.loadingText}>AI 正在分析...</p>
        </div>
      </div>
    );
  }

  if (!answer) {
    return (
      <div style={styles.container}>
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>📊</div>
          <h3 style={styles.emptyTitle}>风险分析面板</h3>
          <p style={styles.emptyText}>发送问题后，这里会显示结构化的风险分析结果</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.scrollContent}>
        {/* 风险等级卡片 */}
        <RiskBadge risk={answer.risk} />

        {/* 主要回答 - 使用 Markdown 渲染 */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>📝 详细解答</h3>
          <div style={styles.markdownContent}>
            <ReactMarkdown
              components={{
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={vscDarkPlus}
                      language={match[1]}
                      PreTag="div"
                      {...props}
                    >
                      {String(children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  ) : (
                    <code className={className} {...props} style={styles.inlineCode}>
                      {children}
                    </code>
                  );
                },
                h1: ({ children }) => <h1 style={styles.markdownH1}>{children}</h1>,
                h2: ({ children }) => <h2 style={styles.markdownH2}>{children}</h2>,
                h3: ({ children }) => <h3 style={styles.markdownH3}>{children}</h3>,
                p: ({ children }) => <p style={styles.markdownP}>{children}</p>,
                ul: ({ children }) => <ul style={styles.markdownUl}>{children}</ul>,
                ol: ({ children }) => <ol style={styles.markdownOl}>{children}</ol>,
                li: ({ children }) => <li style={styles.markdownLi}>{children}</li>,
                blockquote: ({ children }) => (
                  <blockquote style={styles.markdownBlockquote}>{children}</blockquote>
                ),
              }}
            >
              {answer.answer_markdown}
            </ReactMarkdown>
          </div>
        </div>

        {/* 关键要点 */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🎯 关键要点</h3>
          <ul style={styles.list}>
            {answer.key_points.map((point, idx) => (
              <li key={idx} style={styles.listItem}>{point}</li>
            ))}
          </ul>
        </div>

        {/* 检查清单 */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>✅ 行动清单</h3>
          <div style={styles.checklistContainer}>
            {answer.checklist.map((item, idx) => (
              <ChecklistItem key={idx} text={item} />
            ))}
          </div>
        </div>

        {/* 代码示例 - 使用语法高亮 */}
        {answer.snippets.length > 0 && (
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>💻 代码示例</h3>
            {answer.snippets.map((snippet, idx) => (
              <div key={idx} style={styles.snippet}>
                <div style={styles.snippetHeader}>
                  <span style={styles.snippetLanguage}>{snippet.language}</span>
                  <span style={styles.snippetDescription}>{snippet.description}</span>
                </div>
                <SyntaxHighlighter
                  language={snippet.language}
                  style={vscDarkPlus}
                  customStyle={{
                    margin: 0,
                    borderRadius: '0 0 8px 8px',
                  }}
                >
                  {snippet.code}
                </SyntaxHighlighter>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// 可勾选的检查清单项
function ChecklistItem({ text }: { text: string }) {
  const [checked, setChecked] = React.useState(false);

  return (
    <label
      style={{
        ...styles.checklistItem,
        ...(checked ? styles.checklistItemChecked : {})
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        style={styles.checkbox}
      />
      <span style={checked ? styles.checkedText : {}}>{text}</span>
    </label>
  );
}

function RiskBadge({ risk }: { risk: StructuredAnswer['risk'] }) {
  const getRiskColor = () => {
    switch (risk.level) {
      case 'LOW': return { bg: '#dcfce7', border: '#22c55e', text: '#166534' };
      case 'MEDIUM': return { bg: '#fef3c7', border: '#f59e0b', text: '#92400e' };
      case 'HIGH': return { bg: '#fee2e2', border: '#ef4444', text: '#991b1b' };
    }
  };

  const getRiskIcon = () => {
    switch (risk.level) {
      case 'LOW': return <CheckCircle size={24} />;
      case 'MEDIUM': return <AlertCircle size={24} />;
      case 'HIGH': return <AlertTriangle size={24} />;
    }
  };

  const colors = getRiskColor();

  return (
    <div style={{
      ...styles.riskCard,
      background: colors.bg,
      borderColor: colors.border,
      color: colors.text
    }}>
      <div style={styles.riskHeader}>
        {getRiskIcon()}
        <div>
          <div style={styles.riskLevel}>风险等级: {risk.level}</div>
          <div style={styles.riskScore}>风险评分: {risk.score}/10</div>
        </div>
      </div>
      <div style={styles.riskReasons}>
        {risk.reasons.map((reason, idx) => (
          <div key={idx} style={styles.reasonItem}>• {reason}</div>
        ))}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: '#f8fafc',
  },
  scrollContent: {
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
    padding: '3rem 1.5rem',
    color: '#64748b',
    textAlign: 'center',
  },
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: '1rem',
  },
  emptyTitle: {
    fontSize: '1.3rem',
    fontWeight: 600,
    margin: '0 0 0.5rem 0',
    color: '#334155',
  },
  emptyText: {
    fontSize: '0.95rem',
    margin: 0,
    lineHeight: 1.6,
  },
  loadingState: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
  },
  spinner: {
    width: '48px',
    height: '48px',
    border: '4px solid #e2e8f0',
    borderTop: '4px solid #667eea',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    fontSize: '1rem',
    color: '#64748b',
    margin: 0,
  },
  card: {
    background: 'white',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  cardTitle: {
    margin: '0 0 1rem 0',
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#1e293b',
  },
  riskCard: {
    padding: '1.5rem',
    borderRadius: '12px',
    border: '2px solid',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  riskHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '1rem',
  },
  riskLevel: {
    fontSize: '1.2rem',
    fontWeight: 700,
  },
  riskScore: {
    fontSize: '0.95rem',
    fontWeight: 600,
    marginTop: '0.25rem',
  },
  riskReasons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  reasonItem: {
    fontSize: '0.95rem',
    lineHeight: 1.5,
  },
  markdownContent: {
    lineHeight: 1.7,
    color: '#334155',
  },
  markdownH1: {
    fontSize: '1.8rem',
    fontWeight: 700,
    margin: '1.5rem 0 1rem 0',
    color: '#1e293b',
    borderBottom: '2px solid #e2e8f0',
    paddingBottom: '0.5rem',
  },
  markdownH2: {
    fontSize: '1.5rem',
    fontWeight: 600,
    margin: '1.25rem 0 0.75rem 0',
    color: '#1e293b',
  },
  markdownH3: {
    fontSize: '1.25rem',
    fontWeight: 600,
    margin: '1rem 0 0.5rem 0',
    color: '#334155',
  },
  markdownP: {
    margin: '0.75rem 0',
    lineHeight: 1.7,
  },
  markdownUl: {
    margin: '0.75rem 0',
    paddingLeft: '1.5rem',
  },
  markdownOl: {
    margin: '0.75rem 0',
    paddingLeft: '1.5rem',
  },
  markdownLi: {
    margin: '0.5rem 0',
    lineHeight: 1.6,
  },
  markdownBlockquote: {
    margin: '1rem 0',
    padding: '1rem',
    borderLeft: '4px solid #667eea',
    background: '#f8fafc',
    borderRadius: '0 8px 8px 0',
    color: '#475569',
  },
  inlineCode: {
    background: '#f1f5f9',
    padding: '0.2rem 0.4rem',
    borderRadius: '4px',
    fontSize: '0.9em',
    color: '#dc2626',
    fontFamily: 'monospace',
  },
  list: {
    margin: 0,
    paddingLeft: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  listItem: {
    lineHeight: 1.6,
    color: '#334155',
  },
  checklistContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  checklistItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
    cursor: 'pointer',
    padding: '0.75rem',
    borderRadius: '6px',
    transition: 'all 0.2s',
    border: '1px solid #e2e8f0',
  },
  checklistItemChecked: {
    background: '#f0fdf4',
    borderColor: '#86efac',
  },
  checkbox: {
    marginTop: '0.25rem',
    cursor: 'pointer',
    width: '18px',
    height: '18px',
    accentColor: '#22c55e',
  },
  checkedText: {
    textDecoration: 'line-through',
    opacity: 0.6,
  },
  snippet: {
    marginTop: '1rem',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  snippetHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem 1rem',
    background: '#1e293b',
    color: 'white',
  },
  snippetLanguage: {
    fontSize: '0.85rem',
    fontWeight: 600,
    textTransform: 'uppercase',
  },
  snippetDescription: {
    fontSize: '0.85rem',
    opacity: 0.8,
  },
};
