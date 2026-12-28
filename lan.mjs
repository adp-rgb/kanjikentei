import http from 'node:http';
import net from 'node:net';
import {networkInterfaces} from 'node:os';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
export function privateIP(ip){return net.isIPv4(ip)&&(/^(10\.|192\.168\.)/.test(ip)||(/^172\./.test(ip)&&Number(ip.split('.')[1])>=16&&Number(ip.split('.')[1])<=31))}
export function allowed(ip,clients){return clients.includes(ip?.replace(/^::ffff:/,''))}
export function stage(html,host){if(!privateIP(host))throw Error('Private IPv4 required');return html.replaceAll('__KSH_LAN_HOST__',host)}
if(process.argv[1]===fileURLToPath(import.meta.url)){
const [host,...clients]=process.argv.slice(2);
if(!privateIP(host)||!clients.length||!clients.every(privateIP)||!Object.values(networkInterfaces()).flat().some(i=>i?.address===host))throw Error('Usage: npm run lan -- HOST_PRIVATE_IP CLIENT_PRIVATE_IP [MORE_CLIENT_IPS]');
const html=stage(readFileSync(new URL('./index.html',import.meta.url),'utf8'),host);
const servers=[];
const web=http.createServer((req,res)=>{if(!allowed(req.socket.remoteAddress,clients)||req.headers.host!==host+':8000'){res.writeHead(403);return res.end('Forbidden')};if(req.method!=='GET'||new URL(req.url,'http://localhost').pathname!=='/'){res.writeHead(404);return res.end()};res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(html)});servers.push([web,8000]);
for(const port of [9099,8080]){const server=net.createServer(socket=>{if(!allowed(socket.remoteAddress,clients))return socket.destroy();const upstream=net.connect(port,'127.0.0.1');socket.on('error',()=>upstream.destroy());upstream.on('error',()=>socket.destroy());socket.on('close',()=>upstream.destroy());upstream.on('close',()=>socket.destroy());socket.pipe(upstream).pipe(socket)});servers.push([server,port])}
for(const [server,port] of servers){server.on('error',e=>{console.error(e);process.exit(1)});server.listen(port,host,()=>console.log(`Staging ${host}:${port}`))}
console.log('Synthetic data only. Trusted isolated LAN only; HTTP is unencrypted. Emulator administrative APIs are reachable by allowlisted devices. Never port-forward.');
}
