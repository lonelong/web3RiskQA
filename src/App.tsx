import React from 'react';
import { AppHeader } from './components/AppHeader';
import { ChatMessages } from './components/ChatMessages';
import { ChatComposer } from './components/ChatComposer';
import { AnswerPanel } from './components/AnswerPanel';
import { HistorySidebar } from './components/HistorySidebar';
import type { Mode, Message, StructuredAnswer, ChatHistory } from './types';
import { callOllama } from './utils/ollama';
import {
  getAllHistories,
  saveHistory,
  deleteHistory,
  clearAllHistories
} from './utils/storage';

export default function App() {
  const [mode, setMode] = React.useState<Mode>('defi');
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [currentAnswer, setCurrentAnswer] = React.useState<StructuredAnswer | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [historySidebarOpen, setHistorySidebarOpen] = React.useState(false);
  const [histories, setHistories] = React.useState<ChatHistory[]>([]);
  const [currentHistoryId, setCurrentHistoryId] = React.useState<string | null>(null);

  // 加载历史记录
  React.useEffect(() => {
    setHistories(getAllHistories());
  }, []);

  const handleModeChange = (newMode: Mode) => {
    if (messages.length > 0) {
      if (window.confirm('切换模式将清空当前对话，是否继续？')) {
        setMode(newMode);
        setMessages([]);
        setCurrentAnswer(null);
        setCurrentHistoryId(null);
      }
    } else {
      setMode(newMode);
    }
  };

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: Date.now()
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoading(true);
    setCurrentAnswer(null);

    try {
      const structuredAnswer = await callOllama(content, messages);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: structuredAnswer.answer_markdown,
        structured: structuredAnswer,
        timestamp: Date.now()
      };

      const finalMessages = [...newMessages, assistantMessage];
      setMessages(finalMessages);
      setCurrentAnswer(structuredAnswer);

      // 自动保存到历史记录（仅在有至少一组问答时）
      if (finalMessages.length >= 2) {
        try {
          const savedHistory = saveHistory(mode, finalMessages);
          setCurrentHistoryId(savedHistory.id);
          setHistories(getAllHistories());
        } catch (error) {
          console.error('保存历史记录失败:', error);
        }
      }
    } catch (error) {
      console.error('发送消息失败:', error);
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '抱歉，处理您的问题时出错了。请确保 Ollama 正在运行。',
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistory = (history: ChatHistory) => {
    if (messages.length > 0 && currentHistoryId !== history.id) {
      if (!window.confirm('加载历史记录将替换当前对话，是否继续？')) {
        return;
      }
    }

    setMode(history.mode);
    setMessages(history.messages);
    setCurrentHistoryId(history.id);
    
    // 恢复最后一条助手回复的结构化数据
    const lastAssistantMessage = [...history.messages]
      .reverse()
      .find(m => m.role === 'assistant' && m.structured);
    
    if (lastAssistantMessage?.structured) {
      setCurrentAnswer(lastAssistantMessage.structured);
    }
    
    setHistorySidebarOpen(false);
  };

  const handleDeleteHistory = (id: string) => {
    try {
      deleteHistory(id);
      setHistories(getAllHistories());
      
      // 如果删除的是当前对话，清空界面
      if (currentHistoryId === id) {
        setMessages([]);
        setCurrentAnswer(null);
        setCurrentHistoryId(null);
      }
    } catch (error) {
      console.error('删除历史记录失败:', error);
      alert('删除失败，请重试');
    }
  };

  const handleClearAllHistories = () => {
    try {
      clearAllHistories();
      setHistories([]);
      setMessages([]);
      setCurrentAnswer(null);
      setCurrentHistoryId(null);
      alert('已清空所有历史记录');
    } catch (error) {
      console.error('清空历史记录失败:', error);
      alert('清空失败，请重试');
    }
  };

  return (
    <div style={styles.app}>
      <AppHeader
        currentMode={mode}
        onModeChange={handleModeChange}
        onOpenHistory={() => setHistorySidebarOpen(true)}
        historyCount={histories.length}
      />
      
      <div style={styles.mainContent}>
        {/* 左侧：聊天区域 */}
        <div style={styles.chatSection}>
          <ChatMessages messages={messages} />
          <ChatComposer
            currentMode={mode}
            onSendMessage={handleSendMessage}
            disabled={isLoading}
          />
        </div>

        {/* 右侧：风险分析面板 */}
        <div style={styles.panelSection}>
          <AnswerPanel answer={currentAnswer} isLoading={isLoading} />
        </div>
      </div>

      {/* 历史记录侧边栏 */}
      <HistorySidebar
        isOpen={historySidebarOpen}
        onClose={() => setHistorySidebarOpen(false)}
        histories={histories}
        onSelectHistory={handleSelectHistory}
        onDeleteHistory={handleDeleteHistory}
        onClearAll={handleClearAllHistories}
      />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  app: {
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: '#f1f5f9',
  },
  mainContent: {
    flex: 1,
    display: 'flex',
    overflow: 'hidden',
    maxWidth: '1600px',
    width: '100%',
    margin: '0 auto',
  },
  chatSection: {
    flex: '1 1 55%',
    display: 'flex',
    flexDirection: 'column',
    background: 'white',
    borderRight: '1px solid #e2e8f0',
    minWidth: '400px',
  },
  panelSection: {
    flex: '1 1 45%',
    display: 'flex',
    flexDirection: 'column',
    minWidth: '350px',
  },
};
