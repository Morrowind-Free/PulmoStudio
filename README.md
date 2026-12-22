# 肺境 PulmoStudio · Windows x64

[打开软件下载页](https://morrowind-free.github.io/PulmoStudio/)　·　[版本记录](https://github.com/Morrowind-Free/PulmoStudio/releases)

在三维肺部模型和多平面 CT 切片间同步定位，浏览气道、动静脉、肺叶以及肺段和亚肺段候选。

| 下载 Windows 版 | 使用方式 |
| --- | --- |
| [体验版 ZIP](https://github.com/Morrowind-Free/PulmoStudio/releases/download/v1.0.4/PulmoStudio-Preview-x64.zip) | 约 123 MB。无需授权即可浏览公开示例，激活后自动下载引擎并升级。 |
| [完整版在线包 ZIP](https://github.com/Morrowind-Free/PulmoStudio/releases/download/v1.0.4/PulmoStudio-Full-x64.zip) | 约 123 MB。首次运行立即下载引擎，准备好并激活后可导入 DICOM。 |

使用 Windows 自带解压功能完整解压，运行 PulmoStudio.exe。约 3.31 GB 的重建引擎会下载至程序目录下的 runtime 文件夹，支持断点续传。请在软件所在盘预留 10 GB。无需逐个下载分块。可核对 [SHA-256 校验值](https://github.com/Morrowind-Free/PulmoStudio/releases/download/v1.0.4/SHA256SUMS.txt)。

推荐在[下载页](https://morrowind-free.github.io/PulmoStudio/?v=104#download)点击“智能下载”。网页和软件会自动测速，在网络停滞或持续低速时换线续传。线路包括 GitHub 和第三方 gh-proxy.org、gh-proxy.com，提供方可见网络地址和公开文件请求。客户端 ZIP 和引擎分块均有 SHA-256 校验。网页下载时请保持标签页打开。上表链接为 GitHub 直连。

从 1.0.1、1.0.2 或 1.0.3 升级时请先关闭旧版，保留原有 runtime 文件夹，将它放到新版 PulmoStudio.exe 旁边即可复用已下载的引擎和进度。

![肺段分区与公开示例 CT](segments.png)

点击右上角锁形按钮获取设备码，通过获取授权的渠道向发行方申请授权。请勿在公开讨论区上传影像、设备码或授权码。重建在用户设备上完成。

软件与分区结果仅限研究和教学，未经临床验证，不可用于诊断或手术规划。此仓库只提供发布物与说明。GitHub 自动生成的 Source code 归档只包含下载页和文档。

示例来自 [BronAtlas](https://huggingface.co/datasets/haifan-gong/BronAtlas) 的 LIDC31 公开影像，切片已降采样。[Armato III 等，LIDC-IDRI，TCIA，2015](https://doi.org/10.7937/K9/TCIA.2015.LO9QL9SX) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)。应用为专有软件，第三方许可见下载包。
