# pjnjohn.github.io

Trang giới thiệu cá nhân: sản phẩm (Bé Học Vui, HomeGuard, Local Privacy Redactor), giải pháp cho doanh nghiệp, mẫu gửi yêu cầu.
HTML/CSS/JS tĩnh, không cần build. Địa chỉ: https://pjnjohn.github.io/

| File | Nội dung |
|---|---|
| `index.html` | Nội dung tiếng Việt. Mỗi đoạn chữ có `data-i18n="khoá"` |
| `site.js` | Bản tiếng Anh (`EN`, cùng khoá), nút VI/EN, sáng/tối, thống kê, mẫu gửi yêu cầu |
| `style.css` | Giao diện. Màu sáng ở `:root`, màu tối ở `:root[data-theme="dark"]` |
| `img/og.jpg` | Ảnh hiện khi dán link vào Zalo/Facebook |
| `phan-mem-benh-vien/` | Bản demo giao diện phần mềm bệnh viện, dữ liệu bịa. Không sửa tay: chạy `npm run demo:public` ở kho Hospital_UI rồi chép `artifacts/demo-public` sang |
| `brand/` | Ảnh đại diện (mẫu C dùng chính), ảnh bìa YouTube |
| `sitemap.xml`, `robots.txt` | Cho Google |

## Sửa thường gặp
- **Sửa hoặc thêm chữ:** sửa tiếng Việt trong `index.html`, rồi sửa dòng cùng khoá trong `EN` ở `site.js`.
- **Thêm sản phẩm mới:** chép một khối `<article class="product">` trong `index.html`, thêm khoá tiếng Anh.
- **Đổi số Zalo:** tìm `0344619933` trong `index.html` và `site.js`.
- **Link mở thẳng tiếng Anh:** `https://pjnjohn.github.io/?lang=en`

## Thống kê
GoatCounter https://trungnguyen.goatcounter.com (dùng chung với app Bé Học Vui). Lượt của trang này bắt đầu bằng `site/`:
- `site/vi`, `site/en`: lượt xem trang (kèm nguồn giới thiệu)
- `site/click/...`: bấm nút (bhv-play, hg-site, youtube, tiktok, zalo-float, form-send…)
- Gắn nguồn vào link để biết khách đến từ đâu: `https://pjnjohn.github.io/?ref=tiktok`, `?ref=youtube`
Không cookie, không gửi nội dung người dùng điền vào mẫu.
