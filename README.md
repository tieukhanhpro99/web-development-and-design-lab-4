# Lab 4 · React state, hooks & API integration

Ở thư mục Lab 4, chạy:

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in ra để vào trang danh sách bài.

| Phần | Trang |
| --- | --- |
| Exercise 1 · Like Button & Star Rating | `/exercise1/` |
| Exercise 2 · Interactive Todo List | `/exercise2/` |
| Exercise 3 · Persistent Todo List | `/exercise3/` |
| Exercise 4 · Random Advice Generator | `/exercise4/` |
| Guided project · Weather Lookup | `/weather/` |
| Homework 1 · Random Quote Generator | `/homework1/` |
| Homework 2 · GitHub Profile Lookup | `/homework2/` |

## Weather Lookup

Sao chép `.env.example` thành `.env`, điền API key từ [OpenWeatherMap](https://home.openweathermap.org/api_keys) vào `VITE_WEATHER_KEY`, rồi khởi động lại Vite. Vite đưa giá trị biến `VITE_` vào mã phía trình duyệt.

## Production build

Chạy `npm run build` để tạo thư mục `dist/`. Dùng `npm run preview` để xem bản build.

## GitHub Pages

Trang [Lab 4](https://tieukhanhpro99.github.io/web-development-and-design-lab-4/) được build từ nhánh `main`. Để dùng Weather Lookup với dữ liệu thật, chạy local và cấu hình `.env` như trên.
