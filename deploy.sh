#!/bin/bash

# Thông tin server
SERVER_USER="sotatek"
SERVER_IP="211.110.64.88"
SERVER_PORT="22"
REMOTE_DIR="/home/sotatek/trunk/fe-user"

# Tên file nén
ARCHIVE_NAME="deploy.tar.gz"

echo "🔄 Đang tạo file nén: $ARCHIVE_NAME ..."

# Bước 1: Nén toàn bộ thư mục (loại trừ các thư mục không cần thiết)
tar --exclude='.git' \
    --exclude='.vscode' \
    --exclude='.idea' \
    --exclude='.env' \
    --exclude='node_modules' \
    --exclude='.next' \
    -czf "$ARCHIVE_NAME" .

if [ $? -ne 0 ]; then
    echo "❌ Lỗi khi tạo file nén."
    exit 1
fi

echo "✅ Đã tạo file nén: $ARCHIVE_NAME"

# Bước 2: Copy file nén lên server bằng scp
echo "🚀 Đang upload $ARCHIVE_NAME lên server..."
scp -P "$SERVER_PORT" "$ARCHIVE_NAME" "$SERVER_USER@$SERVER_IP:$REMOTE_DIR/"

if [ $? -ne 0 ]; then
    echo "❌ Upload thất bại."
    exit 1
fi

echo "✅ Upload thành công."

# Bước 3: SSH sang server để giải nén và khởi chạy Docker Compose
echo "🔧 Đang giải nén và triển khai trên server..."
ssh -p "$SERVER_PORT" "$SERVER_USER@$SERVER_IP" << EOF
    cd "$REMOTE_DIR" || exit 1
    # Xóa thư mục cũ nếu cần (cẩn thận với rm -rf *)
    # echo "🧹 Đang dọn thư mục cũ..."
    # rm -rf * 

    echo "📦 Giải nén file $ARCHIVE_NAME..."
    tar -xzf "$ARCHIVE_NAME"

    echo "🐳 Khởi chạy Docker Compose..."
    docker compose up --build -d

    echo "✅ Triển khai hoàn tất."
EOF

echo "🏁 Quá trình deploy hoàn tất."
