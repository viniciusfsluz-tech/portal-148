/*
 * PORTAL DA 148 — configurações
 * Tudo que muda de uma turma para outra fica aqui.
 */

const config = {
    titulo: "Portal da 148",
    campus: "IFSP — Campus Cubatão",
    turma: "148",
    ano: 2026,
    professores: [
        { nome: "Nelson",  materia: "Programação", areas: ["geografia","portugues"], foto: "img/professores/nelson.png", texto: "Professor de PL1, LP1 e ALG" },
        { nome: "Augusto", materia: "Geografia",   areas: ["geografia"],             foto: "img/professores/augusto.png", texto: "Professor de Geografia" },
        { nome: "Fabiana", materia: "Português",   areas: ["portugues"],             foto: "img/professores/fabiana.png", texto: "Professora de Português" }
    ],
    // Vídeo da página inicial: null ou { tipo: "youtube", id: "CODIGO", titulo: "..." }
    videoInicio: null,

    // Liga/desliga a área de Língua Portuguesa em todo o portal
    portugues: true,
    geografia: true,

    // Link do portal publicado (usado no QR Code e no README)
    urlPublicada: "https://viniciusfsluz-tech.github.io/portal-148/",
    repositorioPortal: "https://github.com/viniciusfsluz-tech/portal-148"
};

/*
 * Um objeto por grupo produtor.
 *   nome:          nome do grupo (aparece nos cartões, na página Equipe e no filtro de Trabalhos)
 *   representante: quem fica na Equipe do Portal (um por grupo)
 *   papel:         o que o representante fez no portal (aparece na página Equipe; sem ele mostra "A definir")
 *   cor:           número da paleta de cores (1 a 8), diferente em cada grupo
 *   sites:         link do SITE PUBLICADO do grupo em cada matéria (GitHub Pages), não do repositório.
 *                  Use null onde o grupo não entregou site. O botão "Acessar site" abre esse link direto.
 */
