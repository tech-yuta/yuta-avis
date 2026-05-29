# Yuta Avis — Formulaire d'avis restaurant

Web app nhận review khách hàng → lưu Google Sheets → gợi ý chia sẻ lên Google/Facebook/Instagram.

---

## Cài đặt & chạy

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
pnpm start
```

---

## Cấu hình biến môi trường

Tạo file `.env.local` ở thư mục gốc (copy từ `.env.example`):

```bash
cp .env.example .env.local
```

Sau đó điền từng giá trị theo hướng dẫn bên dưới.

---

## Hướng dẫn lấy từng key

### 1. Google Sheets — `GOOGLE_SHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`

#### Bước 1 — Tạo Google Spreadsheet

1. Truy cập [sheets.google.com](https://sheets.google.com) → tạo spreadsheet mới
2. Đặt tên tuỳ ý (ví dụ: `Avis Restaurant`)
3. Thêm header ở **hàng 1**:

   | A | B | C | D | E | F |
   |---|---|---|---|---|---|
   | Date | Nom | Note | Commentaire | Téléphone | Email |

4. Lấy **Sheet ID** từ URL:
   ```
   https://docs.google.com/spreadsheets/d/  >>>SHEET_ID_Ở_ĐÂY<<<  /edit
   ```
   → Dán vào `GOOGLE_SHEET_ID`

#### Bước 2 — Tạo Google Cloud Project & Service Account

1. Truy cập [console.cloud.google.com](https://console.cloud.google.com)
2. Tạo project mới (hoặc chọn project có sẵn)
3. Menu trái → **APIs & Services** → **Enable APIs and Services**
4. Tìm **Google Sheets API** → bấm **Enable**
5. Menu trái → **APIs & Services** → **Credentials**
6. Bấm **+ Create Credentials** → chọn **Service account**
7. Đặt tên → bấm **Done**
8. Click vào Service Account vừa tạo → tab **Keys**
9. Bấm **Add Key** → **Create new key** → chọn **JSON** → **Create**
10. File JSON tải về, mở ra lấy 2 giá trị:
    - `"client_email"` → dán vào `GOOGLE_SERVICE_ACCOUNT_EMAIL`
    - `"private_key"` → dán vào `GOOGLE_PRIVATE_KEY` (giữ nguyên cả `-----BEGIN PRIVATE KEY-----`)

#### Bước 3 — Share Spreadsheet cho Service Account

1. Mở Spreadsheet vừa tạo
2. Bấm **Share** (góc trên phải)
3. Dán email Service Account (`xxx@project.iam.gserviceaccount.com`)
4. Chọn quyền **Editor** → **Send**

> ⚠️ **Lưu ý `GOOGLE_PRIVATE_KEY` trong `.env.local`:**  
> Trong file JSON, private key có dạng nhiều dòng. Khi dán vào `.env.local`, giữ nguyên `\n` (không cần thay thế thủ công):
> ```
> GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEv...\n-----END PRIVATE KEY-----\n"
> ```

---

### 2. Google Maps Place ID — `NEXT_PUBLIC_GOOGLE_PLACE_ID`

#### Cách 1 — Dùng tool của Google (nhanh nhất)

1. Truy cập: [Place ID Finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder)
2. Tìm tên nhà hàng trên bản đồ
3. Click vào nhà hàng → Place ID hiện ra bên dưới (dạng `ChIJxxxxxxxxxxxxxxxx`)
4. Dán vào `NEXT_PUBLIC_GOOGLE_PLACE_ID`

#### Cách 2 — Từ Google Maps

1. Tìm nhà hàng trên [maps.google.com](https://maps.google.com)
2. Click vào nhà hàng → xem URL:
   ```
   https://www.google.com/maps/place/.../@.../data=...!1s >>>PLACE_ID_Ở_ĐÂY<<<
   ```

> Link review sẽ có dạng:  
> `https://search.google.com/local/writereview?placeid=ChIJxxxxxxxxxxxxxxxx`

---

### 3. Facebook Page — `NEXT_PUBLIC_FACEBOOK_PAGE`

Chỉ cần **tên page** (username) trong URL Facebook:

```
https://www.facebook.com/ >>>TÊN_PAGE_Ở_ĐÂY<<<
```

**Ví dụ:**  
URL page: `https://www.facebook.com/monrestaurantparis`  
→ `NEXT_PUBLIC_FACEBOOK_PAGE=monrestaurantparis`

> Khách sẽ được dẫn đến: `https://www.facebook.com/monrestaurantparis/reviews`  
> ⚠️ Page cần bật tab **Reviews** trong cài đặt Page.

**Bật tab Reviews trên Facebook Page:**
1. Vào Page → **Settings** → **Templates and Tabs**
2. Tìm tab **Reviews** → bật **ON**

---

### 4. Instagram — `NEXT_PUBLIC_INSTAGRAM_PAGE`

Chỉ cần **username** Instagram (không có dấu `@`):

```
https://www.instagram.com/ >>>USERNAME_Ở_ĐÂY<<<
```

**Ví dụ:**  
Profile: `https://www.instagram.com/monrestaurant`  
→ `NEXT_PUBLIC_INSTAGRAM_PAGE=monrestaurant`

> Lưu ý: Instagram không có tính năng review trực tiếp. Khách sẽ được dẫn đến trang profile để comment/tag nhà hàng.

---

## File `.env.local` hoàn chỉnh (ví dụ)

```env
GOOGLE_SHEET_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms
GOOGLE_SERVICE_ACCOUNT_EMAIL=yuta-avis@my-project-123.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9...\n-----END PRIVATE KEY-----\n"

NEXT_PUBLIC_GOOGLE_PLACE_ID=ChIJN1t_tDeuEmsRUsoyG83frY4
NEXT_PUBLIC_FACEBOOK_PAGE=monrestaurantparis
NEXT_PUBLIC_INSTAGRAM_PAGE=monrestaurant
NEXT_PUBLIC_RESTAURANT_NAME=Le Petit Bistro
```

---

## Deploy lên Vercel

1. Push code lên GitHub
2. Import repo tại [vercel.com/new](https://vercel.com/new)
3. Vào **Settings** → **Environment Variables** → thêm tất cả biến trong `.env.local`
4. **Deploy**

> ⚠️ Biến `GOOGLE_PRIVATE_KEY` trên Vercel: dán nguyên giá trị với `\n`, Vercel tự xử lý đúng.

---

## Cấu trúc project

```
yuta-avis/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Trang form review
│   ├── globals.css
│   ├── api/submit-review/
│   │   └── route.ts            # POST API → Google Sheets
│   └── thank-you/
│       └── page.tsx            # Trang cảm ơn + copy + redirect
├── components/
│   ├── ReviewForm.tsx          # Form đầy đủ
│   └── StarRating.tsx          # Component chọn sao
├── lib/
│   └── googleSheets.ts         # Google Sheets API client
├── .env.example                # Mẫu biến môi trường
└── .env.local                  # ← Tạo file này, KHÔNG commit lên git
```
