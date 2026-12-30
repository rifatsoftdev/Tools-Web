rm -rf dist

npm run build

scp -i $HOME/aws-vps-key.pem -r dist/* ubuntu@3.224.199.228:/var/www/tools.dting.online/

ssh -i $HOME/aws-vps-key.pem ubuntu@3.224.199.228 "sudo systemctl restart nginx"