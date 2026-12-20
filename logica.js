/* ARRAY DE CARROS */          
const veiculos = {
  Carro: [
    { marca: "VW Polo", diario: 30, img: "img/mostracarros/carros/polo.webp" },
    { marca: "Peugeot 208", diario: 35, img: "img/mostracarros/carros/pego208.jpg" },
    { marca: "BMW Série 1", diario: 50, img: "img/mostracarros/carros/bmw.jpg" },
    { marca: "Audi A3", diario: 55, img: "img/mostracarros/carros/audi.webp" },
    { marca: "Fiat 500", diario: 25, img: "img/mostracarros/carros/fiat.webp" },
    { marca: "Mercedes Classe A", diario: 60, img: "img/mostracarros/carros/mercedes.jpg" },
    { marca: "Opel Corsa", diario: 32, img: "img/mostracarros/carros/ope.jpg" },
    { marca: "Renault Clio", diario: 33, img: "img/mostracarros/carros/clio.webp" }
  ],
  Carrinha: [
    { marca: "VW Transporter", diario: 50, img: "img/mostracarros/carrilha/vo.jpg" },
    { marca: "Ford Transit", diario: 55, img: "img/mostracarros/carrilha/ford.webp" },
    { marca: "Mercedes Vito", diario: 60, img: "img/mostracarros/carrilha/meca.jpg" },
    { marca: "Renault Trafic", diario: 48, img: "img/mostracarros/carrilha/clia.jpg" },
    { marca: "Peugeot Boxer", diario: 52, img: "img/mostracarros/carrilha/pego.webp" },
    { marca: "Citroën Jumper", diario: 50, img: "img/mostracarros/carrilha/citro.webp" },
    { marca: "Opel Vivaro", diario: 49, img: "img/mostracarros/carrilha/opel.webp" },
    { marca: "Fiat Ducato", diario: 47, img: "img/mostracarros/carrilha/fiat.webp" }
  ]
};

/* LOCALIZAÇÕES */
const dadosLocais = {
  "aeroportos-pt": {
    locais: [
      "Açores Ponta Delgada Aeroporto",
      "Madeira Aeroporto",
      "Faro Aeroporto",
      "Porto Aeroporto",
      "Lisboa Aeroporto"
    ],
    linkFundo: "SIXT em Portugal"
  },
  "balcoes-pt": {
    locais: [
      "Angra do Heroismo",
      "Bandeiras",
      "Comporta-Carvalhal",
      "Faro",
      "Funchal",
      "Horta",
      "Lisboa",
      "Madalena",
      "Moreira da Maia",
      "Ponta Delgada",
      "Porto",
      "Praia de Vitória",
      "Santa Cruz",
      "Santa Cruz das Flores",
      "Sines",
      "Velas",
      "Vila do Porto"
    ],
    linkFundo: "SIXT em Portugal"
  },
  "balcoes-aero": {
    locais: [
      "Amesterdão Schiphol Aeroporto",
      "Atlanta Hartsfield Aeroporto",
      "Barcelona Aeroporto",
      "Belfast Aeroporto Internacional",
      "Bruxelas Aeroporto",
      "Buenos Aires Ezeiza Aeroporto",
      "Charleroi Aeroporto",
      "Doha Aeroporto",
      "Dubai Aeroporto Terminal 1",
      "Dublin Aeroporto",
      "Edimburgo Aeroporto",
      "Eindhoven Aeroporto",
      "Frankfurt/Main Aeroporto",
      "Genebra Aeroporto",
      "Lima Aeroporto International",
      "Londres Heathrow Aeroporto",
      "Los Angeles Aeroporto Internacional",
      "Madrid Barajas Aeroporto",
      "México City Aeroporto",
      "Miami Aeroporto Internacional",
      "Nice Aeroporto",
      "Paris Charles de Gaulle Aeroporto",
      "Roma Fiumicino Aeroporto",
      "Salzburgo Aeroporto",
      "Sydney Aeroporto",
      "Tel Aviv Aeroporto Internacional",
      "Viena -Schwechat Aeroporto",
      "Zurique Aeroporto"
    ],
    linkFundo: "SIXT no mundo"
  },
  "mundo": {
    locais: [
      "Amesterdão",
      "Barcelona",
      "Berlim",
      "Berna",
      "Bruxelas",
      "Buenos Aires",
      "Copenhaga",
      "Doha",
      "Dubai",
      "Dublin",
      "Edimburgo",
      "Helsinki",
      "Joanesburgo",
      "Londres",
      "Los Angeles",
      "Madrid",
      "Mexico City",
      "Miami",
      "Munique",
      "Paris",
      "Porto",
      "Riade",
      "Roma",
      "Singapura",
      "Estocolmo",
      "Sydney",
      "Viena",
      "Zurique"
    ],
    linkFundo: "SIXT no mundo"
  }
};

