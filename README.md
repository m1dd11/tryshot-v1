# Tryshot V1

正式網址：https://tryshot.vercel.app （Vercel，推送到 main 會自動更新）

備用網址：https://m1dd11.github.io/tryshot-v1/ （GitHub Pages）

課程「產品服務系統設計」的服務原型。原生 HTML、CSS、JavaScript，不用安裝套件，也不用建置。

| 檔案 | 用途 |
|---|---|
| index.html、style.css、script.js | 網站 |
| config.js | 連線設定，唯一需要修改的檔案 |
| setup.sql | 建立 Supabase 資料表與權限 |

## 1. 發布網站（GitHub Pages）

1. 登入 GitHub，按右上角「+」→ New repository。
2. Repository name 填 `tryshot-v1`，選 Public，按 Create repository。
3. 按 Quick setup 裡的 uploading an existing file。
4. 把這個資料夾**裡面的檔案**全部拖進去，不要拖整個資料夾。`index.html` 要在最外層。按 Commit changes。
5. 到 Settings → Pages，Source 選 Deploy from a branch，Branch 選 `main`、資料夾選 `/ (root)`，按 Save。
6. 等一兩分鐘，重新整理這一頁，上方會出現網址。

打開網址會直接顯示測試任務，由 `config.js` 的 `START_PAGE` 決定，改成 `'home'` 就會先開首頁。

到這一步網站就能用，測試紀錄會自動存進 Supabase。

## 2. 資料庫（Supabase）

已經設定好：專案 `tryshot`（東京機房，免費方案），`setup.sql` 已執行，`config.js` 已填入 Project URL 和 Publishable Key。

看結果：登入 Supabase → 專案 tryshot → Table Editor → `test_results`，可匯出 CSV。

Publishable Key 可以公開，**Secret Key 不行**，repo 是公開的。要在別的專案重建時，把 `setup.sql` 整份貼到 SQL Editor 執行，再更新 `config.js`。

## 3. Google 表單

量表用 Google 表單填寫，網站沒有內建問卷。

1. 在 script.google.com 貼上 `tryshot-google-forms.gs`，執行 `createForm`。
2. 把執行記錄裡的表單連結貼到 `config.js` 的 `FORM_URL`。任務完成頁會出現「填寫 Google 表單」按鈕。

## 4. 驗收

- [ ] 用無痕視窗開網址，看得到任務說明
- [ ] 手機和電腦各做完一次任務，拿到取件碼
- [ ] Supabase → Table Editor → `test_results` 出現剛剛的紀錄
- [ ] 任務完成後按「填寫 Google 表單」，會開啟三頁量表
- [ ] 刪掉自己試做的紀錄：Table Editor → `test_sessions`，勾選後刪除

## 資料與權限

- 網站訪客只能寫入自己的測試紀錄，讀不到也刪不掉任何資料。檢查寫在資料庫的 `save_session` 函式裡。
- 記錄的是操作時間、點擊、各頁停留時間和預約結果。預約頁填的姓名、手機不會傳出去。
- 沒有會員登入，測試不需要帳號。看結果請登入 Supabase 後台，匯出 CSV 也在那裡。
- 器材、價格、取件點都是假資料，不會真的扣款。

## 已測試與待測試

- 已測試：電腦與手機完整流程、放棄任務、在 `/tryshot-v1/` 子路徑執行、斷線後補傳、`setup.sql` 重複執行、訪客不能讀取或覆寫別人的紀錄。資料庫部分是在本機 Postgres 測的。
- 上線後要測：實際的 Supabase 專案能不能寫入，也就是上面「驗收」的項目。
