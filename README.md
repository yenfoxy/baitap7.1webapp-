# Bài tập 7.1 – Stack Navigation + Validation Số Điện Thoại

## Giới thiệu

Ứng dụng được xây dựng bằng **React Native** sử dụng thư viện **React Navigation** để thực hiện chuyển màn hình.

Chức năng chính:

* Nhập số điện thoại
* Kiểm tra tính hợp lệ của số điện thoại
* Nếu hợp lệ → chuyển sang **HomeScreen**
* Nếu không hợp lệ → hiển thị thông báo lỗi

---

# Công nghệ sử dụng

* React Native
* Expo
* React Navigation (Stack Navigation)

---

# Cài đặt môi trường

Cần cài đặt trước:

* NodeJS
* npm hoặc yarn
* Expo CLI
* Ứng dụng **Expo Go** trên điện thoại (Android/iOS)

---

# Cách chạy chương trình

## 1. Giải nén project

Giải nén file zip và mở thư mục project.

## 2. Cài đặt thư viện

Mở Terminal trong thư mục project và chạy:

```bash
npm install
```

## 3. Chạy ứng dụng

```bash
npx expo start
```

## 4. Chạy trên điện thoại

1. Cài ứng dụng **Expo Go** trên điện thoại.
2. Mở Expo Go.
3. Quét **QR Code** hiển thị trên terminal hoặc trình duyệt.
4. Ứng dụng sẽ chạy trên điện thoại.

---

# Luồng hoạt động của ứng dụng

1. Người dùng nhập số điện thoại.
2. Hệ thống kiểm tra định dạng số điện thoại.
3. Nếu số điện thoại hợp lệ → chuyển sang **Home Screen**.
4. Nếu không hợp lệ → hiển thị thông báo lỗi.

---

# Cấu trúc thư mục

```
project
│
├── App.js
├── package.json
└── screens
    ├── PhoneScreen.js
    └── HomeScreen.js
```

---

# Người thực hiện

Nguyễn Xuân Hải Yên - 22810310434 - D18CNPM5 
