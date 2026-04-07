---
tags:
  - devops
title: Docker
---
# Table of Contents
1. [[Docker#Docker Basics | Docker Basics]]
	1. [[Docker#What is docker|What is docker]]
	2. [[Docker#Docker VS VM(Hypervisor)|Docker VS VM(Hypervisor)]]
	3. [[Docker#Docker Engine [A Container Runtime | Docker Engine]]
	4. [[Docker#Containers| Containers]]
	5. [[Docker#Images|Images]]
	6. 
2. [[Docker#Docker Commands| Docker Commands]]
	1. [[Docker#Frequently Used Commands|Frequently Used Commands]]
	2. [[Docker#**docker container run OR **docker run**|docker run]]
	3. [[Docker#docker build|docker build ]]
	4. [[Docker#docker exec|docker exec]]
3. [[Docker#Dockerfile|Dockerfile]]
4. [[Docker#Docker Networking|Docker Networking ]]
5. [[Docker#Docker Security | Docker Security]]
6. [[Docker#Docker Peculiarities |Docker Peculiarities ]]
# Docker Basics

## What is docker:
Docker is a containerization tool. It allows you to run containers with the same base kernel. Like example: running a ubuntu, fedora, centos on a ubuntu(docker on ubuntu)
**TLDR; 
1. **Docker is a set of tools to deliver software in containers.**
2. **Containers are packages of software.****
![[Pasted image 20250826125024.png]]

## Docker VS VM(Hypervisor):
![[Pasted image 20250821125429.png]]

Hypervisor makes separate os kernels for each VM it initiates however for the docker containers the base os kernel is the same.
HY can run windows and linux(there is no os beneath HY)
However, a docker on linux can run linux based images, similarly a docker on windows can run win based containers.

## Docker Engine \[A Container Runtime]:
## Containers
Containers are instances of docker images, they isolated environments. 
**Key Characteristic of Container: They are isolated, you may use docker tools to interact with them.**
## Images:
Docker Images is like the blueprint of containers.
This image file is built from an instructional file named Dockerfile that is parsed when you run docker image build.

Dockerfile is a file that is by default called Dockerfile, that looks something like this.
**Dockerfile -> Image -> Container**
### Tags
Images can be tagged to save different versions of the same image. You define an image's tag by adding :\<tag> after the image's name.
#### Tagging Images Locally
Syntax: **docker tag** <u>image_name:tag</u> <u>new_image_name:new_tag</u>
# Docker Commands
## Frequently Used Commands

| command                             | explain                                 | shorthand       |
| ----------------------------------- | --------------------------------------- | --------------- |
| `docker image ls` \[-a]             | Lists all images                        | `docker images` |
| `docker image rm <image>`           | Removes an image                        | `docker rmi`    |
| `docker image pull <image>`         | Pulls image from a docker registry      | `docker pull`   |
| `docker container run <image>`      | Runs a container from an image          | `docker run`    |
| `docker container rm <container>`   | Removes a container                     | `docker rm`     |
| `docker container stop <container>` | Stops a container                       | `docker stop`   |
| `docker container exec <container>` | Executes a command inside the container | `docker exec`   |
## Container
### docker run 
Build and run a new container with the specified instructions,
#### Flags:
1. -a, --attach=[]
	Attach to STDIN, STDOUT or STDERR.
	Default(in foreground mode, without -d), docker run can start the process in the container and **attach the console to the process's standard input, output, and stan-dard error**.
2. -d, --detach=<u>true/false</u> 
	Detached mode: run the container in the **background** and print the new container ID. The default is false.
	You can reattach to a detached container with 'docker attach'.
3. -t, --tty=true|false
	Allocate a pseudo-TTY. The default is false.
	When set to true Docker can allocate a pseudo-tty and attach to the standard input of any container. This can be used, for example, to run a throwaway interactive shell.
	The -t option is incompatible with a redirection of the docker client standard input.
4. i, --interactive=true|false
	Keep STDIN open even if not attached. The default is false.
	When set to true, keep stdin open even if not attached.
5. --rm true|false
	Automatically remove the container when it exits. The default is false.
	--rm flag can work together with -d, and auto-removal will be done on daemon side. Note that it's incompatible with any restart policy other than none.

### docker exec
docker exec \[-deituw] <u>command</u>
Execute command in a running container, pipes the command into the container's STDIN.

### docker commit
Syntax: **docker commit <u>CONTAINER_REFERENCE</u>** <u>NEW_CONTAINER_NAME:TAG</u>

Allows you to commit and build another layer on an existing container, this is similar to build it just build another layer to the existing(running) container.
### docker cp
Allows to copy items from the host machine to container or visa-versa.
Syntax: docker cp 
## Image

### docker build
==Syntax: **docker build [Options] <u>PATH</u> <u>CONTEXT</u>**==
Builds an image from a docker file, this packages and bundles your code and then ship it anywhere.
Here's the main functionalities of docker build:
1. Package software
2. Multi-stage build: save space(minimal dependencies) & time(multilayered)
3. Build Drivers: Configure where & how build runs.
4. Export Artifacts
#### Options
1. -t: Names and tags the image, eg: docker build . -t image_name:tag_name; tag name is optional, defaults to 'latest'.
2. 


**docker image ls**
**docker container ls \[-a]** OR **docker ps**
 **docker container rm** <u>Container ID</u> ...

# Dockerfile

==<u>You can build images from dockerfile using [[Docker#docker build | docker build]]</u>==
## Basic Structure of Dockerfile
	FROM <u>base image</u>
	WORKDIR <u>default working dir</u>
	COPY <u>list of files to copy</u>
	RUN <u>Run any additional command (This is run while building)</u>
	CMD <u>Command to run in WORKDIR after the build</u>


# Docker Volumes (-v)
Ex (map local PWD to mydir/ in docker container yt-dl): docker run -v "$(pwd):/mydir" yt-dl

A Docker volume is essentially a **shared directory or file between the host machine and the container.** When a program running inside the container modifies a file within this volume, the changes are preserved even after the container is shut down, as the file resides on the host machine. Additionally, volumes facilitate file sharing between containers, enabling programs to access and load updated files seamlessly.
Note also that -v creates a directory if the file does not exist.
# Docker Networking 
## Bind ports
It is possible to map your host machine port to a container port. 
Opening a connection from the outside world to a Docker container happens in two steps:
1. Exposing port
2. Publishing port

Exposing a container port means telling Docker that the container listens to a certain port

Publishing a port means that Docker will map host ports to the container ports.

To expose a port, add the line **EXPOSE \<port> in your Dockerfile**

To publish a port, run the container with **-p \<host-port>:\<container-port>**

If you leave out the host port and only specify the container port, Docker will automatically choose a free port as the host port:

We could also limit connections to a certain protocol only, e.g. UDP by adding the protocol at the end: **EXPOSE \<port>/udp and -p \<host-port>:​**

# Docker Security
# Docker Peculiarities
## Entrypoint VS CMD
ENTRYPOINT vs CMD can be confusing - in a properly set up image, the command represents an argument list for the entrypoint. By default, the entrypoint in Docker is set as **/bin/sh -c** and this is passed if no entrypoint is set. This is why giving the path to a script file as CMD works: you're giving the file as a parameter to /bin/sh -c, which in turn runs it as a script file in-place of the CMD given in Dockerfile.
If a Dockerfile has both ENTRYPOINT & CMD, then docker by default pipes the CMD as argument for ENTRYPOINT.
Ex:
	# The entrypoint below is to run the **ls command** 
	ENTRYPOINT \["/usr/local/bin/ls"]
	# The CMD will be passed to entrypoint as argument
	CMD: /home/host/test_dir/

	Following will be the final execution:
	usr/local/bin/ls /home/host/test_dir/

There are two ways to set the ENTRYPOINT and CMD: **exec form and shell form**. We've been using the **exec form where the command itself is executed**. In shell form the command that is **executed is wrapped with /bin/sh -c** - it's useful when you need to evaluate environment variables in the command like $MYSQL_PASSWORD or similar.

In the **shell form,** the command is provided as a **string without brackets.** In the exec form the **command and its arguments are provided as a list (with brackets)**, see the table below:

| Dockerfile                                             | Resulting command                                |
| ------------------------------------------------------ | ------------------------------------------------ |
| ENTRYPOINT /bin/ping -c 3<br>CMD localhost             | /bin/sh -c '/bin/ping -c 3' /bin/sh -c localhost |
| ENTRYPOINT ["/bin/ping","-c","3"]<br>CMD localhost     | /bin/ping -c 3 /bin/sh -c localhost              |
| ENTRYPOINT /bin/ping -c 3<br>CMD ["localhost"]         | /bin/sh -c '/bin/ping -c 3' localhost            |
| ENTRYPOINT ["/bin/ping","-c","3"]<br>CMD ["localhost"] | /bin/ping -c 3 localhost                         |
