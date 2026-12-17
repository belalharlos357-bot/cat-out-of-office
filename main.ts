// Cat's Out-of-Office 入口：把猫咪自动回复写到输出文件。
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY_TEXT =
  "AUTO-REPLY: My human is on vacation. As house cat, I’ve escalated all pending approvals to the highest authority here: the red laser dot.";

// 优先使用平台注入的输出目录，未设置或为空白时回退到默认 /output。
const configuredDir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
const outputDir = resolve(configuredDir || "/output");
// 目录不存在时递归创建，已存在则不报错。
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
