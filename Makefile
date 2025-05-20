deploy:
	  #yarn build
	  rsync -avhzL --delete \
           --exclude node_modules \
            --exclude .husky \
            --exclude .idea \
            --exclude .vscode \
            --exclude .git \
            --exclude out \
             --exclude .next \
        . sotatek@172.16.1.12:toomics/r2e-user-fe

build:
	git checkout develop
	git pull
	yarn build
	pm2 restart 1