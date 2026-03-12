# 1. Giới thiệu chung về Playwright
- Là 1 framework
- Tiền thân là Puppeteer, được Microsoft tài trợ và phát triển lên
- Ra đời 31/01/2020

# 2. NVM
- **NVM**: Node Version Manager dùng để quản lý các phiên bản Nodejs
- **Nodejs**: Công cụ để chạy code

# 3. Kết nối với Github qua SSH key
## Lệnh tạo ssh keys:
```ssh-keygen -t rsa -b 4096 -C "yourmail@example.com"```
## Lệnh lấy nội dung ssh key:
```cat ~/.ssh/id~rsa.pub```

# 4. Khởi tạo Playwright
## Câu lệnh khởi tạo
```npm init playwright@latest```

## Cài đặt extension Playwright Test for VSCode để chạy test

# 5. Làm quen một vài câu lệnh git
```javascript
//config user name và email global
git config --global user.name "your_name"
git config --global user.email "your_mail@example.com"

//khởi tạo repo local
git init

//liên kết với repo remote
git remote add origin <<ssh_link>>

//add file vào staging
git add .

//commit 
git commit -m"message"

//push
git push origin main
```



