/* ==============================================
   🚀 SERVIDOR IRKURT - VERSÃO ALPHA
   💜 DESENVOLVIDO POR: zyon.dev
   🔗 ACESSE: SEU LINK AQUI
   ============================================== */

const http = require('http');
const fs = require('fs');
const path = require('path');

const porta = process.env.PORT || 3000;


const servidor = http.createServer((req, res) => {
    // Define arquivo principal
    let caminho = req.url === '/' ? '/index.html' : req.url;
    
    // Extensão do arquivo para saber qual tipo é
    let ext = path.extname(caminho);
    let tipo = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'text/javascript',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.gif': 'image/gif'
    }[ext] || 'text/plain';

    // Ler e enviar arquivo
    fs.readFile(__dirname + caminho, (erro, conteudo) => {
        if (erro) {
            res.writeHead(404, {'Content-Type': 'text/html'});
            res.end(`<h1>❌ Página não encontrada</h1><p>Irkurt Alpha - Desenvolvido por zyon.dev</p>`);
        } else {
            res.writeHead(200, {'Content-Type': tipo});
            res.end(conteudo);
        }
    });
});

servidor.listen(porta, () => {
    console.log(`
    ==================================================
    🧡 IRKURT - VERSÃO ALPHA 🧡
    💜 DESENVOLVIDO POR: ZYON.DEV 💜
    🚀 Servidor rodando em: http://localhost:${porta}
    🌐 Para acesso público, use o comando: lt --port ${porta}
    ==================================================
    `);
});