/* MENU HAMBURGUER */
const botaoAbrir = document.getElementById('alternar-menu');
const botaoFechar = document.getElementById('fechar-menu');
const menuNav = document.getElementById('menu-mobile');
const fundoEscuro = document.getElementById('fundo-mobile');

function abrirMenu() {
  if (menuNav && fundoEscuro) {
    menuNav.classList.add('open');
    fundoEscuro.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
}

function fecharMenu() {
  if (menuNav && fundoEscuro) {
    menuNav.classList.remove('open');
    fundoEscuro.classList.remove('show');
    document.body.style.overflow = '';
  }
}
/*Configura os eventos de clique para abrir e fechar o menu do telemovel, verificando primeiro se os elementos existem para evitar erros*/
if (botaoAbrir) botaoAbrir.addEventListener('click', abrirMenu);
if (botaoFechar) botaoFechar.addEventListener('click', fecharMenu);
if (fundoEscuro) fundoEscuro.addEventListener('click', fecharMenu);

/*serve para fechar o menu ao clicar Esc */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') fecharMenu();
});


/*troca as imagens conforme se o botao esta selecionado ou nao*/
const imagensTabs = {
    carros: {
        ativo: "img/navegacao/carrob.png",
        inativo: "img/navegacao/carrop.png" // Cria esta imagem (cinza)
    },
    carrinhas: {
        ativo: "img/navegacao/vanb.png", // Cria esta imagem (laranja)
        inativo: "img/navegacao/vanp.png"
    }
};

var tabs = document.querySelectorAll('.tabs-widget .item-tab');
// Seletores específicos para as imagens dentro dos botões
var imgCarroBtn = document.querySelector('.item-tab[data-tab="carros"] img');
var imgCarrinhaBtn = document.querySelector('.item-tab[data-tab="carrinhas"] img');

// Ao clicar numa aba, remove a seleção das outras, ativa a aba clicada e atualiza os ícones.
for (var i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener('click', function() {
    // Remove classe ativo de todos
    for (var j = 0; j < tabs.length; j++) {
      tabs[j].classList.remove('ativo');
    }
    // Adiciona ativo ao clicar
    this.classList.add('ativo');

    // trocar as imagens
    var tipo = this.dataset.tab; // 'carros' ou 'carrinhas'

    if (tipo === 'carros') {
        if(imgCarroBtn) imgCarroBtn.src = imagensTabs.carros.ativo;
        if(imgCarrinhaBtn) imgCarrinhaBtn.src = imagensTabs.carrinhas.inativo;
    } else if (tipo === 'carrinhas') {
        if(imgCarroBtn) imgCarroBtn.src = imagensTabs.carros.inativo;
        if(imgCarrinhaBtn) imgCarrinhaBtn.src = imagensTabs.carrinhas.ativo;
    }
  });
}


// O JavaScript procura e guarda estes elementos do HTML numa variável para conseguir alterá-los mais tarde
const containerLinks = document.getElementById("lista-links-alugar");
const linkFundo = document.getElementById("link-fundo-cat");
const botoesTab = document.querySelectorAll(".btn-tab-alugar");

function mostrarLinks(categoria) {
  if (!containerLinks) return;
  containerLinks.innerHTML = "";
  const dados = dadosLocais[categoria];
  if (dados) {
    dados.locais.forEach(local => {
      const link = document.createElement("a");
      link.href = "#";
      link.textContent = local;
      containerLinks.appendChild(link);
    });
    if (linkFundo) linkFundo.textContent = dados.linkFundo;
  }
}
//destaca o botão clicado, atualiza a lista de locais e carrega o conteúdo inicial da página.
if (botoesTab.length > 0) {
  botoesTab.forEach(btn => {
    btn.addEventListener("click", function() {
      botoesTab.forEach(b => b.classList.remove("ativo"));
      this.classList.add("ativo");
      const cat = this.getAttribute("data-cat");
      mostrarLinks(cat);
    });
  });
  mostrarLinks("aeroportos-pt");
}