const grupos = [
    {
        nome: "Royal Code",
        representante: "Vinícius Ferreira",
        papel: "Estrutura do site (HTML e JavaScript) e publicação no GitHub Pages",
        integrantes: ["Vinícius Ferreira", "Luis Gustavo", "Ruan Silva", "Gabriel Mariano"],
        areas: ["portugues", "geografia"],
        sites: {
            geografia: "https://viniciusfsluz-tech.github.io/conexao-terra/",
            portugues: "https://viniciusfsluz-tech.github.io/CadernoDeLetras/"
    },
    LinkGithub: {
        geografia: "https://github.com/viniciusfsluz-tech/conexao-terra",
        portugues: "https://github.com/viniciusfsluz-tech/CadernoDeLetras"
    },
        nomesSites: {
        geografia: "Conexão Terra",
        portugues: "Caderno de Letras"
    },
        cor: 1
    },

    {
        nome: "Instituto verdade digital",
        representante: "Lucas Antônio",
        papel: "Logotipos, troca de imagem entre os temas claro e escuro e fotos dos professores",
        integrantes: ["Lucas Antônio", "Cauan Victor", "Enzo Novais", "Enzo Ricci", "Miguel Godke Silva", "Ruan Ribeiro"],
        sites: {
            geografia: "https://cauanvictorcavalcanti-a11y.github.io/ecobyte/",
            portugues: "https://miguelgodke.github.io/SitePortugues",
        },
        LinkGithub: { geografia: "https://github.com/cauanvictorcavalcanti-a11y/ecobyte", portugues: "https://github.com/miguelgodke/SitePortugues" },
        nomesSites: {
        geografia: "EcoByte",
        portugues: "PenteFino"
    },
        cor: 2
    },
    {
        nome: "Os Bardenistas",
        representante: "Lavínnia",
        papel: "CSS e identidade visual: cores, fontes e ícone (favicon)",
        integrantes: ["Lavínnia", "Julia Sophia","Vitor","Kauã Hentique"],
        sites: { geografia: "https://lavinniawboliveira-coder.github.io/Ecosofia---OsBaderneiros/", portugues: "https://lavinniawboliveira-coder.github.io/Flanerie-OsBaderneiros/" },
        LinkGithub: { geografia: "https://github.com/lavinniawboliveira-coder/Ecosofia---OsBaderneiros", portugues: "https://github.com/lavinniawboliveira-coder/Flanerie-OsBaderneiros" },
        nomesSites: {
        geografia: "ecosofia",
        portugues: "Flânerie"
    },
        cor: 3
    },
    {
        nome:"El Machos",
        representante: "Kauã Hideyuki",
        integrantes: ["Arthur Seiji", "Luis Carlos", "Davi Silva", "Kauã Hideyuki"],
        sites: { geografia: "https://arthurshibukawa-sudo.github.io/Trabalho_4BIM_Geografia/" , portugues: "https://arthurshibukawa-sudo.github.io/trabalho_4BIM_portugues/" },
        LinkGithub: { geografia: "https://github.com/arthurshibukawa-sudo/Trabalho_4BIM_Geografia", portugues: "https://github.com/arthurshibukawa-sudo/trabalho_4BIM_portugues" },
        nomesSites: {
        geografia: "MinerTech",
        portugues: "Límpidamente"
    },
        cor: 4
    },

    {
        nome: "Blue Flow",
        sala: "148",
        representante: "Geovanna Vital",
        papel: "Carrossel de fotos e vídeo da página inicial",
        integrantes: ["Geovanna Vital", "Maria Eduarda Lira", "Rhuan Fonseca", "Marina Matos", "Giovanna Fernandes", "Luis Felipe"],
        areas: ["portugues", "geografia"],  
        sites: {
            geografia: "https://geovanna2403.github.io/OConsumoDeAguaDaIntelig-nciaArtificial/",
            portugues: "https://geovanna2403.github.io/Trabalho_Portugues/"
        },
        LinkGithub: { geografia: "https://github.com/geovanna2403/OConsumoDeAguaDaIntelig-nciaArtificial.git", portugues:"https://github.com/geovanna2403/OConsumoDeAguaDaIntelig-nciaArtificial.git"},
        nomesSites: {
        geografia: "consumo de água da IA",
        portugues: "trabalho de português"
    },
        cor:5  
    },
    {
        nome: " Um passo abaixo - Uma incrível potência ou uma possível venda?",
        representante: "Nicole",
        papel: "Ideias de paleta de cores e ajustes de cor do portal",
        integrantes: ["Nicole","Miuke","Marcelo","Maria eduarda","Isabelly"],
        sites: { geografia: "https://max-093.github.io/terras-raras-trabalho/"  , portugues: "https://max-093.github.io/Portugues-trabalho/" },
        LinkGithub: { geografia: "https://github.com/max-093/terras-raras-trabalho.git" , portugues: "https://github.com/max-093/Portugues-trabalho.git" },
        nomesSites: { 
        geografia: "Um passo abaixo - Uma incrível potência ou uma possível venda?",
        portugues: "A Redescoberta: Entre Flores, Versos e Palavras"
    },
        cor: 6
    },
    {
        nome: "Oceon",
        representante: "Alexandra",
        integrantes: ["Alexandra","Izabella","Eduarda R"],
        sites: { geografia: "https://rabatinieduarda-code.github.io/tecnologia-azul/", portugues: "https://rabatinieduarda-code.github.io/ponto-de-vista/" },
        LinkGithub: { geografia: "https://github.com/rabatinieduarda-code/tecnologia-azul", portugues: "https://github.com/rabatinieduarda-code/ponto-de-vista" },
        nomesSites: {
        geografia: "Tecnologia Azul",
        portugues: "Ponto de Vista"
    },
        cor: 7
    },
        {
        nome: "Varoas",
        representante: "Daphne",
        integrantes: ["Daphne","Laura","Anna","Gaby"],
        sites: { geografia: "https://daphh321.github.io/Sites-/", portugues: "https://daphh321.github.io/portugues/" },
        LinkGithub: { geografia: "https://github.com/Daphh321/Sites-", portugues: "https://github.com/daphh321/portugues/" },
        nomesSites: {
        geografia: "Abyssal",
        portugues: "Cantinho da Leitura"
    },
        cor: 8
    },

    {
        nome: "The Goats",
        representante: "Matheus",
        integrantes: ["Matheus","Gelson"],
        sites: { geografia: "https://misterteteu-dot.github.io/nelson2/"},
        LinkGithub: { geografia: "https://github.com/misterteteu-dot/nelson2"},
        nomesSites: {
        geografia: "EcoTech",

    },
        cor: 5
    }
];
    
    
    
const itensMenu = [
    { texto: "Início",    href: "index.html",     pagina: "inicio" },
    { texto: "Português", href: "portugues.html", pagina: "portugues" },
    { texto: "Geografia", href: "geografia.html", pagina: "geografia" },
    { texto: "Trabalhos", href: "trabalhos.html", pagina: "trabalhos" },
    { texto: "Equipe",    href: "equipe.html",    pagina: "equipe" },
    { texto: "Estilo",    href: "estilo.html",    pagina: "estilo" }
];
