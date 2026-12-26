# 岁夜灯火 · New Year Lanterns

Orca 1.4.254+ · 纯数据主题 / Data-only theme · [MIT](LICENSE)

![0.82 下的工作区模拟图，锦鲤游过聊天区，河面灯影映入终端 · Simulated workspace at 0.82 opacity](assets/workspace.webp)

两尾金鲤游过夜空。小金虎在船头提着灯笼，一尾锦鲤伴船而游。<br>
Two golden koi glide across the night sky. Below, a tiger cub carries a lantern aboard a little boat, with a third koi swimming alongside.

## 三步启用壁纸（Windows 和 macOS） · Windows and macOS setup in three steps

1. 在 Orca 设置中选择「主机 → 本机」（如有）。到「外观」切到深色，把深色主题、图标主题和终端配色分别选为「岁夜灯火 · New Year Lanterns」。<br>
   In Orca Settings, choose **Host → This computer** if shown. Use dark mode in **Appearance**. Select **New Year Lanterns** for the dark theme, icon theme and terminal palette.
2. 搜索「背景不透明度」，在「终端 → 窗口」填 **`0.82`**，按 Enter。默认值 `1` 会遮住壁纸。<br>
   Search for **Background opacity** under **Terminal → Window**. Enter **`0.82`** and press Enter. The default `1` hides the wallpaper.
3. 在 Orca 设置中关闭「减少视觉效果」，按系统调整透明度，再打开单独的聊天或终端标签页。<br>
   Turn off **Reduce visual effects** in Orca, adjust transparency for your system, then open a standalone chat or terminal tab.
   - **Windows** · 在「设置 → 个性化 → 颜色」开启「透明效果」。<br>
     In **Settings → Personalization → Colors**, turn on **Transparency effects**.
   - **macOS** · 在「系统设置 → 无障碍（辅助功能）→ 显示」关闭「减少透明度」（也称「降低透明度」）。<br>
     In **System Settings → Accessibility → Display**, turn off **Reduce transparency**.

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

- 清单符合 Orca v2 JSON Schema。507 条图标映射均可解析，132 枚图标在 16、20 和 64 像素下渲染均无重复。<br>
  The manifest matches Orca’s v2 JSON Schema. All 507 icon mappings resolve, and all 132 icons render distinctly at 16, 20 and 64 px.
- 主题包含 78 个配色键和 13 组语法规则。以纯白为底、背景不透明度为 `0.82` 时，抽测的聊天和终端文字最低对比度分别为 6.36∶1 和 5.35∶1，均达到 WCAG AA 普通文字对比度要求。<br>
  The theme defines 78 color tokens and 13 syntax rules. At `0.82` background opacity over white, the sampled chat and terminal text met WCAG AA contrast requirements for normal text, with minimum ratios of 6.36 to 1 and 5.35 to 1 respectively.
- 在 Orca 1.4.322 上，以下三条命令均执行成功，4 项测试全部通过。<br>
  All three commands passed on Orca 1.4.322, including all four tests.

```sh
orca plugin validate .
orca plugin test .
orca plugin check .
```

[MIT License](LICENSE) © 2026 Aimark-dai
