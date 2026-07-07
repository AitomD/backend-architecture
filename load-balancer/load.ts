

type Server = {
  id: number;
  url: string;
};

export class LoadBalancer {
  private servers: Server[];
  private current = 0;

  constructor(servers: Server[]) {
    this.servers = servers;
  }

  public nextServer(): Server {
    const server = this.servers[this.current];

    this.current = (this.current + 1) % this.servers.length;

    return server;
  }
}
// Apenas para exemplo, geralmente é feito por NGINX,AWS e etc.

// Load balancer é distribuir os usuários por vários servidores de uma mesma aplicação.
// Evitando congestionamento de servidor e travamento por requisições simultâneas em excesso
// pool conection e load balancer trabalham em conjunto dividindo funções, um cuida do banco e outro do servidor (possível analogia)
// se um app tem 3 servidores (load balancer) e cada um tem 1 API e cada API tem uma pool conection >
// que suporta 10 conexões, tudo foi divido para entre si.