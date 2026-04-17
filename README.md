# 賽博龐克貪食蛇

賽博龐克科技風格的經典貪食蛇遊戲，提供兩種執行版本。

---

## 版本一：靜態網頁版（GitHub Pages）

**技術棧：** 純前端 · HTML5 · CSS3 · Canvas API · Vanilla JavaScript

不需要任何後端或安裝套件，直接用瀏覽器開啟即可執行，也可部署至 GitHub Pages。

### 執行方式

直接用瀏覽器開啟 `index.html`，或部署至 GitHub Pages 後訪問對應網址。

### 部署至 GitHub Pages

1. 將專案推送至 GitHub Repository
2. 進入 Repository 的 **Settings → Pages**
3. Branch 選擇 `main`，資料夾選擇 `/ (root)`
4. 儲存後等待部署完成，訪問 `https://<username>.github.io/<repo-name>/`

---

## 版本二：Node.js 伺服器版（本機執行）

**技術棧：** Node.js · HTTP 模組（內建，無需安裝套件）

### 環境需求

- [Node.js](https://nodejs.org/)（任意近期版本）

### 執行方式

1. 開啟終端機，進入本專案目錄
2. 啟動伺服器：

   ```bash
   node server.js
   ```

3. 開啟瀏覽器，前往 [http://localhost:3000](http://localhost:3000)

---

## 遊戲說明

| 操作 | 功能 |
|------|------|
| 方向鍵 ↑↓←→ | 控制移動方向 |
| 空白鍵 | 暫停 / 繼續 |
| 方向鍵（遊戲結束時） | 重新開始 |

### 道具

- **一般食物**（洋紅色菱形）：+1 分，蛇身長一格
- **超級食物**（黃色星形）：+3 分，蛇身長兩格，限時出現

### 規則

- 撞到自己即遊戲失敗
- 碰到邊界會從對側穿出，不算失敗
