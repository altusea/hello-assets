export interface Account {
  id: string;
  name: string;
  type: 'bank' | 'cash' | 'stock' | 'other';
  description?: string;
  createdAt: string;
}

export interface WeeklyRecord {
  id: string;
  accountId: string;
  weekStartDate: string; // 周日日期，作为一周的开始
  balance: number; // 余额（人民币，单位：元）
  createdAt: string;
  updatedAt: string;
}

export interface WeeklySummary {
  weekStartDate: string;
  totalBalance: number;
  accounts: {
    accountId: string;
    accountName: string;
    accountType: string;
    balance: number;
  }[];
}

// 获取当前周的开始日期（周日）
export function getWeekStartDate(date: Date = new Date()): string {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day; // 调整到周日
  const weekStart = new Date(d.setDate(diff));
  return weekStart.toISOString().split('T')[0];
}

// 获取周数
export function getWeekNumber(date: Date = new Date()): number {
  const d = new Date(date);
  const firstDayOfYear = new Date(d.getFullYear(), 0, 1);
  const pastDaysOfYear = (d.getTime() - firstDayOfYear.getTime()) / 86400000;
  return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
}

// 格式化金额
export function formatCurrency(amount: number): string {
  return `¥${amount.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

// 格式化日期
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
}

// 获取账户类型的显示名称
export function getAccountTypeLabel(type: Account['type']): string {
  const labels = {
    bank: '银行卡',
    cash: '现金',
    stock: '股票',
    other: '其他'
  };
  return labels[type];
}