/* local de recolha */
var campoLocal = document.querySelector('.campo-localizacao');
var inputLocal = document.getElementById('localizacao');
var dropdownLocal = document.getElementById('dropdown-localizacao');
var itensLocal = dropdownLocal ? dropdownLocal.querySelectorAll('.item-localizacao') : [];
var tituloLocal = document.getElementById('titulo-local');
var moradaLocal = document.getElementById('morada-local');
var horarioLocal = document.getElementById('horario-local');


// Mostra a lista de locais (remove a classe que a esconde) assim que eu clico dentro do campo de texto
if (inputLocal) {
  inputLocal.addEventListener('focus', function() {
    if (dropdownLocal) dropdownLocal.classList.remove('escondido');
  });
}

// Ao clicar num local, preenche o campo de texto, atualiza os detalhes informativos e fecha o menu dropdown
for (var i = 0; i < itensLocal.length; i++) {
  itensLocal[i].addEventListener('click', function() {
    inputLocal.value = this.textContent.trim();
    if (tituloLocal) tituloLocal.textContent = this.dataset.title;
    if (moradaLocal) moradaLocal.textContent = this.dataset.address;
    if (horarioLocal) horarioLocal.textContent = this.dataset.hours;
    dropdownLocal.classList.add('escondido');
  });
}
// Fecha a lista dropdown automaticamente se eu clicar em qualquer zona fora do campo de localização.
document.addEventListener('click', function(e) {
  if (campoLocal && !campoLocal.contains(e.target) && dropdownLocal) {
    dropdownLocal.classList.add('escondido');
  }
});

/* LOCAL DE DEVOLUÇÃO */
var checkDevolucao = document.getElementById('alternar-devolucao');
var campoDevolucao = document.querySelector('.campo-devolucao-diferente');
var btnDevolucao = document.getElementById('gatilho-local-devolucao');
var inputDevolucao = document.getElementById('local-devolucao');
var dropdownDevolucao = document.getElementById('dropdown-local-devolucao');


// Alterna visibilidade e MUDA O TEXTO (Levantamento vs Levantamento e Devolução)
if (checkDevolucao) {
  checkDevolucao.addEventListener('change', function() {
    // Procura a etiqueta de texto acima do campo
    var labelTexto = document.querySelector('.campo-localizacao .rotulo-campo');
    
    if (checkDevolucao.checked) {
      campoDevolucao.style.display = 'block';
      // Se marcou devolução diferente, o primeiro campo é só "Local de levantamento"
      if(labelTexto) labelTexto.textContent = "Local de levantamento";
    } else {
      campoDevolucao.style.display = 'none';
      // Se desmarcou, volta a ser "Levantamento e devolução"
      if(labelTexto) labelTexto.textContent = "Levantamento e devolução";
    }
  });
}

// Alterna a visibilidade da lista de devolução (abre/fecha) ao clicar
if (btnDevolucao) {
  btnDevolucao.addEventListener('click', function() {
    if (dropdownDevolucao.classList.contains('escondido')) {
      dropdownDevolucao.classList.remove('escondido');
    } else {
      dropdownDevolucao.classList.add('escondido');
    }
    if (dropdownDevolucao.classList.contains('escondido2')) {
      dropdownDevolucao.classList.remove('escondido2');
    }
  });
}

// Configura os itens da lista de devolução: ao clicar, preenche o campo com o local escolhido e esconde o menu
var itensDevolucao = dropdownDevolucao ? dropdownDevolucao.querySelectorAll('.item-localizacao') : [];
for (var i = 0; i < itensDevolucao.length; i++) {
  itensDevolucao[i].addEventListener('click', function() {
    inputDevolucao.value = this.dataset.title;
    dropdownDevolucao.classList.add('escondido');
  });
}
// Fecha automaticamente o dropdown de devolução caso eu clique em qualquer zona fora dessa zona
document.addEventListener('click', function(e) {
  if (campoDevolucao && !campoDevolucao.contains(e.target) && dropdownDevolucao) {
    dropdownDevolucao.classList.add('escondido');
  }
});

