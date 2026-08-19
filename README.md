# dsh-horse-terrarium

一匹会观察 DeepSeek Harness 运行状态的可爱小马。它以内嵌 Web 浮层的形式出现，不创建系统级桌面窗口，因此支持 macOS、Windows 和 Linux。

## 第一版功能

- Agent 工作时小马快速奔跑；
- 等待用户确认时小马摇头等待；
- 任务刚完成时小马跳起来庆祝；
- 空闲时小马慢慢吃草；
- 点击小马查看当前会话、运行中会话、待确认会话和刚完成会话数量；
- 只读取 DSH 已经提供给 Web UI 的会话摘要，不保存长期记忆、不访问网络。

## 本地安装

```sh
dsh plugin --profile web add /absolute/path/to/dsh-horse-terrarium
dsh web
```

从源码目录测试：

```sh
npm test
npm run build
```

## 后续方向

- 让小马展示最近一次工具错误的简短诊断；
- 增加“马厩日志”，按会话查看任务完成记录；
- 增加几种纯 SVG 皮肤，但保持浏览器内运行，不复制系统级桌宠。
