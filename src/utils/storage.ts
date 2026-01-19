import type { ChatHistory, Message, Mode } from '../types';

const STORAGE_KEY = 'web3_risk_qa_histories';
const MAX_HISTORIES = 50; // 最多保存50条历史记录

/**
 * 获取所有历史记录
 */
export function getAllHistories(): ChatHistory[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    
    const histories: ChatHistory[] = JSON.parse(data);
    // 按创建时间倒序排序
    return histories.sort((a, b) => b.createdAt - a.createdAt);
  } catch (error) {
    console.error('读取历史记录失败:', error);
    return [];
  }
}

/**
 * 保存新的对话历史
 */
export function saveHistory(mode: Mode, messages: Message[]): ChatHistory {
  try {
    const histories = getAllHistories();
    
    const newHistory: ChatHistory = {
      id: Date.now().toString(),
      mode,
      messages,
      createdAt: Date.now()
    };
    
    // 添加新记录到开头
    histories.unshift(newHistory);
    
    // 限制数量
    const limitedHistories = histories.slice(0, MAX_HISTORIES);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(limitedHistories));
    
    return newHistory;
  } catch (error) {
    console.error('保存历史记录失败:', error);
    throw error;
  }
}

/**
 * 获取单条历史记录
 */
export function getHistoryById(id: string): ChatHistory | null {
  const histories = getAllHistories();
  return histories.find(h => h.id === id) || null;
}

/**
 * 删除指定历史记录
 */
export function deleteHistory(id: string): void {
  try {
    const histories = getAllHistories();
    const filtered = histories.filter(h => h.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('删除历史记录失败:', error);
    throw error;
  }
}

/**
 * 清空所有历史记录
 */
export function clearAllHistories(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('清空历史记录失败:', error);
    throw error;
  }
}

/**
 * 按模式筛选历史记录
 */
export function getHistoriesByMode(mode: Mode): ChatHistory[] {
  const histories = getAllHistories();
  return histories.filter(h => h.mode === mode);
}

/**
 * 搜索历史记录（根据消息内容）
 */
export function searchHistories(keyword: string): ChatHistory[] {
  const histories = getAllHistories();
  const lowerKeyword = keyword.toLowerCase();
  
  return histories.filter(history => 
    history.messages.some(msg => 
      msg.content.toLowerCase().includes(lowerKeyword)
    )
  );
}

/**
 * 获取历史记录统计信息
 */
export function getHistoryStats() {
  const histories = getAllHistories();
  
  return {
    total: histories.length,
    byMode: {
      defi: histories.filter(h => h.mode === 'defi').length,
      security: histories.filter(h => h.mode === 'security').length,
      trading: histories.filter(h => h.mode === 'trading').length,
    }
  };
}
