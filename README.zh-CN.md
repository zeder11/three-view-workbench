# 三视图工作台 v0.9.1

[打开工作台](app/three-view-workbench.html) · [English](README.md) · [更新日志](RELEASE_NOTES.zh-CN.md) · [验证范围](docs/stability.zh-CN.md)

用建模步骤理解第一角投影。主视图在左上，俯视图在左下，左视图在右上。旋转右侧立体，观察同一条边在三张图上如何显示。

![桌面工作台](docs/app-desktop.png)

## 第一次使用

1. 下载后先解压，在新版 Edge 或 Chrome 中打开 `app/three-view-workbench.html`。只下载单文件也能直接打开。普通建模无需联网、账号或安装。
2. 打开「示例与工具」，选择通孔长方体。也可用「模型文件 → 导入模型文件」打开 [45 个公开模型](examples/) 中的 JSON。试试[复杂轮廓练习](examples/complex-outlines/README.md)。
3. 在建模步骤中选择孔，调整半径，按 Enter 确认。用「剖开看看」让剖切面通过孔轴，观察有无孔底。剖面线表示切到的材料。
4. 从「模型文件」新建时会清除形体，保留标线和题图。分享前请检查是否含个人底图或标注。

## 保存和迁移

先在旧版导出模型 JSON，再用新版导入。浏览器本机记录可能随浏览器或文件路径变化而不可见。修改草绘后点「完成并更新立体」，再按 Ctrl+S。需要继续编辑请保留 JSON，交图可另导出 PNG、SVG、二维 DXF 或三维 STL。

## AI 辅助

可离线粘贴候选 JSON。在「本机核对」对照原图、查看隐藏线和孔底，有歧义时先保留候选。主动调用在线 AI 时，相关文字和图片会发送给所选服务商。不要提交敏感资料。配套 [Skill](skill/three-view-workbench/README.md) 单独使用，需要 Node.js、Playwright 和浏览器。

[操作细节](更新说明.md) · [参数曲线](docs/curve-construction.zh-CN.md) · [材料核对](docs/material-checks.zh-CN.md) · [局部细调](docs/local-refinement.zh-CN.md)

本工具用于工程制图学习。采样可能遗漏薄壁和小孔，使用前请复核尺寸与拓扑。遵循 [PolyForm Noncommercial 1.0.0](LICENSE) 和[第三方声明](THIRD_PARTY_NOTICES.md)。
