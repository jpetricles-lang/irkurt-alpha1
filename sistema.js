/* ==============================================
   🔥 IRKURT SISTEMA
   💜 CRIADO POR: zyon.dev
   ============================================== */

// Navegação
function irPara(pagina) {
    window.location.href = pagina;
}

// Salvar dados do usuário
function salvarUsuario(dados) {
    localStorage.setItem('usuario_irkurt', JSON.stringify(dados));
}

function carregarUsuario() {
    let dados = localStorage.getItem('usuario_irkurt');
    return dados ? JSON.parse(dados) : {nome: "Visitante", confiavel: true, legalidade: 5};
}

// Sistema de Temas
function mudarTema(cor) {
    document.documentElement.style.setProperty('--cor-principal', cor);
    localStorage.setItem('tema_irkurt', cor);
    alert("🎨 Tema alterado com sucesso!");
}

// Simulação de Login Google
function loginGoogle() {
    alert("🔄 Conectando...\n✅ Sucesso! Bem-vindo ao Irkurt, usuário Google!");
    irPara('index.html');
}

// Anúncios automáticos (seu lucro)
const anuncios = [
    {titulo: "Loja Amiga", texto: "Melhores preços em eletrônicos", img: "https://picsum.photos/id/1059/200/70"},
    {titulo: "Viagens Brasil", texto: "Conheça lugares incríveis", img: "https://picsum.photos/id/1036/200/70"},
    {titulo: "Cursos Rápidos", texto: "Aprenda uma profissão hoje", img: "https://picsum.photos/id/101/200/70"}
];

function carregarAnuncios() {
    let local = document.getElementById('area-anuncios');
    if(!local) return;
    anuncios.forEach(an => {
        local.innerHTML += `
        <div class="anuncio">
            <div class="anuncio-titulo">${an.titulo}</div>
            <div class="anuncio-img" style="background:url('${an.img}') center/cover"></div>
            <div class="anuncio-texto">${an.texto}</div>
        </div>
        `;
    });
}

// Carregar ao abrir
document.addEventListener('DOMContentLoaded', () => {
    carregarAnuncios();
    let usuario = carregarUsuario();
    console.log(`✅ Irkurt carregado | Usuário: ${usuario.nome} | Desenvolvido por zyon.dev`);
});

