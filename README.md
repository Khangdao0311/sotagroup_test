# SOTA Group TEST

Dự án full-stack sử dụng **Docker Compose**, bao gồm Frontend, Backend và MongoDB.  
Chỉ cần **1 lệnh duy nhất** để chạy toàn bộ hệ thống.

---

## Thành phần hệ thống

- **Frontend**: Next.js
  - Port: `3000`

- **Backend**: Express.js
  - Port: `8000`

- **Database**: MongoDB
  - Port: `27018`

---

## Yêu cầu môi trường

- Cài đặt [Docker Desktop](https://www.docker.com/products/docker-desktop)

---

## Cách chạy dự án

Tại thư mục gốc (chứa file `docker-compose.yml`), chạy:

```bash
docker-compose up --build
```

---

## 🌐 Truy cập ứng dụng

- Frontend:  
  http://localhost:3000

---

## 🐳 Các lệnh Docker hữu ích

```bash
docker-compose down        # Dừng toàn bộ container
docker-compose down -v     # Dừng và xóa volume (reset dữ liệu MongoDB)
docker-compose logs -f     # Xem log realtime
```

## 🐳 Github

- [github.com/Khangdao0311/sotagroup_test](https://github.com/Khangdao0311/sotagroup_test)
