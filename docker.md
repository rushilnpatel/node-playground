# Docker List of commands

## Commands

- docker build .
    - To tag an Image to provide memorable name
        - docker build -t [name-of-image] . 
    - To Rename Tag 
        - docker image tag [old-tag-name] [new-tag-name]
    - Publishing an Image 
        - docker push [docker_username]/[image-name]
    - To view List of Available Images
        - docker image ls

## Container

        - docker run -p 3000:3000 --name node-app node-app-image

## Docker Volume
    - bash-3.2$ docker run -v pathtofolderlocation:pathtofoldercontainer -p 3000:3000 --name node-app node-app-image

    <!-- Automatically Sync the docker files -->
    -  docker run -v $(pwd):/app -p 3000:3000 --name node-app node-app-image
    
    <!-- Do not Sync the node_modules -->
    - docker run -v $(pwd):/app -v /app/node_modules -p 3000:3000 -d --name node-app node-app-image

    <!-- When any file updates in Remote, do not sync back to local with readonly  -->
    - docker run -v $(pwd):/app:ro -v /app/node_modules -p 3000:3000 -d --name node-app node-app-image

## Docker Env var
    - docker run --env-file=./.env -v $(pwd):/app:ro -v /app/node_modules -p 3000:4000 -d --name node-app node-app-image


## Print Env Var
    - printenv

## List of container running
    - docker ps

- docker volume ls //list of docker volume
- docker volume prune // remove unncessary volumes
- docker rm [name-of-container] -f // to forcefully remove
- docker rm node-app -fv // -v to remove volume as well

## Docker compose

- docker-compose up -d
- docker-compose down -v //down with volumised
- docker-compose up -d --build