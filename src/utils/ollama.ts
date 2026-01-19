import type { StructuredAnswer, Message } from '../types';

const OLLAMA_API = 'http://localhost:11434/api/chat';
const MODEL_NAME = 'qwen2.5:3b';

// 强约束 System Prompt - 确保输出结构化 JSON
const SYSTEM_PROMPT = `你是 Web3 风险顾问，专门帮助用户理解区块链、DeFi、智能合约安全等领域的风险。

**严格要求：你的回答必须是有效的 JSON 格式，不能包含任何其他文本。**

JSON 结构如下：
{
  "answer_markdown": "详细的中文回答，可以使用 Markdown 格式",
  "risk": {
    "level": "LOW | MEDIUM | HIGH",
    "score": 1-10的数字,
    "reasons": ["风险原因1", "风险原因2"]
  },
  "key_points": ["要点1", "要点2", "要点3"],
  "checklist": ["检查项1", "检查项2", "检查项3"],
  "snippets": [
    {
      "language": "solidity",
      "code": "代码示例",
      "description": "代码说明"
    }
  ]
}

规则：
1. 必须输出有效的 JSON，不要有任何前缀或后缀文本
2. 中文回答，专业但易懂
3. risk.level 必须是 LOW、MEDIUM 或 HIGH 之一
4. risk.score 是 1-10 的整数
5. 如果没有代码示例，snippets 可以是空数组
6. key_points 至少提供 3 个要点
7. checklist 提供可执行的检查清单`;

export async function callOllama(
  userMessage: string,
  conversationHistory: Message[] = []
): Promise<StructuredAnswer> {
  try {
    // 构建对话历史
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...conversationHistory.slice(-4).map(msg => ({
        role: msg.role,
        content: msg.role === 'user' ? msg.content : msg.structured?.answer_markdown || msg.content
      })),
      { role: 'user', content: userMessage }
    ];

    const response = await fetch(OLLAMA_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        messages,
        stream: false,
        options: {
          temperature: 0.7,
          top_p: 0.9,
        }
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama API 错误: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const rawContent = data.message?.content || '';

    // 尝试解析 JSON
    let parsedAnswer: StructuredAnswer;
    
    try {
      // 清理可能的 Markdown 代码块包裹
      let jsonContent = rawContent.trim();
      if (jsonContent.startsWith('```json')) {
        jsonContent = jsonContent.replace(/^```json\s*/i, '').replace(/```\s*$/, '');
      } else if (jsonContent.startsWith('```')) {
        jsonContent = jsonContent.replace(/^```\s*/, '').replace(/```\s*$/, '');
      }
      
      parsedAnswer = JSON.parse(jsonContent);
    } catch (parseError) {
      console.error('JSON 解析失败，原始内容:', rawContent);
      
      // 兜底：返回一个基础结构
      parsedAnswer = {
        answer_markdown: rawContent || '抱歉，模型返回了无效的格式。请重试。',
        risk: {
          level: 'MEDIUM',
          score: 5,
          reasons: ['无法解析模型返回的风险信息']
        },
        key_points: ['模型返回格式异常', '建议重新提问'],
        checklist: ['检查 Ollama 是否正常运行', '尝试重新提问'],
        snippets: []
      };
    }

    // 验证必需字段
    if (!parsedAnswer.answer_markdown || !parsedAnswer.risk || !parsedAnswer.key_points) {
      throw new Error('返回的 JSON 缺少必需字段');
    }

    return parsedAnswer;
  } catch (error) {
    console.error('调用 Ollama 失败:', error);
    
    // 错误兜底
    return {
      answer_markdown: `## 错误\n\n调用本地模型失败：${error instanceof Error ? error.message : '未知错误'}\n\n请检查：\n1. Ollama 是否在运行？运行 \`ollama serve\`\n2. 模型是否已下载？运行 \`ollama pull ${MODEL_NAME}\``,
      risk: {
        level: 'HIGH',
        score: 9,
        reasons: ['无法连接到本地 AI 模型']
      },
      key_points: [
        '确保 Ollama 服务正在运行',
        `确认已安装 ${MODEL_NAME} 模型`,
        '检查防火墙设置'
      ],
      checklist: [
        '在终端运行: ollama serve',
        `在终端运行: ollama pull ${MODEL_NAME}`,
        '检查端口 11434 是否被占用'
      ],
      snippets: []
    };
  }
}
