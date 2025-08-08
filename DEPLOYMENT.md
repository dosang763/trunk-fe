# Hướng dẫn Deploy

## Môi trường

| Môi trường | Port | File env | Thư mục trên server |
|------------|------|----------|---------------------|
| Dev | 3030 | .env.dev | /home/sotatek/trunk/fe-user/ |
| Staging | 3031 | .env.stg | /home/sotatek/trunk/fe-user-stg/ |
| Production | 3032 | .env.prod | /home/sotatek/trunk/fe-user-prod/ |

## Deploy

### 1. Development
```bash
make deploy
```

### 2. Staging
```bash
make deploy-stg
```

### 3. Production
```bash
make deploy-prod
```

## Lưu ý
- Server: 211.110.64.88
- User SSH: sotatek
- Các file được loại trừ khi deploy: .git, .vscode, .idea, .env, node_modules, .next
- Docker sẽ tự động build và restart container sau khi deploy