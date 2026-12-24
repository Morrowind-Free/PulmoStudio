# 肺境 PulmoStudio · 肺部 CT 三维重建与肺段可视化

点选三维模型中的一个肺段候选区，在轴位、冠状位和矢状位 CT 切片上同步定位。免费体验版内置公开示例，无需自备影像。导入自己的 DICOM 做本地重建需付费授权。

**[下载 Windows x64 体验版](https://morrowind-free.github.io/PulmoStudio/#download)** · [图解教程：从 RS1 尖段找到对应切片](lung-ct-guide.md)

仅限个人研究。分区为算法估计，未经临床验证，不可用于诊断或手术规划。

![肺段分区与公开示例 CT](segments.png)

PulmoStudio is a Windows desktop viewer with a Chinese interface for exploring chest CT, airways, vessels and estimated lung segments in 3D and linked multiplanar views. The public sample is free to explore. Local DICOM reconstruction requires a paid license. For personal research only. No clinical use.

| 方式 | 说明 |
| --- | --- |
| [体验版 ZIP](https://github.com/Morrowind-Free/PulmoStudio/releases/download/v1.1.0/PulmoStudio-Preview-x64.zip) | 约 124 MB。免费下载，无需授权即可浏览公开示例。 |
| 单设备个人授权 | 299 元/年。请在[下载页](https://morrowind-free.github.io/PulmoStudio/?v=110#download)点击“购买咨询”。授权后软件内自动下载约 3.31 GB 重建引擎。 |

使用 Windows 自带解压功能完整解压，运行 PulmoStudio.exe。请在软件所在盘预留 10 GB。可核对 [SHA-256 校验值](https://github.com/Morrowind-Free/PulmoStudio/releases/download/v1.1.0/SHA256SUMS.txt)。

推荐在[下载页](https://morrowind-free.github.io/PulmoStudio/?v=110#download)点击“智能下载”。网络不稳定时，网页和软件会自动尝试换线续传。线路包括 GitHub 和第三方 gh-proxy.org、gh-proxy.com，提供方可见网络地址和公开文件请求。网页下载时请保持标签页打开。上表体验版链接为 GitHub 直连。

首次激活及之后每 30 天需联网验证。如需离线验证，可通过下载页“联系与反馈”申请。授权期内可获取更新。点击右上角锁形按钮获取设备码。请勿在公开讨论区上传影像、设备码或授权码。重建在用户设备上完成。

软件与分区结果仅限个人研究，未经临床验证，不可用于诊断或手术规划。反馈请使用下载页“联系与反馈”，通常 24 小时内回复。请勿在留言中填写患者信息、影像或授权码。

示例来自 [BronAtlas](https://huggingface.co/datasets/haifan-gong/BronAtlas) 的 LIDC31 公开影像，切片已降采样。[Armato III 等，LIDC-IDRI，TCIA，2015](https://doi.org/10.7937/K9/TCIA.2015.LO9QL9SX) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)。应用为专有软件，第三方许可见下载包。
