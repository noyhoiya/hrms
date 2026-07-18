import net from 'net';

class PortService {
  findAvailablePort(port: number, callback: (err: Error | null, port?: number) => void): void {
    const server = net.createServer();

    server.once('error', (err: Error) => {
      if ((err as any).code === 'EADDRINUSE') {
        this.findAvailablePort(port + 1, callback); 
      } else {
        callback(err);
      }
    });

    server.once('listening', () => {
      server.close(() => callback(null, port));
    });

    server.listen(port);
  }
}

export default PortService;

