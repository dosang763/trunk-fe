# Hướng dẫn Deploy

## Môi trường

| Môi trường | Port | File env | Thư mục trên server | Branch yêu cầu |
|------------|------|----------|---------------------|----------------|
| Dev | 3030 | .env.dev | /home/sotatek/trunk/fe-user/ | develop |
| Staging | 3031 | .env.stg | /home/sotatek/trunk/fe-user-stg/ | staging |
| Production | 3032 | .env.prod | /home/sotatek/trunk/fe-user-prod/ | main |

## Thông tin Server
- **Server IP**: 211.110.64.88
- **User SSH**: sotatek
- **Port SSH**: 22

## Chi tiết từng bước Deploy

### 1. Deploy môi trường Development

#### Bước 1: Kiểm tra branch hiện tại
```bash
git branch --show-current
```
Đảm bảo bạn đang ở branch `develop`. Nếu không, checkout sang branch develop:
```bash
git checkout develop
```

#### Bước 2: Pull code mới nhất
```bash
git pull origin develop
```

#### Bước 3: Kiểm tra file .env.dev
Đảm bảo file `.env.dev` trên server đã được cấu hình đúng với các biến môi trường cần thiết.

#### Bước 4: Thực hiện deploy
```bash
make deploy
```

Lệnh này sẽ tự động:
- Kiểm tra xem bạn có đang ở branch `develop` không
- Pull code mới nhất từ origin/develop
- Rsync code lên server (loại trừ .git, .vscode, .idea, .env, .env.stg, .env.prod, node_modules, .next)
- SSH vào server và chạy docker compose để build và restart container

#### Bước 5: Kiểm tra kết quả
Truy cập vào `http://211.110.64.88:3030` để kiểm tra ứng dụng đã chạy thành công.

### 2. Deploy môi trường Staging

#### Bước 1: Kiểm tra branch hiện tại
```bash
git branch --show-current
```
Đảm bảo bạn đang ở branch `staging`. Nếu không, checkout sang branch staging:
```bash
git checkout staging
```

#### Bước 2: Merge code từ develop (nếu cần)
```bash
git merge develop
git push origin staging
```

#### Bước 3: Pull code mới nhất
```bash
git pull origin staging
```

#### Bước 4: Kiểm tra file .env.stg
Đảm bảo file `.env.stg` trên server đã được cấu hình đúng.

#### Bước 5: Thực hiện deploy
```bash
make deploy-stg
```

Lệnh này sẽ tự động:
- Kiểm tra xem bạn có đang ở branch `staging` không
- Pull code mới nhất từ origin/staging
- Rsync code lên thư mục staging trên server (loại trừ .git, .vscode, .idea, .env, .env.stg, .env.prod, node_modules, .next)
- Chạy docker compose với file `docker-compose-stg.yaml`

#### Bước 6: Kiểm tra kết quả
Truy cập vào `http://211.110.64.88:3031` để kiểm tra ứng dụng staging.

### 3. Deploy môi trường Production

#### Bước 1: Kiểm tra branch hiện tại
```bash
git branch --show-current
```
Đảm bảo bạn đang ở branch `main`. Nếu không, checkout sang branch main:
```bash
git checkout main
```

#### Bước 2: Merge code từ staging (sau khi đã test kỹ)
```bash
git merge staging
git push origin main
```

#### Bước 3: Pull code mới nhất
```bash
git pull origin main
```

#### Bước 4: Kiểm tra file .env.prod
Đảm bảo file `.env.prod` trên server đã được cấu hình đúng và an toàn.

#### Bước 5: Thực hiện deploy
```bash
make deploy-prod
```

Lệnh này sẽ tự động:
- Kiểm tra xem bạn có đang ở branch `main` không
- Pull code mới nhất từ origin/main
- Rsync code lên thư mục production trên server (loại trừ .git, .vscode, .idea, .env, .env.stg, .env.prod, node_modules, .next)
- Chạy docker compose với file `docker-compose-prod.yaml`

#### Bước 6: Kiểm tra kết quả
Truy cập vào `http://211.110.64.88:3032` để kiểm tra ứng dụng production.

## Xử lý lỗi thường gặp

### Lỗi: Deploy không được phép từ branch hiện tại
```
❌ Error: Deploy [env] chỉ được phép từ nhánh [required_branch].
```
**Giải pháp**: Checkout sang đúng branch được yêu cầu:
```bash
git checkout [required_branch]
git pull origin [required_branch]
```

### Lỗi: Container không start được
**Kiểm tra logs**:
```bash
ssh sotatek@211.110.64.88
cd /home/sotatek/trunk/fe-user/  # hoặc fe-user-stg, fe-user-prod
docker compose logs -f
```

### Lỗi: Port đã được sử dụng
**Kiểm tra process đang sử dụng port**:
```bash
ssh sotatek@211.110.64.88
sudo lsof -i:3030  # hoặc 3031, 3032
```

## Build local với Docker

Để test Docker build trên máy local:
```bash
make build
```
Lệnh này sẽ:
- Pull code mới nhất
- Build Docker image
- Start container ở chế độ detached

## Rollback

Nếu cần rollback về version trước:

### 1. Rollback code
```bash
git log --oneline -10  # Xem 10 commit gần nhất
git checkout [commit_hash]  # Checkout về commit cụ thể
```

### 2. Deploy lại
```bash
make deploy  # hoặc deploy-stg, deploy-prod
```

## Monitoring

### Kiểm tra trạng thái container
```bash
ssh sotatek@211.110.64.88
docker ps  # Xem các container đang chạy
docker compose -f [docker-compose-file] ps  # Xem trạng thái service
```

### Xem logs real-time
```bash
ssh sotatek@211.110.64.88
cd [project_directory]
docker compose logs -f --tail=100
```

## Lưu ý quan trọng

1. **Luôn test trên môi trường Dev trước**: Deploy Dev → Test → Deploy Staging → Test → Deploy Production
2. **Backup database trước khi deploy Production**: Đặc biệt khi có migration
3. **Kiểm tra file .env**: Không commit file .env vào git, chỉ update trực tiếp trên server
4. **Branch protection**: Cân nhắc setup branch protection rules trên GitHub/GitLab
5. **Health check**: Sau khi deploy, luôn kiểm tra health endpoint và các chức năng chính
6. **Monitoring**: Setup monitoring tools để theo dõi performance và errors

## Danh sách file được loại trừ khi deploy

- `.git` - Thư mục git
- `.vscode` - Cấu hình VSCode
- `.idea` - Cấu hình IDE JetBrains
- `.env` - File environment variables local
- `.env.stg` - File environment variables staging (bảo mật)
- `.env.prod` - File environment variables production (bảo mật)
- `node_modules` - Dependencies (sẽ được install lại trên server)
- `.next` - Build cache của Next.js (sẽ được build lại trên server)

## Contact Support

Nếu gặp vấn đề khi deploy, liên hệ:
- DevOps Team
- Tech Lead