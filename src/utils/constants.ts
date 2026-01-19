import type { Mode } from '../types';

interface ModeConfig {
  name: string;
  icon: string;
  description: string;
  examples: string[];
}

export const MODE_CONFIGS: Record<Mode, ModeConfig> = {
  defi: {
    name: 'DeFi 风险',
    icon: '💰',
    description: '去中心化金融协议与风险分析',
    examples: [
      '什么是流动性挖矿？主要风险有哪些？',
      '无常损失是什么？如何计算？',
      'AMM 和订单簿交易有什么区别？',
      '闪电贷攻击的原理是什么？'
    ]
  },
  security: {
    name: '合约安全',
    icon: '🔒',
    description: '智能合约安全漏洞与防护',
    examples: [
      '重入攻击是什么？怎么防？给一个 Solidity 示例。',
      '什么是整数溢出？Solidity 0.8+ 如何防护？',
      '前端运行攻击（Front-running）如何防范？',
      '如何审计智能合约的安全性？'
    ]
  },
  trading: {
    name: '交易基础',
    icon: '📊',
    description: '链上交易与钱包安全',
    examples: [
      '为什么授权（approve）会有风险？普通用户怎么避免？',
      'Gas 费用如何计算？什么时候最便宜？',
      '冷钱包和热钱包有什么区别？',
      '什么是 MEV？对普通用户有什么影响？'
    ]
  }
};
