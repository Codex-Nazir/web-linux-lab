FROM ubuntu

RUN apt update && apt install -y \
    nmap \
    net-tools \
    iputils-ping \
    curl \
    nano

CMD ["bash"]