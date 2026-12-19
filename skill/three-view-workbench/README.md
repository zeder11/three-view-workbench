# Three-View Workbench Skill (v0.8.0 – v0.9.1)

**配套「三视图工作台 v0.8.0 – v0.9.1」的离线自检与出图 Skill。** 接入支持本地命令的 Agent 后，用户只需提供零件图或文字描述，Agent 即可自动完成：起草 CSG JSON → 离线调用工作台生成三视图、3D 预览、可选 A–A 全剖图与 DXF / STL（v0.8.2+）→ 看图自查并最多返修一轮 → 空白工作台重新导入验收 → 交付带哈希绑定的成套文件。

[技能指令](SKILL.md) · [JSON 规范与曲线模板](references/schema.md) · [多模型防呆手册与 CLI](references/model-playbooks.md) · [验证范围与经验记录](references/validation.md)

## 公开合成样例实测效果

以下由仓库内独立合成样例 [04-stepped-counterbore-block.json](examples/04-stepped-counterbore-block.json)（60×40×30 mm 阶梯沉孔块）离线运行 `tvw.mjs render --section W --dxf` 直接生成：

![三视图离线出图示例](examples/previews/04-counterbore-sheet.png)

![A–A 全剖视图示例](examples/previews/04-counterbore-section.png)

## 多平台适配与一键安装（Codex / Antigravity / DSH）

本 Skill 遵循通用 `SKILL.md` 规范，内置 OpenAI Codex 元数据（[agents/openai.yaml](agents/openai.yaml)）与跨平台安装脚本（[scripts/install.mjs](scripts/install.mjs)），支持从任意工作目录调用：

| 平台 / 模型 | 目录 / 方式 | 说明 |
| --- | --- | --- |
| **OpenAI Codex (GPT)** | `~/.codex/skills/three-view-workbench` | 附带 `agents/openai.yaml` 界面与 `$three-view-workbench` 触发配置 |
| **Antigravity (Gemini)** | `~/.gemini/config/skills/three-view-workbench` | 官方全局技能目录，自动渐进式加载 |
| **DeepSeek Harness (DSH) / 通用 Agent** | `~/.agents/skills/three-view-workbench`（或按本机实际发现目录手动配置） | 兼容弱视觉／纯文本模型的 `--probe` + `diff` 诚实降级路径 |

```powershell
# 首次安装（自动查找 app/three-view-workbench.html 或本地发布包中的 v0.9.1、v0.9.0、v0.8.3、v0.8.2、v0.8.1、v0.8.0，也可显式传 --html）
node skill/three-view-workbench/scripts/install.mjs --target codex --html app/three-view-workbench.html
node skill/three-view-workbench/scripts/install.mjs --target antigravity --html app/three-view-workbench.html

# 升级已有安装（必须显式传 --upgrade：保留已有 config.local.json，并在同级目录保留可恢复备份）
node skill/three-view-workbench/scripts/install.mjs --target codex --upgrade --html app/three-view-workbench.html
```

## 两个模型看起来都合理时

从 v0.8.3 起支持把**同单位、同原点、同方向**的两份 AI 候选放在一起检查。两份输入都应使用生成阶段的 JSON。工作台正式保存的 `.workbench.json` 请用 `diff` 比较改动。单张原图与生成图并排显示仍使用 `--compare`。

```powershell
node skill/three-view-workbench/scripts/tvw.mjs render skill/three-view-workbench/examples/01-blind-hole-fixed.json --alternative skill/three-view-workbench/examples/01-blind-hole-as-through.json --out ./review-pair --centerlines
```

查看 `report.md` 和 `section.png`。工作台按原单位比较两份候选的材料区间，优先提供能显示差异的剖面。没指定 `--section` 时，命令自动对第一份模型剖切。第二份模型只用于比较，不会应用到图纸。核对点在一边为 `solid`、另一边为 `void` 时，回到原图检查孔底或材料区。采样没找到差异仍需核对。命令不会替你判断哪个答案正确。

同一能力可通过 `window.__workbench.agent.compareCandidates(a,b)` 调用。先检查 `capabilities`。成功返回 `ok`、`unit`、`rays`、`changedRays`、`result` 和可能为空的 `section`。其中 `worldPosition` 为原单位坐标，`witness.point` 为材料差异点，`witness.states` 按 A、B 顺序排列。只用 `sampledLength` 在本次采样内排序，不能当成尺寸、体积或正确率。坐标系需要调用者确认。

## 快速开始

需要 **Node.js >= 18**、**Playwright**（可自动查找全局包或设置 `PLAYWRIGHT_PATH`）、**Edge / Chromium**（无 Edge 时设 `TVW_BROWSER_CHANNEL=chromium`）以及已锁定的 **Three-View Workbench v0.8.0 – v0.9.1** HTML（优先查找仓库 `app/`，随后查找本地 v0.8.3、v0.8.2、v0.8.1、v0.8.0，外部使用可传 `--html <path>` 或设 `TVW_WORKBENCH_HTML`）。

```powershell
# 1. 快速离线检查与空白工作台重导验收（不截图）
node skill/three-view-workbench/scripts/tvw.mjs check skill/three-view-workbench/examples/04-stepped-counterbore-block.json

# 2. 完整出图 + 原图并排对照 + 中心线 + A–A 全剖（支持世界坐标 --section-world）+ 几何点探针 + DXF / STL 导出
node skill/three-view-workbench/scripts/tvw.mjs render skill/three-view-workbench/examples/04-stepped-counterbore-block.json --out out-demo --centerlines --section W --section-world 30 --probe "30,20,25; 30,20,10; 10,20,15" --compare source.png --dxf --stl

# 3. 对比第 1 轮与第 2 轮正式模型改动（纯本地 JSON 对比，无需启动浏览器）
node skill/three-view-workbench/scripts/tvw.mjs diff round-1/candidate.workbench.json round-2/candidate.workbench.json --out round-2

# 4. 验证三个支持的版本
node skill/three-view-workbench/scripts/self-test.mjs v0.8.0
node skill/three-view-workbench/scripts/self-test.mjs v0.8.1
node skill/three-view-workbench/scripts/self-test.mjs v0.8.2
node skill/three-view-workbench/scripts/self-test.mjs v0.9.1
```

## 核心约束

- **离线零外联与版本锁**：启动浏览器前先校验六个受支持版本的 HTML SHA-256。v0.8.1 至 v0.9.1 通过运行时握手检查 Agent API v1（`--stl` 需 v0.8.2+），v0.8.0 走原界面适配器。已自行核实来源的本地兼容测试副本可显式传 `--allow-unpinned`，运行期间拦截所有非本地请求（`networkRequests: []`）。
- **绝不伪造人工确认**：导出的 `.workbench.json` 始终保持 `confirmedReadings: {}`、`consistency.accepted: false`；未决问题与待核对读数保留在 `status: "needs_review"` 与 `report.md` 中成套交付。
- **证据哈希绑定与交付保护**：`report.md` 与 `check-report.json` 记录正式模型、三视图、全剖图、DXF 与 STL 的 SHA-256。向旧版（无 `reportMd` 哈希的）交付目录覆盖导出若提示无法验证 `report.md`，请改用新输出目录；`check-report.json` 每次都会重写，长期人工备注请另存独立文件。
