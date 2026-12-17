import * as fs from 'fs';
import * as path from 'path';

// 获胜文本行
const winnerText = "AUTO-REPLY: My human is on vacation. As house cat, I’ve escalated all pending approvals to the highest authority here: the red laser dot.";

// 断言检查：长度必须在1到200字符之间，且不能包含内部换行符
if (winnerText.length < 1 || winnerText.length > 200) {
  throw new Error(`文本长度不符合要求 (1-200 字符): 当前长度 ${winnerText.length}`);
}

if (winnerText.includes('\n') || winnerText.includes('\r')) {
  throw new Error("文本内部不能包含换行符。");
}

// 目标目录及文件路径
const outputDir = '/output';
const filePath = path.join(outputDir, 'entry.txt');

// 如果输出目录不存在则递归创建
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// 写入文本并在末尾添加一个换行符
fs.writeFileSync(filePath, `${winnerText}\n`, 'utf-8');
