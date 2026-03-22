# 世界地图探索器

一个基于 Leaflet + GeoJSON 的交互式世界地图项目。

## 功能

- 展示世界地图
- 鼠标悬停临时高亮国家
- 点击国家后保持高亮并自动缩放
- 展示国家首都、人口、面积、货币、语言等信息

## 运行方式

这是一个纯前端静态项目，建议使用本地静态服务器打开。

### 方式 1：VS Code Live Server

直接用 Live Server 打开 `world-map-explorer/index.html`。

### 方式 2：Python 本地服务

在项目目录中执行：

```bash
python -m http.server 5173
```

然后访问：

```text
http://localhost:5173/world-map-explorer/
```

## 说明

- 地图底图来自 OpenStreetMap
- 国家边界数据来自公开 GeoJSON
- 国家详细信息来自公开国家信息接口

如果你愿意，我还可以继续帮你把它升级成：

1. 支持搜索国家
2. 增加国家列表
3. 增加暗色/亮色主题切换
4. 改成 React / Vue / Next.js 版本
