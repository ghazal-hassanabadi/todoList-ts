# Todo با TypeScript

برنامه‌ی مدیریت کارها با TypeScript و بدون کتابخانه‌ی رابط کاربری (Vite فقط ابزار توسعه و ساخت است).

## ویژگی‌ها
- افزودن کار (بدون ورودی خالی)، علامت‌زدن و حذف
- فیلتر همه / باقی‌مانده / انجام‌شده و شمارنده
- ذخیره در localStorage با کلید `todos-v1` و مقاومت در برابر داده‌ی خراب

## اجرا
```bash
npm install
npm run dev
npm run build
```

## ساختار
- `src/types.ts` مدل داده
- `src/todos.ts` توابع خالص
- `src/storage.ts` خواندن و ذخیره
- `src/render.ts` ساخت رابط
- `src/main.ts` رویدادها