// Seleciona e guarda os elementos do HTML (formulário e áreas de resultados) para o JavaScript os conseguir controlar
var formulario = document.getElementById('formulario-reserva');
var resultados = document.getElementById('resultados');
var containerCarros = document.getElementById('container-carros');

// Calcula o valor total aplicando 20% de desconto para reservas de 3 dias ou mais, e 10% para períodos inferiores
function calcularTotal(precoDiario, dias) {
  var total = precoDiario * dias;
  return dias >= 3 ? total * 0.8 : total * 0.9;
}


// Processa a reserva: valida datas, calcula a duração, seleciona 4 veículos aleatórios, aplica taxas extras e gera o HTML dos resultados.
if (formulario) {
  formulario.addEventListener('submit', function(e) {
    e.preventDefault();
    var tabAtiva = document.querySelector('.tabs-widget .item-tab.ativo');
    var categoria = (tabAtiva && tabAtiva.dataset.tab === 'carrinhas') ? 'Carrinha' : 'Carro';

    var local = inputLocal ? inputLocal.value : '';
    var dataInicio = document.getElementById('data-recolha').value;
    var dataFim = document.getElementById('data-devolucao').value;
    if (!local || !dataInicio || !dataFim) {
      alert('Preenche todos os campos.');
      return;
    }
    var inicio = new Date(dataInicio);
    var fim = new Date(dataFim);
    if (inicio >= fim) {
      alert('A devolução tem de ser depois da recolha.');
      return;
    }
    var dias = Math.ceil((fim - inicio) / (1000 * 60 * 60 * 24));
    containerCarros.innerHTML = '';
    var lista = veiculos[categoria].slice();
    lista.sort(function() {
      return Math.random() - 0.5;
    });
    lista = lista.slice(0, 4);
    var devolucaoDiferente = checkDevolucao && checkDevolucao.checked;
    let htmlFinal = "";
    for (var i = 0; i < lista.length; i++) {
      var v = lista[i];
      var total = calcularTotal(v.diario, dias);
      if (devolucaoDiferente) {
        total += 30;
      }
      //numerar os veículos
      var numeroVeiculo = categoria + "-" + (i + 1);
      //info sobre detalhes
      var info = "Diario: " + v.diario + "€ x " + dias + " dias . Total: " + total.toFixed(2) + "€";
      var est = 'style="color:#000; font-size:14px; margin:0;"';
      var htmlLocais = devolucaoDiferente ? 
          '<p ' + est + '>Levantamento: <strong>' + local + '</strong></p><p ' + est + '>Devolução: <strong>' + document.getElementById('local-devolucao').value + '</strong></p>' : 
          '<p ' + est + '>Levantamento e devolução em: <strong>' + local + '</strong></p>';

      htmlFinal += '<div class="cartao-carro">' +
        '<span style="display:block; padding:10px 15px 0; font-size:12px; font-weight:bold; color:#666;">' + numeroVeiculo + '</span>' +
        '<h3>' + v.marca + '</h3>' +
        '<p class="subtitulo">ou veículo semelhante</p>' +
        '<img src="' + v.img + '" class="img-carro" alt="' + v.marca + '">' +
        '<div class="info-extra">' +
        htmlLocais +
        '<p> ' + dataInicio + ' a ' + dataFim + '</p>' +
        '</div>' +
        '<div class="preco-final">' +
        '<p>1 dia desde <strong>' + v.diario + '€</strong></p>' +
        '<p>Total: <strong>' + total.toFixed(2) + '€</strong></p>' +
        '<button class="ver-detalhes" data-info="' + info + '">Ver detalhes do preço</button>' +
        '</div>' +
        '<button class="btn-reservar">Reservar</button>' +
        '</div>';
    }
    containerCarros.innerHTML = htmlFinal;
    resultados.classList.remove('escondido');
  });
}
// Permite clicar em botões criados dinamicamente (após o carregamento da página)
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('ver-detalhes')) {
    e.preventDefault();
    alert(e.target.dataset.info);
  }
});

var selecionar1=document.getElementById("selecionar1");
var selecionar2=document.getElementById("selecionar2");

selecionar1.addEventListener('click', function(e) {

 resultados.classList.add('escondido');
});

selecionar2.addEventListener('click', function(e) {
  resultados.classList.add('escondido');
});