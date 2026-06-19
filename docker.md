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

# Container

        - docker run -p 3000:3000 --name node-app node-app-image