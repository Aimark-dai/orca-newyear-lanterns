# 岁夜灯火 · New Year Lanterns

Orca 1.4.254+ · 纯数据主题 / Data-only theme · [MIT](LICENSE)

![0.82 下的工作区模拟图，锦鲤游过聊天区，河面灯影映入终端 · Simulated workspace at 0.82 opacity](assets/workspace.webp)

两尾金鲤游过夜空，沿河的灯影映在终端下方。上图用随包静帧与实际主题合成。<br>
Two golden koi cross the night sky above a lantern-lit river. The simulation uses the bundled still and theme colors.

## Windows 上看见灯火 · Windows setup

1. 在 Orca 设置中选择「主机 → 本机」。到「外观」切到深色，把深色主题、图标主题和终端里的配色分别选为「岁夜灯火 · New Year Lanterns」。<br>
   In Orca Settings, choose **Host → This computer** if shown. Use dark mode in **Appearance**. Select **New Year Lanterns** for the dark theme, icon theme and terminal palette.
2. 搜索「背景不透明度」，在「终端 → 窗口」填 **`0.82`**，按 Enter。默认值 `1` 会遮住壁纸。<br>
   Search for **Background opacity** under **Terminal → Window**. Enter **`0.82`** and press Enter. The default `1` hides the wallpaper.
3. 到「Windows 设置 → 个性化 → 颜色」开启「透明效果」，在 Orca 关闭「减少视觉效果」，回到单独的聊天或终端标签页。<br>
   Turn on **Windows Settings → Personalization → Colors → Transparency effects**. Turn off **Reduce visual effects** in Orca and open a standalone chat or terminal tab.

## 安装 · Install

仅在仓库公开并发布完整版本后，才能按仓库名远程安装。<br>
Remote installation by repository name requires a public repository with a complete release.

```sh
orca plugin install Aimark-dai/orca-newyear-lanterns
```

## 设计 · Design

[24 秒无声循环 · 24-second silent loop](assets/lanterns.mp4)　/　[静态壁纸 · Still wallpaper](assets/lanterns.webp)　/　[封面 · Cover](assets/cover.webp)

午夜靛青铺底，暖金标出当前工作区和主按钮，朱砂点亮关键字，玉青区分字符串。终端的 16 个 ANSI 色与工作区共用这组色调。<br>
Midnight indigo frames the workspace. Amber marks the active project and primary actions, vermilion picks out keywords, and jade highlights strings. The terminal carries the same palette across all 16 ANSI colors.

72 枚文件图标、29 组语义文件夹和 1 组默认文件夹，共 132 枚原创 SVG。找找 `package.json` 的礼盒、`orca-plugin.json` 的星芒灯和 `README.md` 的星辉书签。<br>
The 132 original SVGs include 72 file icons and closed/open pairs for 29 named folder types plus the default folder. Look for the gift box, star lantern and starlit bookmark.

![全套图标矩阵 · All 132 file and folder icons](assets/icons-preview.webp)

## 本地验证 · Local checks

- 清单通过 Orca 公开的 v2 JSON Schema。图标 507 条映射均可解析，16、20 和 64 像素渲染无重复。已用 EGO 查看小尺寸图标和文件树模拟图。<br>
  The manifest matches Orca’s published v2 JSON Schema. All 507 mappings resolve. Renderings are distinct at 16, 20 and 64 px. Small icons and simulated file trees were reviewed in EGO.
- 78 个配色键、13 组语法规则。按 0.82 不透明度叠在纯白底上，抽测聊天文字最低 6.36∶1，终端最低 5.35∶1，均达到 WCAG AA 普通文字要求。<br>
  The app theme defines 78 tokens and 13 syntax rules. At 0.82 opacity over white, sampled chat and terminal text reached minimum contrast ratios of 6.36 to 1 and 5.35 to 1 respectively.
- Orca 1.4.322 本地运行 `orca plugin validate .`、`orca plugin test .`、`orca plugin check .`，三项均退出 0。四项开发测试仅由测试命令运行，插件不加载脚本。<br>
  All three local CLI commands exited with code 0 on Orca 1.4.322. All four development tests passed. The plugin loads no scripts.
- 已在 EGO 对照查看实交壁纸下的 0.82 和全不透明模拟图。Orca 实装和动态播放仍待独立验收。<br>
  Both the 0.82 and opaque simulations were reviewed in EGO. Installation and playback inside Orca still need independent verification.

[MIT License](LICENSE) © 2026 Aimark-dai
