window.SIMULADOS = window.SIMULADOS || [];
// Simulado 01 — 30 questões (12 legislação, 8 direção defensiva, 4 primeiros socorros, 3 meio ambiente, 3 mecânica)
// c = índice da alternativa correta (0=a, 1=b, 2=c, 3=d). Conteúdo baseado no CTB (Lei 9.503/97 com alterações até a Lei 14.071/2020).
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
  n: 1,
  q: [
    // ---------- LEGISLAÇÃO ----------
    { m: "Legislação", placa: "pare",
      p: "Esta placa indica:",
      a: ["Proibido parar e estacionar", "Parada obrigatória", "Dê a preferência", "Sentido proibido"],
      c: 1,
      e: "É a R-1, a única placa em forma de octógono (8 lados). Você precisa parar totalmente, mesmo que a via pareça livre, e só seguir quando for seguro." },
    { m: "Legislação", placa: "de_preferencia",
      p: "A placa de formato triangular, com a ponta para baixo e borda vermelha, significa:",
      a: ["Dê a preferência", "Parada obrigatória", "Via preferencial à frente", "Cuidado: cruzamento"],
      c: 0,
      e: "É a R-2. Você não precisa parar se a via estiver livre, mas deve deixar passar quem vem pela outra via. O triângulo invertido é exclusivo dela." },
    { m: "Legislação", placa: "proibido_estacionar",
      p: "Esta placa indica:",
      a: ["Estacionamento regulamentado", "Proibido parar e estacionar", "Proibido estacionar", "Ponto de embarque"],
      c: 2,
      e: "R-6a: um 'E' cortado por uma faixa. Você pode PARAR rapidamente (embarque e desembarque), mas não pode ESTACIONAR. Se tivesse um 'X' sobre o E, seria proibido parar e estacionar (R-6c)." },
    { m: "Legislação",
      p: "As placas de advertência, que avisam sobre perigos na via, normalmente são:",
      a: ["Circulares, com fundo branco e borda vermelha", "Retangulares, com fundo verde", "Quadradas, com fundo azul", "Em forma de losango, com fundo amarelo"],
      c: 3,
      e: "Advertência = losango amarelo com símbolo preto. Regulamentação = círculo branco com borda vermelha. Indicação = retângulo verde ou azul. Obras = laranja." },
    { m: "Legislação",
      p: "Em uma via urbana sem placa de velocidade, classificada como via LOCAL, a velocidade máxima permitida é:",
      a: ["30 km/h", "40 km/h", "60 km/h", "80 km/h"],
      c: 0,
      e: "Sem placa, valem os limites do CTB (art. 61) nas vias urbanas: trânsito rápido 80, arterial 60, coletora 40 e local 30 km/h. Macete: 80-60-40-30, do maior para o menor." },
    { m: "Legislação",
      p: "Segurar ou manusear o celular enquanto dirige é infração:",
      a: ["Leve", "Média", "Grave", "Gravíssima"],
      c: 3,
      e: "Desde 2016, segurar ou manusear o celular é GRAVÍSSIMA (7 pontos). Atenção à pegadinha: usar fone de ouvido conectado ao celular continua sendo MÉDIA." },
    { m: "Legislação",
      p: "Um condutor que tem UMA infração gravíssima no prontuário terá a CNH suspensa quando somar, em 12 meses:",
      a: ["20 pontos", "30 pontos", "40 pontos", "50 pontos"],
      c: 1,
      e: "Regra da Lei 14.071/2020: 20 pontos se tiver 2 ou mais gravíssimas; 30 pontos se tiver 1 gravíssima; 40 pontos se não tiver nenhuma gravíssima." },
    { m: "Legislação",
      p: "O condutor com Permissão para Dirigir (PPD) só recebe a CNH definitiva após 1 ano se:",
      a: ["Não tiver cometido nenhuma infração de qualquer natureza", "Não tiver cometido infração grave ou gravíssima, nem for reincidente em infração média", "Tiver no máximo 20 pontos", "Fizer um novo exame prático"],
      c: 1,
      e: "A PPD vale 1 ano. Infrações leves e UMA média não atrapalham. O que impede a CNH definitiva é cometer grave, gravíssima ou repetir infração média." },
    { m: "Legislação",
      p: "Deixar de dar preferência ao pedestre que está atravessando na faixa de pedestres é infração:",
      a: ["Gravíssima", "Grave", "Média", "Leve"],
      c: 0,
      e: "O pedestre na faixa sempre tem preferência. Não respeitar é gravíssima (art. 214). É uma das questões que mais caem." },
    { m: "Legislação",
      p: "Em uma rotatória sem sinalização, a preferência de passagem é de quem:",
      a: ["Vai entrar na rotatória", "Vem pela direita", "Já está circulando na rotatória", "Está no veículo maior"],
      c: 2,
      e: "Art. 29 do CTB: em rotatória, quem já está circulando tem a preferência. A regra 'quem vem da direita' vale para cruzamentos não sinalizados, não para rotatórias." },
    { m: "Legislação",
      p: "A linha amarela contínua pintada no centro da pista indica que:",
      a: ["A ultrapassagem é permitida com cuidado", "Os veículos seguem no mesmo sentido", "É proibido ultrapassar, e os fluxos são em sentidos opostos", "A faixa é exclusiva para ônibus"],
      c: 2,
      e: "Amarelo separa sentidos OPOSTOS; branco separa o MESMO sentido. Linha contínua proíbe cruzar/ultrapassar; tracejada permite com segurança." },
    { m: "Legislação",
      p: "Crianças com menos de 10 anos que ainda não atingiram 1,45 m de altura devem ser transportadas:",
      a: ["No banco da frente, com cinto de segurança", "No banco traseiro, em dispositivo de retenção adequado", "Em qualquer banco, desde que no colo de um adulto", "No banco traseiro, só com o cinto comum"],
      c: 1,
      e: "Lei 14.071/2020: menores de 10 anos com menos de 1,45 m vão no banco de trás, em cadeirinha, assento de elevação ou bebê-conforto, conforme a idade e o tamanho. Criança no colo nunca." },

    // ---------- DIREÇÃO DEFENSIVA ----------
    { m: "Direção defensiva",
      p: "Ao entrar em aquaplanagem (o carro 'flutua' sobre a água), o condutor deve:",
      a: ["Frear com força imediatamente", "Acelerar para sair da poça", "Tirar o pé do acelerador, segurar firme o volante e não frear bruscamente", "Virar o volante rapidamente para o acostamento"],
      c: 2,
      e: "Na aquaplanagem os pneus perdem contato com o asfalto. Freada brusca ou volante virado fazem o carro rodar. Tire o pé do acelerador e mantenha o volante reto até recuperar a aderência." },
    { m: "Direção defensiva",
      p: "Para manter uma distância segura do veículo da frente em condições normais, recomenda-se a regra dos:",
      a: ["2 segundos", "10 metros", "5 segundos", "Meio carro"],
      c: 0,
      e: "Escolha um ponto fixo (poste, placa). Quando o carro da frente passar por ele, conte 'mil e um, mil e dois'. Se você chegar ao ponto antes, está perto demais. Com chuva, aumente o tempo." },
    { m: "Direção defensiva",
      p: "Ao dirigir sob neblina, o condutor deve usar:",
      a: ["Farol alto, para enxergar mais longe", "Pisca-alerta com o carro em movimento", "Farol baixo (e farol de neblina, se houver) e reduzir a velocidade", "Apenas as luzes de posição"],
      c: 2,
      e: "O farol alto reflete nas gotas da neblina e ofusca o próprio motorista. Use farol baixo e reduza. Pisca-alerta só com o veículo parado (em emergência)." },
    { m: "Direção defensiva",
      p: "Se você for ofuscado pelo farol alto de um veículo que vem em sentido contrário à noite, deve:",
      a: ["Dar sinal de luz alta contínua de volta", "Desviar o olhar para a borda direita da sua pista e reduzir a velocidade", "Fechar os olhos por um instante", "Acelerar para passar logo"],
      c: 1,
      e: "Olhe para a faixa da direita (a borda da via) como referência e reduza. Revidar com luz alta só deixa os dois motoristas cegos." },
    { m: "Direção defensiva",
      p: "São elementos da direção defensiva:",
      a: ["Conhecimento, atenção, previsão, decisão e habilidade", "Força, rapidez, coragem e reflexo", "Velocidade, potência, ultrapassagem e freio", "Buzina, farol, pisca e retrovisor"],
      c: 0,
      e: "Direção defensiva = dirigir para evitar acidentes apesar dos erros dos outros e das condições ruins. Os 5 elementos: conhecimento, atenção, previsão, decisão e habilidade." },
    { m: "Direção defensiva",
      p: "Ao ultrapassar um ciclista, o condutor deve guardar uma distância lateral mínima de:",
      a: ["50 cm", "1 metro", "1,5 metro", "3 metros"],
      c: 2,
      e: "Art. 201 do CTB: 1,50 m de distância lateral da bicicleta, reduzindo a velocidade. Desrespeitar é infração média." },
    { m: "Direção defensiva",
      p: "Qual destas condições é considerada condição adversa de TEMPO (clima)?",
      a: ["Buraco na pista", "Cansaço do motorista", "Pneu careca", "Chuva forte"],
      c: 3,
      e: "As condições adversas se dividem em: luz, tempo (chuva, neblina, vento), via, trânsito, veículo e condutor. Buraco = via; cansaço = condutor; pneu = veículo." },
    { m: "Direção defensiva",
      p: "Um condutor que dirige com sono deve:",
      a: ["Abrir a janela e aumentar o som", "Tomar café e seguir viagem", "Parar em local seguro e descansar", "Dirigir mais rápido para chegar logo"],
      c: 2,
      e: "Janela aberta, som e café só disfarçam o sono por pouco tempo. A única solução segura é parar em local seguro e descansar." },

    // ---------- PRIMEIROS SOCORROS ----------
    { m: "Primeiros socorros",
      p: "Ao chegar a um local de acidente, a PRIMEIRA providência deve ser:",
      a: ["Retirar as vítimas dos veículos", "Sinalizar o local para evitar novos acidentes", "Dar água às vítimas", "Remover os veículos da pista"],
      c: 1,
      e: "Primeiro, proteja a si e o local: sinalize (pisca-alerta, triângulo, galhos). Depois chame socorro (SAMU 192 / Bombeiros 193). Só então avalie as vítimas." },
    { m: "Primeiros socorros",
      p: "O número do SAMU para pedir socorro médico é:",
      a: ["190", "191", "192", "193"],
      c: 2,
      e: "192 = SAMU. 193 = Corpo de Bombeiros. 190 = Polícia Militar. 191 = Polícia Rodoviária Federal." },
    { m: "Primeiros socorros",
      p: "Em uma vítima de acidente de moto, o capacete:",
      a: ["Não deve ser retirado por quem não é socorrista treinado", "Deve ser retirado imediatamente para ela respirar", "Deve ser girado para os lados para verificar o pescoço", "Deve ser retirado só se ela pedir água"],
      c: 0,
      e: "Retirar o capacete pode agravar uma lesão na coluna cervical. Só profissionais treinados devem fazer isso, salvo se a vítima não estiver respirando e não houver outra opção." },
    { m: "Primeiros socorros",
      p: "Em caso de sangramento intenso em um braço, o leigo deve:",
      a: ["Lavar o ferimento com álcool", "Aplicar compressão direta sobre o ferimento com um pano limpo", "Dar água para a vítima", "Fazer um torniquete bem apertado com arame"],
      c: 1,
      e: "A compressão direta com pano limpo é o método mais seguro para controlar a hemorragia. Mantenha a pressão até o socorro chegar." },

    // ---------- MEIO AMBIENTE E CIDADANIA ----------
    { m: "Meio ambiente",
      p: "O gás tóxico, incolor e sem cheiro, liberado pelo escapamento dos veículos, que pode matar em locais fechados, é o:",
      a: ["Oxigênio", "Gás carbônico", "Nitrogênio", "Monóxido de carbono"],
      c: 3,
      e: "O monóxido de carbono (CO) é invisível e sem cheiro. Por isso nunca deixe o motor ligado em garagem fechada." },
    { m: "Meio ambiente",
      p: "O óleo lubrificante usado, trocado do motor, deve ser:",
      a: ["Jogado no ralo com bastante água", "Enterrado no quintal", "Entregue em postos ou oficinas que façam a coleta correta", "Queimado em local aberto"],
      c: 2,
      e: "Óleo usado contamina solo e água. Deve ser recolhido por postos e oficinas e enviado para rerrefino." },
    { m: "Meio ambiente",
      p: "Usar a buzina de forma prolongada e sucessiva, ou entre 22h e 6h, é:",
      a: ["Permitido em qualquer situação", "Infração de trânsito", "Permitido só em rodovias", "Obrigatório em cruzamentos"],
      c: 1,
      e: "A buzina só pode ser usada com toque breve, para advertência. Uso prolongado ou entre 22h e 6h é infração leve (art. 227)." },

    // ---------- MECÂNICA BÁSICA ----------
    { m: "Mecânica básica",
      p: "A profundidade mínima dos sulcos da banda de rodagem dos pneus é de:",
      a: ["0,5 mm", "1,0 mm", "1,6 mm", "3,0 mm"],
      c: 2,
      e: "Abaixo de 1,6 mm o pneu é considerado 'careca'. O indicador TWI (pequeno ressalto dentro do sulco) mostra quando chegou ao limite." },
    { m: "Mecânica básica",
      p: "Se a luz de pressão do óleo acender no painel com o motor ligado, o condutor deve:",
      a: ["Parar assim que possível e desligar o motor", "Continuar até o destino", "Acelerar para aumentar a pressão", "Completar com água"],
      c: 0,
      e: "Luz do óleo acesa = lubrificação falhando. Rodar assim pode fundir o motor. Pare em local seguro, desligue e verifique o nível." },
    { m: "Mecânica básica",
      p: "A calibragem dos pneus deve ser feita, de preferência:",
      a: ["Com os pneus quentes, logo após viajar", "Com os pneus frios", "Só quando o pneu estiver murcho", "Uma vez por ano"],
      c: 1,
      e: "Pneu quente tem a pressão aumentada pelo calor e a medição fica errada. Calibre com eles frios, de preferência a cada 15 dias, incluindo o estepe." }
  ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 2,
 "q": [
  {
   "m": "Legislação",
   "p": "O farol alto pode ser usado:",
   "a": [
    "Em vias não iluminadas, exceto ao cruzar ou seguir outro veículo",
    "Sob neblina forte",
    "Em qualquer via, a qualquer momento",
    "Em vias iluminadas, para enxergar melhor"
   ],
   "c": 0,
   "e": "Art. 40, II: luz alta só em via sem iluminação, e deve ser trocada pela baixa ao cruzar com outro veículo ou ao segui-lo, para não ofuscar."
  },
  {
   "m": "Legislação",
   "p": "Abaixo desta placa há a informação complementar 'Seg. a Sex. 8h às 18h - máx. 2 horas'. Isso significa que:",
   "a": [
    "O estacionamento é proibido nesses dias e horários",
    "Nesses dias e horários, pode estacionar por no máximo 2 horas",
    "É permitido apenas parar por 2 minutos",
    "Só veículos oficiais podem estacionar"
   ],
   "c": 1,
   "e": "A R-6b permite estacionar sob regras. A informação complementar diz quando a regra vale e por quanto tempo. Passar do tempo é estacionar em desacordo com a regulamentação.",
   "placa": "estacionamento_regulamentado"
  },
  {
   "m": "Legislação",
   "p": "Placa circular de borda vermelha com o desenho de um veículo e uma medida em metros (ex.: 3,5 m) entre setas verticais indica:",
   "a": [
    "Altura máxima permitida",
    "Largura máxima permitida",
    "Distância mínima entre veículos",
    "Comprimento máximo permitido"
   ],
   "c": 0,
   "e": "Setas na vertical (em cima e embaixo) = altura máxima (R-15), comum antes de viadutos e túneis. Setas na horizontal indicariam largura máxima."
  },
  {
   "m": "Legislação",
   "p": "Para a infração administrativa de dirigir sob influência de álcool, o CTB estabelece que:",
   "a": [
    "Qualquer concentração de álcool sujeita às penalidades",
    "Até duas latas de cerveja é permitido",
    "Só há infração acima de 0,6 g/L de sangue",
    "Só há infração se houver acidente"
   ],
   "c": 0,
   "e": "Art. 276: qualquer concentração de álcool por litro de sangue ou de ar alveolar sujeita às penalidades do art. 165. É a chamada tolerância zero (o Contran só desconta a margem de erro do aparelho)."
  },
  {
   "m": "Legislação",
   "p": "Transitar pela contramão em via de DUPLO sentido de circulação é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 186: contramão em via de duplo sentido é grave. Se a via for sinalizada como de sentido ÚNICO, a infração passa a ser gravíssima."
  },
  {
   "m": "Legislação",
   "p": "Os pedestres devem circular:",
   "a": [
    "Pela ciclovia",
    "Pelas calçadas ou pelas passagens a eles destinadas",
    "Pelo canteiro central",
    "Pela pista, junto ao meio-fio"
   ],
   "c": 1,
   "e": "Art. 68: o pedestre tem direito de usar os passeios (calçadas) e passagens apropriadas. A pista só é usada quando não houver calçada."
  },
  {
   "m": "Legislação",
   "p": "Transportar criança sem observar as normas de segurança, como a cadeirinha adequada, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 168: gravíssima (7 pontos), com retenção do veículo até a regularização. Criança no colo ou sem o dispositivo certo entra aqui."
  },
  {
   "m": "Legislação",
   "p": "Linha dupla amarela contínua no centro da pista significa que a ultrapassagem é:",
   "a": [
    "Proibida só para caminhões",
    "Permitida nos dois sentidos com cuidado",
    "Proibida nos dois sentidos",
    "Permitida só para quem está do lado direito"
   ],
   "c": 2,
   "e": "Duas contínuas amarelas = ninguém pode cruzá-las para ultrapassar, em nenhum dos sentidos."
  },
  {
   "m": "Legislação",
   "p": "Na lesão corporal culposa, se o condutor estava sob influência de álcool e a vítima sofreu lesão grave ou gravíssima, a pena é de:",
   "a": [
    "Reclusão de 2 a 5 anos",
    "Detenção de 6 meses a 2 anos",
    "Detenção de 1 a 3 meses",
    "Reclusão de 12 a 30 anos"
   ],
   "c": 0,
   "e": "Art. 303, § 2º (Lei 13.546/2017): reclusão de 2 a 5 anos, sem prejuízo de outras penas previstas."
  },
  {
   "m": "Legislação",
   "p": "Ultrapassar pela contramão onde existe linha amarela contínua no centro da pista é infração:",
   "a": [
    "Leve, com advertência",
    "Média, com multa simples",
    "Grave, com multa x3",
    "Gravíssima, com multa x5"
   ],
   "c": 3,
   "e": "Art. 203, V, do CTB: gravíssima com multa x5 (R$ 1.467,35). Em reincidência em 12 meses, a multa dobra. É uma das manobras que mais causa batidas de frente."
  },
  {
   "m": "Legislação",
   "p": "Aumenta a pena do homicídio culposo na direção (de 1/3 à metade) o fato de o condutor:",
   "a": [
    "Dirigir o próprio veículo",
    "Praticá-lo sobre a faixa de pedestres ou na calçada",
    "Ter mais de 30 anos de idade",
    "Estar com o licenciamento em dia"
   ],
   "c": 1,
   "e": "Art. 302, § 1º: aumenta a pena se o condutor não tem CNH ou PPD, se o crime ocorre na faixa ou na calçada, se deixa de socorrer a vítima ou se dirige transporte de passageiros."
  },
  {
   "m": "Legislação",
   "p": "Ao perceber atrás de você uma ambulância com sirene e luz ligadas, você deve:",
   "a": [
    "Deixar livre a faixa da esquerda, indo para a direita e parando se preciso",
    "Acelerar para manter distância dela",
    "Frear bruscamente onde estiver",
    "Seguir pela faixa da esquerda até o cruzamento"
   ],
   "c": 0,
   "e": "Art. 29, VII, a: os demais condutores devem deixar livre a passagem pela faixa da esquerda, indo para a direita e parando, se necessário."
  },
  {
   "m": "Direção defensiva",
   "p": "Motocicletas exigem atenção redobrada principalmente porque:",
   "a": [
    "Não podem circular em rodovias de pista dupla",
    "São mais lentas que os carros e atrapalham o fluxo",
    "São pequenas e somem nos pontos cegos",
    "Têm sempre preferência sobre os carros na via"
   ],
   "c": 2,
   "e": "A moto some facilmente no ponto cego e entre os carros. Antes de mudar de faixa ou virar, procure por elas no retrovisor e olhando de lado."
  },
  {
   "m": "Direção defensiva",
   "p": "Segundo a direção defensiva, um acidente é considerado evitável quando:",
   "a": [
    "Não houve feridos, apenas danos materiais nos veículos",
    "A culpa pelo acidente é sempre do outro motorista envolvido",
    "Ocorre em dia de chuva forte ou com neblina na pista",
    "O condutor podia ter feito algo razoável para impedi-lo"
   ],
   "c": 3,
   "e": "A maioria dos acidentes é evitável: quase sempre havia algo a fazer (reduzir, manter distância, prestar atenção). Por isso o defensivo não espera o erro do outro para agir."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao seguir outro veículo à noite em rodovia sem iluminação, você deve:",
   "a": [
    "Apagar os faróis e usar só as lanternas",
    "Manter o farol alto para enxergar mais longe",
    "Usar o farol baixo para não ofuscar o da frente",
    "Ligar o pisca-alerta para ser visto de longe"
   ],
   "c": 2,
   "e": "Art. 40, II do CTB: nas vias não iluminadas usa-se luz alta, exceto ao cruzar ou seguir outro veículo. Seu farol alto ofusca o da frente pelo retrovisor."
  },
  {
   "m": "Direção defensiva",
   "p": "Esta placa de advertência orienta o condutor a:",
   "a": [
    "Reduzir a velocidade antes da curva",
    "Acelerar para ganhar embalo antes da curva",
    "Ultrapassar os veículos lentos antes da curva",
    "Ligar o pisca-alerta durante toda a curva"
   ],
   "c": 0,
   "e": "É a placa de curva acentuada à direita (advertência): avisa o perigo à frente para que o condutor reduza a velocidade antes de chegar à curva.",
   "placa": "curva_dir"
  },
  {
   "m": "Direção defensiva",
   "p": "Qual destas situações é um exemplo de distração ao volante?",
   "a": [
    "Conferir rapidamente o velocímetro no painel",
    "Comer ou procurar objetos enquanto dirige",
    "Observar as placas de sinalização da via",
    "Olhar os retrovisores de tempos em tempos"
   ],
   "c": 1,
   "e": "Distração é qualquer coisa que tire os olhos da via, as mãos do volante ou a mente da direção. Olhar retrovisores e painel rapidamente faz parte de dirigir."
  },
  {
   "m": "Direção defensiva",
   "p": "Objetos pesados soltos no banco de trás ou no painel são perigosos porque:",
   "a": [
    "Melhoram o equilíbrio do veículo nas curvas",
    "Aumentam a aderência do carro ao asfalto",
    "Só sujam e estragam o estofado do carro",
    "Numa batida, são arremessados e ferem"
   ],
   "c": 3,
   "e": "Numa colisão, um objeto solto ganha um 'peso' muitas vezes maior e voa pelo carro. Bagagem deve ir no porta-malas, bem acomodada."
  },
  {
   "m": "Direção defensiva",
   "p": "O 'microssono' ao volante é:",
   "a": [
    "A sonolência causada apenas pelo uso de remédios",
    "O sono profundo que vem depois de uma longa viagem",
    "Um apagão de segundos sem o motorista perceber",
    "Um cochilo planejado de 20 minutos feito no posto"
   ],
   "c": 2,
   "e": "No microssono o cérebro 'desliga' por alguns segundos. A 80 km/h, o carro anda mais de 20 metros por segundo sem ninguém no controle. É sinal de que é preciso parar e descansar."
  },
  {
   "m": "Direção defensiva",
   "p": "São sinais de fadiga que indicam que o motorista deve parar para descansar:",
   "a": [
    "Fome e sede leves depois de uma hora de viagem",
    "Vontade de ouvir música alta e de conversar",
    "Olhar com mais frequência para os retrovisores",
    "Bocejos, olhos pesados e sair da faixa"
   ],
   "c": 3,
   "e": "Bocejar muito, piscar devagar, não lembrar os últimos quilômetros e sair da faixa são alertas claros de cansaço. A solução é parar em local seguro e descansar."
  },
  {
   "m": "Primeiros socorros",
   "p": "Se houver outra pessoa apta no local durante a RCP, o recomendado é:",
   "a": [
    "Uma fazer compressões e a outra sacudir a vítima o tempo todo",
    "Revezar as compressões a cada 2 minutos, aproximadamente",
    "Fazerem compressões os dois ao mesmo tempo",
    "Parar as compressões para conversarem"
   ],
   "c": 1,
   "e": "As compressões cansam e perdem qualidade. Revezar a cada cerca de 2 minutos, com a menor pausa possível, mantém a RCP eficaz."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma das causas mais comuns do estado de choque em vítimas de acidente de trânsito é:",
   "a": [
    "O excesso de calor dentro do carro",
    "O barulho das sirenes",
    "A perda de muito sangue (hemorragia)",
    "A fome por ficar muito tempo esperando"
   ],
   "c": 2,
   "e": "A hemorragia, externa ou interna, é a principal causa de choque em acidentes. Por isso controlar sangramentos é tão importante."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao improvisar uma tala para imobilizar uma perna, ela deve:",
   "a": [
    "Ser colocada depois de esticar bem a perna",
    "Ser amarrada bem apertada sobre o osso quebrado",
    "Pegar as articulações acima e abaixo da fratura",
    "Cobrir somente o ponto exato da fratura"
   ],
   "c": 2,
   "e": "A imobilização deve incluir as articulações acima e abaixo da lesão, para que o osso não se mova. Não aperte a ponto de prender a circulação."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao parar seu veículo para ajudar em um acidente, o condutor deve estacioná-lo:",
   "a": [
    "Na frente dos veículos acidentados, bloqueando a pista",
    "Na contramão, para iluminar as vítimas com o farol",
    "Ao lado dos veículos acidentados, no meio da pista, com farol alto",
    "Em local seguro, fora da pista e com o pisca-alerta ligado"
   ],
   "c": 3,
   "e": "O carro de quem ajuda não pode criar um novo risco. Pare fora da pista, em local seguro, ligue o pisca-alerta e só então vá até o acidente."
  },
  {
   "m": "Meio ambiente",
   "p": "Para economizar combustível, o condutor deve:",
   "a": [
    "Manter a primeira ou a segunda marcha em toda a cidade",
    "Acelerar bem forte antes de cada troca de marcha",
    "Rodar em marcha baixa, com o motor sempre em giro alto",
    "Trocar de marcha na rotação adequada, sem esticar o giro"
   ],
   "c": 3,
   "e": "Esticar demais a marcha faz o motor girar alto e gastar mais. Use a marcha adequada à velocidade, como indica o manual."
  },
  {
   "m": "Meio ambiente",
   "p": "O monóxido de carbono (CO) é perigoso para a saúde porque:",
   "a": [
    "Causa apenas manchas na pintura e no vidro do carro",
    "Ocupa o lugar do oxigênio no sangue, causando asfixia",
    "Só faz mal à saúde quando entra em contato com água",
    "Provoca apenas leve irritação na pele, sem outros efeitos"
   ],
   "c": 1,
   "e": "O CO se liga à hemoglobina do sangue no lugar do oxigênio. Em local fechado pode causar intoxicação grave e até a morte."
  },
  {
   "m": "Meio ambiente",
   "p": "A credencial de estacionamento para pessoa com deficiência:",
   "a": [
    "Permite estacionar em local proibido",
    "Libera o veículo de qualquer multa",
    "Só vale quando o veículo transporta o beneficiário",
    "Pode ser usada por qualquer familiar, mesmo sem a pessoa no carro"
   ],
   "c": 2,
   "e": "A credencial é da pessoa, não do carro. Só pode ser usada quando o beneficiário está sendo transportado, e apenas nas vagas reservadas."
  },
  {
   "m": "Mecânica básica",
   "p": "O volante trepida a partir de certa velocidade, por exemplo em torno de 80 km/h. A causa mais comum é:",
   "a": [
    "Óleo do motor vencido e escuro",
    "Bateria fraca e alternador falhando",
    "Filtro de combustível sujo e entupido",
    "Rodas dianteiras desbalanceadas"
   ],
   "c": 3,
   "e": "Roda desbalanceada vibra em determinada faixa de velocidade e passa a trepidação ao volante. Faça o balanceamento."
  },
  {
   "m": "Mecânica básica",
   "p": "Para verificar corretamente o nível do óleo pela vareta, o veículo deve estar:",
   "a": [
    "Em local plano, com o motor desligado há alguns minutos",
    "Em uma rampa, com o motor acelerado por um minuto",
    "Com o motor ligado em marcha lenta e já aquecido",
    "Em movimento, em baixa velocidade e em linha reta"
   ],
   "c": 0,
   "e": "No plano e com o motor parado, o óleo escorre para o cárter e a vareta mostra o nível real."
  },
  {
   "m": "Mecânica básica",
   "p": "Pneus calibrados com pressão acima da recomendada tendem a:",
   "a": [
    "Aumentar o conforto e a aderência em curvas",
    "Gastar mais no centro da banda e ter menos aderência",
    "Gastar mais nas duas bordas da banda de rodagem",
    "Durar o dobro do tempo sem nenhum prejuízo"
   ],
   "c": 1,
   "e": "Com excesso de ar o pneu 'estufa' e apoia só a parte central: menos área de contato, menos aderência e desgaste no meio."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 3,
 "q": [
  {
   "m": "Legislação",
   "p": "Esta placa, com a letra E cortada por uma única tarja, faz parte do grupo de:",
   "a": [
    "Placas educativas",
    "Placas de indicação de serviços",
    "Placas de regulamentação",
    "Placas de advertência"
   ],
   "c": 2,
   "e": "Toda placa circular de fundo branco e borda vermelha é de regulamentação. A R-6a impõe uma proibição: não estacionar.",
   "placa": "proibido_estacionar"
  },
  {
   "m": "Legislação",
   "p": "Configura CRIME de embriaguez ao volante o etilômetro indicar, no ar alveolar, concentração igual ou superior a:",
   "a": [
    "0,05 mg/L",
    "0,3 mg/L",
    "0,6 mg/L",
    "1,0 mg/L"
   ],
   "c": 1,
   "e": "Art. 306, § 1º: crime com 6 decigramas de álcool por litro de sangue ou 0,3 mg por litro de ar alveolar, ou com sinais de alteração da capacidade psicomotora."
  },
  {
   "m": "Legislação",
   "p": "Os documentos de porte obrigatório (CNH e CRLV) podem ser apresentados:",
   "a": [
    "Na versão digital, em aplicativo oficial",
    "Somente em papel original",
    "Por foto enviada pelo WhatsApp",
    "Em fotocópia simples"
   ],
   "c": 0,
   "e": "CNH e CRLV digitais, no aplicativo oficial Carteira Digital de Trânsito, têm validade. Foto ou cópia simples não substituem o documento."
  },
  {
   "m": "Legislação",
   "p": "Conduzir o veículo sem os documentos de porte obrigatório (quando não for possível a consulta digital) é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 0,
   "e": "Art. 232: leve, com retenção do veículo até a apresentação do documento. O documento digital no celular (CNH e CRLV digitais) tem o mesmo valor do papel."
  },
  {
   "m": "Legislação",
   "p": "Com o veículo em movimento, deixar de conservá-lo na faixa a ele destinada pela sinalização é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "Art. 185: não manter o veículo na faixa determinada pela sinalização (ou veículo lento fora da faixa da direita) é infração média."
  },
  {
   "m": "Legislação",
   "p": "A palavra 'PARE' pintada no asfalto, antes de uma linha de retenção, tem a função de:",
   "a": [
    "Indicar área de estacionamento rápido",
    "Reforçar a placa de parada obrigatória",
    "Substituir o semáforo",
    "Indicar ponto de ônibus"
   ],
   "c": 1,
   "e": "Inscrições no pavimento (como PARE, ÔNIBUS, DEVAGAR) complementam e reforçam a sinalização vertical. O PARE no chão acompanha a placa R-1."
  },
  {
   "m": "Legislação",
   "p": "Forçar passagem entre veículos que vêm em sentidos opostos, quando estão prestes a se cruzar numa ultrapassagem, é infração:",
   "a": [
    "Média, com advertência",
    "Grave, multa x2 e retenção",
    "Gravíssima, multa x3 sem suspensão",
    "Gravíssima, multa x10 e suspensão"
   ],
   "c": 3,
   "e": "Art. 191: é uma das manobras mais perigosas. Gravíssima com multa x10 e suspensão do direito de dirigir; na reincidência em 12 meses, a multa dobra."
  },
  {
   "m": "Legislação",
   "p": "Em um cruzamento há uma placa de PARE para você, mas o semáforo do mesmo local está verde. Prevalece:",
   "a": [
    "O semáforo, que vale mais que as placas",
    "O que for mais seguro na opinião do condutor",
    "A placa de PARE, que vale mais que o semáforo",
    "A regra de quem vem pela direita"
   ],
   "c": 0,
   "e": "Pelo art. 89, as indicações do semáforo prevalecem sobre os demais sinais. Abaixo dele vêm as placas e a sinalização horizontal."
  },
  {
   "m": "Legislação",
   "p": "Ultrapassar pela contramão onde há linha dupla contínua amarela no centro da pista é infração:",
   "a": [
    "Média, com multa x2",
    "Grave, com multa simples",
    "Gravíssima, sem multiplicador",
    "Gravíssima, com multa x5"
   ],
   "c": 3,
   "e": "Art. 203, V: gravíssima com multa x5 (R$ 1.467,35). Na reincidência em 12 meses, a multa é aplicada em dobro."
  },
  {
   "m": "Legislação",
   "p": "Uma linha amarela tracejada no centro de uma pista de mão dupla indica que:",
   "a": [
    "Pode ultrapassar, se houver segurança",
    "A pista é de mão única",
    "A ultrapassagem é proibida em qualquer caso",
    "Só motos podem ultrapassar"
   ],
   "c": 0,
   "e": "Tracejado = permitido cruzar a linha. Mas a permissão não dispensa cuidado: só ultrapasse com visibilidade e espaço suficientes."
  },
  {
   "m": "Legislação",
   "p": "Nas interseções (cruzamentos) e em suas proximidades, a ultrapassagem é:",
   "a": [
    "Permitida se não houver semáforo",
    "Permitida apenas pela direita",
    "Obrigatória para não travar o trânsito",
    "Proibida"
   ],
   "c": 3,
   "e": "Art. 33: nas interseções e suas proximidades o condutor não pode ultrapassar, porque há veículos entrando e saindo das vias transversais."
  },
  {
   "m": "Legislação",
   "p": "Deixar de dar preferência ao pedestre que já iniciou a travessia num local SEM faixa ou sinalização é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Pegadinha: art. 214, IV. Pedestre na faixa = gravíssima; pedestre que iniciou a travessia fora da faixa, sem sinalização = grave."
  },
  {
   "m": "Direção defensiva",
   "p": "Em uma rotatória (rótula), em regra, tem preferência o veículo que:",
   "a": [
    "Vier pela direita, entrando na rotatória",
    "Já está circulando nela",
    "Está entrando nela, vindo da via principal",
    "For maior ou mais pesado"
   ],
   "c": 1,
   "e": "Art. 29, III, b do CTB: na rotatória, a preferência é de quem já circula por ela, salvo sinalização diferente."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao terminar uma ultrapassagem, o condutor deve retornar à faixa da direita:",
   "a": [
    "Após sinalizar e com distância segura do ultrapassado",
    "Imediatamente, logo à frente do veículo ultrapassado",
    "Somente depois de percorrer cerca de cinco quilômetros",
    "Sem sinalizar, para concluir a manobra mais depressa"
   ],
   "c": 0,
   "e": "Voltar 'fechando' o ultrapassado pode causar batida. Sinalize e retorne quando já o enxergar pelo retrovisor interno com folga."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao dirigir com vento lateral forte, o condutor deve:",
   "a": [
    "Abrir todos os vidros para o vento atravessar o carro",
    "Segurar firme o volante e reduzir a velocidade",
    "Acelerar para passar mais rápido pelo trecho de vento",
    "Dirigir pelo acostamento, onde o vento é mais fraco"
   ],
   "c": 1,
   "e": "Vento lateral empurra o carro para fora da faixa, principalmente em pontes, saídas de túneis e ao cruzar com caminhões. Volante firme e velocidade menor dão controle."
  },
  {
   "m": "Direção defensiva",
   "p": "Num carro SEM ABS, frear com toda força em pista escorregadia tende a:",
   "a": [
    "Fazer o carro parar sempre em menos espaço",
    "Desligar o motor, sem efeito sobre a direção",
    "Acionar o airbag mesmo sem haver colisão",
    "Travar as rodas, e o carro deixa de obedecer ao volante"
   ],
   "c": 3,
   "e": "Com as rodas travadas, o carro desliza para onde estava indo, e virar o volante não adianta. Sem ABS, alivie o pedal se as rodas travarem."
  },
  {
   "m": "Direção defensiva",
   "p": "O álcool prejudica a percepção de distância e velocidade. Na prática, o motorista alcoolizado tende a:",
   "a": [
    "Frear mais cedo do que o necessário",
    "Perceber melhor os obstáculos",
    "Calcular mal o espaço para ultrapassar e frear tarde",
    "Manter sempre distância maior do carro da frente"
   ],
   "c": 2,
   "e": "Com a noção de distância e velocidade distorcida, o condutor erra o tempo de frenagem e o espaço de ultrapassagem. Somado ao reflexo lento, isso aumenta muito o risco de colisão."
  },
  {
   "m": "Direção defensiva",
   "p": "Problemas pessoais, preocupações e estresse podem interferir na direção porque:",
   "a": [
    "Não têm qualquer relação com a segurança no trânsito",
    "Afetam apenas motoristas iniciantes e inexperientes",
    "Desviam a atenção da via",
    "Deixam o motorista mais cuidadoso e mais concentrado"
   ],
   "c": 2,
   "e": "A mente ocupada com problemas 'olha sem ver': o motorista demora a perceber um pedestre ou um carro freando. Reconhecer o próprio estado emocional faz parte da direção defensiva."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao frear a motocicleta em situação normal, a técnica mais segura é:",
   "a": [
    "Usar apenas o freio dianteiro, com toda a força",
    "Usar os dois freios de forma equilibrada",
    "Desligar o motor e deixar a moto parar sozinha",
    "Usar apenas o freio traseiro, sempre com força"
   ],
   "c": 1,
   "e": "O uso conjunto dos dois freios dá frenagem mais curta e estável. Travar uma das rodas, principalmente a dianteira, pode causar queda."
  },
  {
   "m": "Direção defensiva",
   "p": "Para a proteção do airbag frontal funcionar bem, o motorista deve:",
   "a": [
    "Apoiar os braços cruzados sobre o centro do volante",
    "Sentar o mais perto possível do volante",
    "Dirigir sem cinto para não atrapalhar a abertura",
    "Ficar a uma boa distância do volante"
   ],
   "c": 3,
   "e": "Muito perto do volante, o motorista recebe o impacto do airbag enquanto ele ainda está inflando. A posição correta, com braços levemente dobrados, garante o espaço de abertura."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma vítima de acidente não responde, não respira e está deitada sobre uma superfície macia. Para fazer RCP, ela deve estar:",
   "a": [
    "De bruços, sobre a grama",
    "De lado, sobre o banco macio do carro",
    "De costas, sobre uma superfície firme",
    "Sentada, encostada em uma parede"
   ],
   "c": 2,
   "e": "As compressões só são eficazes com a vítima de barriga para cima sobre superfície firme. Em superfície macia o peito afunda sem comprimir o coração."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em um sangramento pelo nariz sem trauma na cabeça, o leigo deve:",
   "a": [
    "Assoar o nariz com força várias vezes seguidas",
    "Inclinar bem a cabeça para trás e esperar o sangue parar sozinho",
    "Deitar a vítima de barriga para cima, sem travesseiro",
    "Inclinar a cabeça levemente para frente e apertar as narinas"
   ],
   "c": 3,
   "e": "Cabeça para trás faz o sangue ir para a garganta e pode causar vômito. O correto é inclinar levemente para frente e comprimir as narinas."
  },
  {
   "m": "Primeiros socorros",
   "p": "Para ajudar uma vítima em estado de choque, sem suspeita de fratura, o leigo deve:",
   "a": [
    "Sentá-la e dar bastante água gelada aos poucos",
    "Deitá-la, elevar as pernas e aquecê-la",
    "Colocá-la em pé para o sangue circular melhor",
    "Retirar suas roupas para ela se refrescar"
   ],
   "c": 1,
   "e": "Deitar, elevar as pernas (se não houver fratura), afrouxar as roupas e aquecer com cobertor ajudam o sangue a chegar aos órgãos vitais."
  },
  {
   "m": "Primeiros socorros",
   "p": "Qual informação sobre as vítimas ajuda o socorro a se preparar?",
   "a": [
    "A profissão e a idade exata de cada uma das vítimas",
    "Quantas são e se estão conscientes, respirando ou presas",
    "Se as vítimas moram na região ou estão de passagem",
    "Se as vítimas têm seguro do carro e qual a seguradora"
   ],
   "c": 1,
   "e": "Número de vítimas e gravidade (consciência, respiração, sangramento, presas nas ferragens) definem quantas equipes e quais recursos enviar."
  },
  {
   "m": "Meio ambiente",
   "p": "Arrancadas e freadas bruscas frequentes resultam em:",
   "a": [
    "Menor desgaste dos freios e dos pneus",
    "Economia de combustível e menor poluição",
    "Maior consumo de combustível e mais poluição",
    "Menor emissão de gases pelo escapamento"
   ],
   "c": 2,
   "e": "Acelerar forte queima mais combustível e frear forte desperdiça a energia gasta. Direção suave economiza, polui menos e desgasta menos o carro."
  },
  {
   "m": "Meio ambiente",
   "p": "Os hidrocarbonetos (HC) presentes nos gases do escapamento resultam principalmente de:",
   "a": [
    "Combustível que não foi totalmente queimado",
    "Ar que entra pelo filtro de ar",
    "Água do radiador evaporada",
    "Desgaste natural das pastilhas de freio"
   ],
   "c": 0,
   "e": "Hidrocarbonetos são restos de combustível não queimado. Motor desregulado emite mais HC, que irritam o sistema respiratório e ajudam a formar o smog."
  },
  {
   "m": "Meio ambiente",
   "p": "Usar no veículo equipamento de som em volume ou frequência não autorizados pelo Contran é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "É infração grave (art. 228 do CTB). Som audível do lado de fora do carro que perturbe o sossego público não é permitido."
  },
  {
   "m": "Mecânica básica",
   "p": "Faróis fracos e motor de partida girando lento ao dar a partida indicam, provavelmente:",
   "a": [
    "Bateria fraca ou descarregada",
    "Filtro de ar recém-trocado e limpo",
    "Pneus calibrados com a pressão correta",
    "Fluido de freio trocado há pouco tempo"
   ],
   "c": 0,
   "e": "Sem carga suficiente, a bateria não gira o motor com força nem acende bem as luzes. Verifique bateria, terminais e alternador."
  },
  {
   "m": "Mecânica básica",
   "p": "A luz-espia vermelha com o desenho de um termômetro mergulhado em líquido indica:",
   "a": [
    "Ar-condicionado funcionando na potência máxima",
    "Pressão baixa em um ou mais pneus do veículo",
    "Combustível no nível da reserva do tanque",
    "Temperatura elevada do líquido de arrefecimento"
   ],
   "c": 3,
   "e": "É o alerta de superaquecimento. Pare em local seguro, desligue o motor e aguarde esfriar antes de verificar o nível."
  },
  {
   "m": "Mecânica básica",
   "p": "A luz do airbag permanece acesa no painel durante a condução. Isso significa que:",
   "a": [
    "É normal e não exige nenhuma providência do condutor",
    "O cinto de segurança está afivelado de forma correta",
    "Há falha no sistema e o airbag pode não abrir numa colisão",
    "O airbag foi acionado e precisa ser recolhido no volante"
   ],
   "c": 2,
   "e": "Luz do airbag acesa indica defeito no sistema de segurança suplementar. Procure uma oficina para diagnóstico."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 4,
 "q": [
  {
   "m": "Legislação",
   "p": "Ultrapassar pela contramão em curva sem visibilidade é infração gravíssima com multa:",
   "a": [
    "Multiplicada por 3",
    "Sem multiplicador",
    "Multiplicada por 10",
    "Multiplicada por 5"
   ],
   "c": 3,
   "e": "Art. 203: ultrapassar pela contramão em curvas, pontes, faixas de pedestres ou sobre linha contínua amarela é gravíssima com multa x5 (R$ 1.467,35)."
  },
  {
   "m": "Legislação",
   "p": "Para obter a habilitação, o candidato deve, entre outros requisitos:",
   "a": [
    "Ter o ensino médio completo",
    "Ser penalmente imputável, saber ler e escrever e ter identidade e CPF",
    "Possuir veículo próprio",
    "Ter mais de 21 anos de idade"
   ],
   "c": 1,
   "e": "Art. 140: ser penalmente imputável (18 anos ou mais), saber ler e escrever e possuir documento de identidade e CPF."
  },
  {
   "m": "Legislação",
   "p": "Placa retangular azul, com um pictograma de bomba de combustível dentro de um quadro branco, é uma placa de:",
   "a": [
    "Regulamentação",
    "Atrativo turístico",
    "Advertência",
    "Serviços auxiliares"
   ],
   "c": 3,
   "e": "Placas de serviços auxiliares são azuis com o desenho em quadro branco: posto de combustível, hospital, restaurante, telefone, etc."
  },
  {
   "m": "Legislação",
   "p": "A penalidade de frequência obrigatória em curso de reciclagem é aplicada, entre outros casos, quando o condutor:",
   "a": [
    "For suspenso do direito de dirigir",
    "Renovar a CNH dentro do prazo",
    "Receber uma infração leve",
    "Vender o veículo"
   ],
   "c": 0,
   "e": "Art. 268: o curso de reciclagem é exigido de quem for suspenso, de quem contribuiu para acidente grave, de quem foi condenado por crime de trânsito, entre outros casos."
  },
  {
   "m": "Legislação",
   "p": "Deixar de dar preferência ao pedestre que ainda não concluiu a travessia, mesmo com sinal verde para o veículo, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 214, II: se o sinal abriu para você, mas o pedestre ainda está atravessando, espere. Não esperar é gravíssima."
  },
  {
   "m": "Legislação",
   "p": "Uma multa de R$ 130,16, sem multiplicador, corresponde a uma infração de natureza:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "R$ 130,16 é o valor da infração média, que também gera 4 pontos. Leve = R$ 88,38; grave = R$ 195,23; gravíssima = R$ 293,47."
  },
  {
   "m": "Legislação",
   "p": "A categoria A habilita a conduzir:",
   "a": [
    "Veículos motorizados de 2 ou 3 rodas, com ou sem carro lateral",
    "Automóveis de até 3.500 kg",
    "Micro-ônibus de até 20 lugares",
    "Caminhões leves"
   ],
   "c": 0,
   "e": "Art. 143, I: categoria A = motocicletas, motonetas, triciclos e similares (2 ou 3 rodas), com ou sem side-car."
  },
  {
   "m": "Legislação",
   "p": "Conduzir veículo sem qualquer uma das placas de identificação é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 230, IV: faltar qualquer placa é gravíssima, com remoção do veículo. Placa sem legibilidade ou visibilidade também é gravíssima (art. 230, VI)."
  },
  {
   "m": "Legislação",
   "p": "As marcas de canalização (área 'zebrada' com linhas inclinadas, como na saída de viadutos) servem para:",
   "a": [
    "Marcar local de ultrapassagem",
    "Orientar o fluxo e marcar área onde não se circula",
    "Indicar vaga especial de estacionamento para idosos",
    "Indicar área de embarque de ônibus"
   ],
   "c": 1,
   "e": "O zebrado de canalização desenha o caminho certo e marca uma área 'proibida' para os veículos. Não se deve transitar, parar nem estacionar sobre ele."
  },
  {
   "m": "Legislação",
   "p": "Em um cruzamento, há uma área com linhas amarelas cruzadas formando um quadriculado. O condutor:",
   "a": [
    "Deve buzinar ao passar por ela",
    "Deve parar sobre ela até o sinal abrir",
    "Pode estacionar rapidamente ali",
    "Não deve parar o veículo sobre essa área"
   ],
   "c": 3,
   "e": "É a marcação de área de conflito. Ela lembra que o cruzamento não pode ficar bloqueado: só entre se tiver espaço para sair do outro lado."
  },
  {
   "m": "Legislação",
   "p": "Estacionar em vaga reservada a idosos ou pessoas com deficiência, sem a credencial, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 181, XX: gravíssima (7 pontos, R$ 293,47), com remoção do veículo. Desde 2016 deixou de ser leve e passou a gravíssima."
  },
  {
   "m": "Legislação",
   "p": "Esta placa indica:",
   "a": [
    "Entroncamento lateral",
    "Proibido trânsito de veículos",
    "Cruzamento de vias",
    "Hospital próximo"
   ],
   "c": 2,
   "e": "Losango amarelo com duas linhas pretas formando uma cruz: cruzamento de vias à frente. Atenção redobrada com quem vem pela outra via.",
   "placa": "cruzamento"
  },
  {
   "m": "Direção defensiva",
   "p": "Em uma subida íngreme atrás de um caminhão lento, a atitude mais segura é:",
   "a": [
    "Ultrapassar antes do topo, enquanto ele está lento",
    "Usar o acostamento da subida para passar",
    "Colar na traseira dele para forçar a passagem",
    "Esperar um trecho com visibilidade para ultrapassar"
   ],
   "c": 3,
   "e": "Antes do topo não se vê quem vem do outro lado (aclive sem visibilidade, art. 32 do CTB). Espere um trecho com visão clara."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao seguir um caminhão grande, manter maior distância também serve para:",
   "a": [
    "Economizar combustível aproveitando o vácuo dele",
    "Ver melhor a via e ser visto pelos espelhos dele",
    "Facilitar a ultrapassagem dele pela direita",
    "Evitar o barulho do motor e a fumaça do escapamento"
   ],
   "c": 1,
   "e": "Colado no caminhão você não vê nada à frente e fica fora do campo dos espelhos dele. Mais distância dá visão e tempo de reação."
  },
  {
   "m": "Direção defensiva",
   "p": "O farol alto de um veículo atrás reflete no seu retrovisor interno e ofusca você. Uma boa medida é:",
   "a": [
    "Usar a posição antiofuscante do retrovisor interno",
    "Frear bruscamente para ele baixar o farol",
    "Acender o farol alto também, para revidar",
    "Desligar os seus faróis por alguns instantes"
   ],
   "c": 0,
   "e": "Muitos retrovisores internos têm uma alavanca que muda o ângulo e reduz o brilho. Frear de repente pode causar batida traseira."
  },
  {
   "m": "Direção defensiva",
   "p": "Usar o celular ao volante, mesmo para ler uma mensagem rápida, é perigoso porque:",
   "a": [
    "Causa interferência no sistema eletrônico dos freios",
    "Tira os olhos da via enquanto o carro anda",
    "Só é perigoso em rodovias, onde a velocidade é maior",
    "Descarrega a bateria do carro e prejudica o alternador"
   ],
   "c": 1,
   "e": "A 60 km/h o carro anda cerca de 17 metros por segundo. Dois segundos olhando o celular são mais de 30 metros sem ver a via."
  },
  {
   "m": "Direção defensiva",
   "p": "Motoristas jovens e recém-habilitados se envolvem mais em acidentes principalmente por causa de:",
   "a": [
    "Medo exagerado de dirigir em rodovias",
    "Excesso de confiança e pouca experiência",
    "Reflexos muito lentos para a idade que têm",
    "Visão pior que a dos condutores idosos"
   ],
   "c": 1,
   "e": "Os jovens têm bons reflexos, mas pouca experiência e tendência a subestimar riscos e exceder velocidade. A prudência compensa a falta de prática."
  },
  {
   "m": "Direção defensiva",
   "p": "Além de revisar o veículo, faz parte da preparação de uma viagem segura:",
   "a": [
    "Viajar logo após uma noite sem dormir para pegar estrada livre",
    "Sair sem destino definido para ganhar tempo",
    "Levar bebida energética para não precisar parar",
    "Planejar a rota, prever paradas para descanso e dormir bem antes"
   ],
   "c": 3,
   "e": "Conhecer o trajeto, prever paradas e começar a viagem descansado reduz a pressa e a fadiga. Energético não substitui o sono."
  },
  {
   "m": "Direção defensiva",
   "p": "Se o carro 'puxa' para um lado em reta e o volante trepida em certa velocidade, é sinal de que provavelmente é preciso:",
   "a": [
    "Completar a água do radiador",
    "Trocar as palhetas do limpador",
    "Fazer alinhamento e balanceamento",
    "Trocar o óleo e o filtro do motor"
   ],
   "c": 2,
   "e": "Carro puxando indica desalinhamento ou pneu com calibragem diferente; trepidação no volante costuma ser falta de balanceamento. Isso gasta os pneus e reduz a estabilidade."
  },
  {
   "m": "Direção defensiva",
   "p": "Um bebê-conforto virado para trás NUNCA deve ser instalado:",
   "a": [
    "Preso com o cinto de três pontos do veículo",
    "No banco traseiro, atrás do banco do motorista",
    "No banco da frente com airbag ativado",
    "No banco traseiro, na posição do meio"
   ],
   "c": 2,
   "e": "O airbag abre com muita força, justamente onde fica a cabeça do bebê no assento virado para trás. Por isso, criança deve ir atrás; no banco da frente com airbag ativo, nunca."
  },
  {
   "m": "Primeiros socorros",
   "p": "Associe corretamente: SAMU, Bombeiros e Polícia Rodoviária Federal são, respectivamente:",
   "a": [
    "190, 193 e 192",
    "192, 193 e 191",
    "192, 191 e 193",
    "193, 192 e 190"
   ],
   "c": 1,
   "e": "SAMU 192, Bombeiros 193, PRF 191. A PM é 190 e a Defesa Civil é 199."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em uma suspeita de fratura no braço, o socorrista leigo deve:",
   "a": [
    "Imobilizar o braço na posição em que foi encontrado",
    "Puxar o braço com firmeza para colocar o osso no lugar certo",
    "Pedir que a vítima mexa o braço para testar",
    "Massagear o local para aliviar a dor"
   ],
   "c": 0,
   "e": "Nunca tente colocar o osso no lugar. Imobilize na posição encontrada, com talas improvisadas, para evitar mais lesões."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao fazer compressão em um ferimento que sangra, o pano ficou encharcado. O socorrista deve:",
   "a": [
    "Colocar outro pano por cima, sem retirar o primeiro",
    "Retirar o pano encharcado e lavar bem o ferimento com água",
    "Trocar o pano a cada minuto",
    "Parar a compressão para o sangue coagular"
   ],
   "c": 0,
   "e": "Retirar o pano encharcado desfaz o coágulo que está se formando. Coloque outro pano por cima e continue pressionando."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao acionar o socorro, também é importante avisar se há:",
   "a": [
    "Lojas, postos e restaurantes abertos nas proximidades",
    "Riscos no local, como fogo, vazamento ou produtos perigosos",
    "Placas de propaganda e outdoors perto do local",
    "Outros motoristas parados no acostamento tirando fotos do acidente"
   ],
   "c": 1,
   "e": "Riscos como incêndio, vazamento de combustível ou carga perigosa mudam o tipo de equipe enviada, por exemplo, os Bombeiros."
  },
  {
   "m": "Meio ambiente",
   "p": "Um caminhão a diesel soltando muita fumaça preta indica, em geral:",
   "a": [
    "Motor bem regulado, funcionando de forma econômica",
    "Queima incompleta, com motor desregulado ou filtro sujo",
    "Excesso de óleo no câmbio, sem relação com o motor",
    "Pneus com calibragem acima do recomendado"
   ],
   "c": 1,
   "e": "Fumaça preta é sinal de combustão incompleta: excesso de combustível, bicos injetores desregulados ou filtro de ar entupido. Polui e desperdiça diesel."
  },
  {
   "m": "Meio ambiente",
   "p": "A bateria velha do carro deve ser:",
   "a": [
    "Enterrada em local afastado para não vazar",
    "Aberta para reaproveitar o líquido interno",
    "Jogada no lixo comum, bem embalada",
    "Devolvida ao revendedor ou à assistência técnica"
   ],
   "c": 3,
   "e": "Baterias usadas devem voltar ao revendedor, que as encaminha para reciclagem. Nunca abra nem jogue no lixo comum."
  },
  {
   "m": "Meio ambiente",
   "p": "O condutor que planeja o trajeto antes de sair, evitando horários e vias congestionadas:",
   "a": [
    "Gasta mais combustível, pois sempre roda mais",
    "Aumenta o desgaste do motor e dos freios",
    "Economiza combustível e reduz a emissão de poluentes",
    "Não tem nenhum ganho ambiental ou econômico"
   ],
   "c": 2,
   "e": "Menos tempo parado no trânsito e menos voltas desnecessárias significam menos combustível queimado e menos poluição."
  },
  {
   "m": "Mecânica básica",
   "p": "Ao trocar um pneu, os parafusos da roda devem ser afrouxados:",
   "a": [
    "Somente após retirar a roda do cubo",
    "Com o motor ligado e o freio de mão solto",
    "Antes de levantar o veículo, com a roda ainda no chão",
    "Depois de levantar totalmente o veículo com o macaco"
   ],
   "c": 2,
   "e": "Com a roda no chão ela não gira e você consegue soltar os parafusos. Depois levante o carro e termine de retirá-los."
  },
  {
   "m": "Mecânica básica",
   "p": "A correia dentada do motor tem a função de:",
   "a": [
    "Sincronizar o virabrequim com o comando de válvulas",
    "Carregar a bateria quando o motor está desligado",
    "Acionar o compressor do ar-condicionado do veículo",
    "Transmitir a força do motor às rodas traseiras"
   ],
   "c": 0,
   "e": "Ela faz as válvulas abrirem e fecharem no momento certo em relação aos pistões. Fora de sincronia, o motor não funciona."
  },
  {
   "m": "Mecânica básica",
   "p": "O pneu está gasto apenas de um lado da banda (só a parte interna ou só a externa). A causa provável é:",
   "a": [
    "Filtro de combustível sujo",
    "Óleo do motor vencido",
    "Bateria fraca",
    "Desalinhamento da direção"
   ],
   "c": 3,
   "e": "Com a geometria errada a roda trabalha 'inclinada' e apoia mais de um lado. O alinhamento corrige isso."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 5,
 "q": [
  {
   "m": "Legislação",
   "p": "A cor das marcas de canalização (zebrado) depende do fluxo. Quando separa correntes de tráfego de sentidos OPOSTOS, ela é:",
   "a": [
    "Azul",
    "Branca",
    "Vermelha",
    "Amarela"
   ],
   "c": 3,
   "e": "A regra das cores vale também para o zebrado: amarelo separa sentidos opostos, branco separa correntes do mesmo sentido."
  },
  {
   "m": "Legislação",
   "p": "Pode ser obrigado a fazer curso de reciclagem, independentemente de processo judicial, o condutor que:",
   "a": [
    "Pagou a multa com 20% de desconto",
    "Se envolveu em acidente grave para o qual contribuiu",
    "Mudou de endereço sem avisar",
    "Comprou um veículo usado"
   ],
   "c": 1,
   "e": "Art. 268, III: o condutor envolvido em acidente grave para o qual tenha contribuído deve fazer reciclagem, mesmo sem processo na Justiça."
  },
  {
   "m": "Legislação",
   "p": "Dirigir veículo de categoria diferente da sua habilitação (ex.: moto tendo só a categoria B) é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 162, III: conduzir veículo de categoria diferente da habilitada é gravíssima, com multa multiplicada por 2 e retenção do veículo."
  },
  {
   "m": "Legislação",
   "p": "Na placa padrão Mercosul, os caracteres de um veículo PARTICULAR são na cor:",
   "a": [
    "Preta",
    "Vermelha",
    "Verde",
    "Azul"
   ],
   "c": 0,
   "e": "Na placa Mercosul, o fundo é branco e a cor dos caracteres indica a categoria: preto = particular; vermelho = aluguel/comercial; azul = oficial."
  },
  {
   "m": "Legislação",
   "p": "A faixa de travessia de pedestres do tipo 'zebrada' é pintada com faixas:",
   "a": [
    "Brancas, paralelas ao eixo da via",
    "Amarelas, perpendiculares ao meio-fio",
    "Vermelhas e brancas alternadas",
    "Azuis, com o símbolo de pedestre"
   ],
   "c": 0,
   "e": "A faixa de pedestres é branca. No modelo zebrado, os retângulos ficam no mesmo sentido em que os carros andam, formando as 'listras' que atravessam a rua."
  },
  {
   "m": "Legislação",
   "p": "O condutor que coloca o braço esquerdo para fora da janela, estendido na horizontal, está indicando que vai:",
   "a": [
    "Virar à direita",
    "Ultrapassar pela direita",
    "Virar à esquerda",
    "Diminuir a velocidade ou parar"
   ],
   "c": 2,
   "e": "Braço esquerdo esticado na horizontal = vou dobrar à esquerda. É usado quando a seta (pisca) não funciona ou para reforçar a sinalização."
  },
  {
   "m": "Legislação",
   "p": "Reincidir, dentro de 12 meses, na infração de dirigir sob a influência de álcool leva à:",
   "a": [
    "Apenas uma nova advertência por escrito",
    "Somente mais 7 pontos no prontuário",
    "Suspensão de 30 dias",
    "Cassação da CNH, além de multa em dobro"
   ],
   "c": 3,
   "e": "Art. 263, II e art. 165, parágrafo único: na reincidência em 12 meses a multa é aplicada em dobro (R$ 5.869,40) e a CNH é cassada."
  },
  {
   "m": "Legislação",
   "p": "Executar operação de RETORNO em local proibido pela sinalização é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 206: retorno proibido é gravíssima. Cuidado com a pegadinha: CONVERSÃO (virar à esquerda ou à direita) em local proibido é grave (art. 207)."
  },
  {
   "m": "Legislação",
   "p": "Seguir uma ambulância em serviço de urgência, aproveitando a passagem aberta por ela, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 190: seguir veículo de emergência com sirene e luz ligadas é infração grave. A prioridade é só dele, não de quem vem atrás."
  },
  {
   "m": "Legislação",
   "p": "Diante desta placa, mesmo sem nenhum veículo à vista na via transversal, o condutor deve:",
   "a": [
    "Reduzir a velocidade e seguir se a via estiver livre",
    "Parar apenas se houver pedestres",
    "Parar o veículo totalmente antes de prosseguir",
    "Buzinar e cruzar com cuidado"
   ],
   "c": 2,
   "e": "A placa PARE (R-1) obriga a parada total, sempre. Só depois de parar o condutor verifica se é seguro seguir. Reduzir e passar devagar não basta.",
   "placa": "pare"
  },
  {
   "m": "Legislação",
   "p": "Conduzir veículo que não esteja registrado ou devidamente licenciado é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 230, V: veículo sem registro ou sem licenciamento é gravíssima, com remoção do veículo. O licenciamento é renovado todo ano."
  },
  {
   "m": "Legislação",
   "p": "Transportar na motocicleta criança menor de 10 anos é infração:",
   "a": [
    "Permitida, se a criança usar capacete",
    "Gravíssima, com suspensão do direito de dirigir",
    "Leve, com advertência",
    "Média, com retenção do veículo"
   ],
   "c": 1,
   "e": "Art. 244, V: o passageiro de moto deve ter 10 anos ou mais e condições de cuidar da própria segurança. Levar criança menor de 10 anos é gravíssima, com suspensão."
  },
  {
   "m": "Direção defensiva",
   "p": "Dirigir à noite exige velocidade menor principalmente porque:",
   "a": [
    "Os pneus esfriam e perdem aderência à noite",
    "O motor perde potência com o ar mais frio",
    "É proibido passar de 60 km/h depois das 18h",
    "A visão fica limitada ao alcance dos faróis"
   ],
   "c": 3,
   "e": "O farol ilumina só alguns metros à frente. Em velocidade alta, quando o obstáculo aparece já não dá para parar dentro da área iluminada."
  },
  {
   "m": "Direção defensiva",
   "p": "Sob granizo forte, a atitude mais segura é:",
   "a": [
    "Reduzir e, se possível, parar em local seguro e coberto",
    "Parar embaixo da primeira árvore, mesmo sobre a pista",
    "Ligar o farol alto para enxergar melhor através do gelo",
    "Acelerar para sair o quanto antes da área do temporal"
   ],
   "c": 0,
   "e": "Granizo reduz a visibilidade e a aderência e pode quebrar vidros. Reduza e procure abrigo seguro, como posto ou cobertura, fora do fluxo."
  },
  {
   "m": "Direção defensiva",
   "p": "Direção defensiva é a forma de dirigir que:",
   "a": [
    "Dá ao condutor preferência sobre os que dirigem sem cuidado",
    "Permite chegar mais rápido, aproveitando todos os espaços livres da via",
    "Evita acidentes mesmo com erros alheios e condições ruins",
    "É exigida só em rodovias e estradas, não na cidade"
   ],
   "c": 2,
   "e": "Dirigir defensivamente é se antecipar ao perigo para evitar acidentes, mesmo quando os outros erram e as condições (tempo, via, luz) não ajudam."
  },
  {
   "m": "Direção defensiva",
   "p": "Um condutor irritado após uma discussão deve, antes de dirigir:",
   "a": [
    "Buzinar para avisar aos outros que está nervoso",
    "Acalmar-se primeiro, pois a emoção tira a atenção",
    "Dirigir mais rápido para descarregar a tensão acumulada",
    "Ligar o som bem alto para esquecer a discussão"
   ],
   "c": 1,
   "e": "Raiva e ansiedade reduzem a atenção e aumentam a agressividade. Respire, espere se acalmar ou peça para outra pessoa dirigir."
  },
  {
   "m": "Direção defensiva",
   "p": "Palhetas do limpador de para-brisa ressecadas ou gastas devem ser trocadas porque:",
   "a": [
    "Descarregam a bateria com o carro desligado",
    "Deixam faixas e prejudicam a visão na chuva",
    "Fazem o motor esquentar além do normal",
    "Aumentam o consumo de combustível do motor"
   ],
   "c": 1,
   "e": "Palheta gasta espalha a água e deixa faixas no vidro, atrapalhando a visão, principalmente à noite e na chuva. Visibilidade é condição básica de segurança."
  },
  {
   "m": "Direção defensiva",
   "p": "Com o carro parado no acostamento por causa de uma pane, os passageiros devem:",
   "a": [
    "Ficar em pé atrás do carro, na beira da pista",
    "Sair pelo lado do acostamento e se afastar",
    "Sair pelo lado do motorista e esperar junto ao carro",
    "Ficar dentro do veículo, com o cinto afivelado"
   ],
   "c": 1,
   "e": "Um veículo pode bater no carro parado. Os ocupantes devem sair pelo lado oposto ao trânsito e esperar longe da pista, de preferência atrás da defensa (guard-rail)."
  },
  {
   "m": "Direção defensiva",
   "p": "Para a gestante, o uso correto do cinto de segurança é:",
   "a": [
    "Faixa de baixo sobre o meio da barriga, no umbigo",
    "Apenas a faixa diagonal, sem usar a abdominal",
    "Faixa de baixo sob a barriga, apoiada no quadril",
    "Dispensado durante toda a gravidez, por lei"
   ],
   "c": 2,
   "e": "Gestante também é obrigada a usar o cinto. A faixa de baixo passa sob a barriga, apoiada no quadril, e a diagonal entre os seios, protegendo mãe e bebê."
  },
  {
   "m": "Direção defensiva",
   "p": "Qual atitude é a mais segura para quem vai a uma festa e pretende beber?",
   "a": [
    "Voltar dirigindo pelas ruas com menos fiscalização",
    "Beber e esperar uma hora antes de pegar o volante",
    "Beber pouco e voltar dirigindo devagar, pela direita",
    "Combinar uma carona com quem não vai beber"
   ],
   "c": 3,
   "e": "Quem bebe não dirige. Planejar antes quem vai dirigir (o 'motorista da vez') ou usar transporte é a única opção segura, já que o tempo para eliminar o álcool varia muito."
  },
  {
   "m": "Primeiros socorros",
   "p": "Para chamar a Polícia Militar, o número de emergência é:",
   "a": [
    "190",
    "191",
    "192",
    "193"
   ],
   "c": 0,
   "e": "190 = Polícia Militar. Lembre a sequência: 190 PM, 191 PRF, 192 SAMU, 193 Bombeiros."
  },
  {
   "m": "Primeiros socorros",
   "p": "Enquanto aguarda os Bombeiros, o leigo pode ajudar uma vítima consciente presa nas ferragens:",
   "a": [
    "Conversando com ela e observando se continua respirando",
    "Dando água e comida para que ela tenha forças",
    "Pedindo que ela force o corpo aos poucos para tentar sair sozinha",
    "Retirando o banco do carro com ela sentada nele"
   ],
   "c": 0,
   "e": "Manter a vítima calma e acompanhar a consciência e a respiração é a melhor ajuda. Nada de líquidos nem esforço para sair."
  },
  {
   "m": "Primeiros socorros",
   "p": "Depois que a convulsão termina e a pessoa está respirando, sem suspeita de trauma, o leigo pode:",
   "a": [
    "Sacudi-la para que acorde rápido",
    "Dar água com açúcar imediatamente, mesmo sonolenta",
    "Virá-la de lado, para a saliva escorrer",
    "Colocá-la em pé para andar"
   ],
   "c": 2,
   "e": "De lado (posição lateral de segurança), a saliva ou vômito escorre e não vai para os pulmões. Deixe-a descansar e não dê nada pela boca."
  },
  {
   "m": "Primeiros socorros",
   "p": "O principal objetivo de sinalizar o local de um acidente é:",
   "a": [
    "Impedir que os curiosos tirem fotos",
    "Mostrar aos outros quem foi o culpado",
    "Avisar a polícia e a imprensa de que houve um acidente na via",
    "Evitar que outros veículos causem novos acidentes"
   ],
   "c": 3,
   "e": "Sinalizar protege vítimas, socorristas e outros motoristas, evitando um segundo acidente no mesmo local."
  },
  {
   "m": "Meio ambiente",
   "p": "Perto de escolas, em horário de entrada e saída de alunos, o condutor deve:",
   "a": [
    "Manter a velocidade da via e buzinar para avisar",
    "Estacionar em fila dupla para agilizar o embarque",
    "Ultrapassar os veículos parados para não atrasar",
    "Reduzir a velocidade e ter mais atenção às crianças"
   ],
   "c": 3,
   "e": "Crianças são imprevisíveis e podem atravessar correndo. Reduza a velocidade, respeite a sinalização e não pare em fila dupla."
  },
  {
   "m": "Meio ambiente",
   "p": "O smog fotoquímico, névoa poluente comum nas grandes cidades, forma-se quando a luz do sol reage com:",
   "a": [
    "Vapor de água e oxigênio",
    "Óxidos de nitrogênio e hidrocarbonetos",
    "Gás carbônico e nitrogênio do ar",
    "Areia e poeira de obras"
   ],
   "c": 1,
   "e": "Sob o sol, os NOx e os hidrocarbonetos do escapamento reagem e formam ozônio e outros poluentes, a névoa acinzentada chamada smog."
  },
  {
   "m": "Meio ambiente",
   "p": "Deixar o carro 'só um minutinho' em vaga de pessoa com deficiência, sem ter direito a ela:",
   "a": [
    "É falta de cidadania e infração de trânsito",
    "É permitido se for por menos de 5 minutos",
    "Só é proibido em estacionamento de shopping",
    "É permitido com o pisca-alerta ligado"
   ],
   "c": 0,
   "e": "Não existe tolerância: estacionar na vaga sem credencial é gravíssimo, mesmo por pouco tempo. Pisca-alerta não autoriza nada."
  },
  {
   "m": "Mecânica básica",
   "p": "Em uma frenagem de emergência em veículo com ABS, o condutor deve:",
   "a": [
    "Bombear o pedal várias vezes seguidas",
    "Puxar o freio de mão com toda a força",
    "Desligar o motor antes de começar a frear",
    "Pisar firme e manter o pedal pressionado"
   ],
   "c": 3,
   "e": "O próprio ABS faz o 'bombeamento' muitas vezes por segundo. Uma vibração no pedal é normal; não alivie o pé."
  },
  {
   "m": "Mecânica básica",
   "p": "Com o motor ligado, o ponteiro da temperatura chegou à faixa vermelha. O correto é:",
   "a": [
    "Jogar água fria diretamente sobre o motor quente",
    "Parar em local seguro, desligar e esperar esfriar",
    "Abrir a tampa do radiador e completar com água",
    "Acelerar bastante para a bomba d'água girar mais"
   ],
   "c": 1,
   "e": "Continuar rodando superaquecido pode empenar o cabeçote e fundir o motor. Pare com segurança e só verifique o líquido com o motor frio."
  },
  {
   "m": "Mecânica básica",
   "p": "Ao recolocar a roda, os parafusos devem ser apertados:",
   "a": [
    "Em sequência cruzada (alternada)",
    "Apenas dois, deixando os outros soltos",
    "Todos de uma vez, só o primeiro com força",
    "Em sentido horário, sem aperto final"
   ],
   "c": 0,
   "e": "O aperto em cruz assenta a roda por igual. Dê o aperto final com o carro já apoiado no chão."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 6,
 "q": [
  {
   "m": "Legislação",
   "p": "Qual destas opções NÃO faz mais parte da lista de penalidades do CTB, por ter sido revogada?",
   "a": [
    "Apreensão do veículo",
    "Advertência por escrito",
    "Multa",
    "Frequência em curso de reciclagem"
   ],
   "c": 0,
   "e": "A apreensão do veículo deixou de ser penalidade com a Lei 13.281/2016. Hoje o veículo pode ser removido ou retido, que são medidas administrativas."
  },
  {
   "m": "Legislação",
   "p": "Um semáforo está apagado por falta de energia, sem agente no local. O condutor deve:",
   "a": [
    "Seguir as placas e as regras de preferência",
    "Considerar a via sempre como preferencial",
    "Parar e esperar a energia voltar",
    "Passar direto, pois sem luz não há nenhuma regra"
   ],
   "c": 0,
   "e": "Sem semáforo funcionando, valem as demais sinalizações (placas, marcas) e as regras de preferência do CTB, com prudência redobrada no cruzamento."
  },
  {
   "m": "Legislação",
   "p": "A via urbana sem interseções em nível, sem acesso direto aos lotes e sem travessia de pedestres em nível é a via:",
   "a": [
    "De trânsito rápido",
    "Coletora",
    "Local",
    "Arterial"
   ],
   "c": 0,
   "e": "Via de trânsito rápido: acessos especiais, trânsito livre, sem cruzamentos em nível e sem travessia de pedestres no mesmo nível (ex.: marginais, vias expressas)."
  },
  {
   "m": "Legislação",
   "p": "Esta placa indica:",
   "a": [
    "Proibido virar à esquerda",
    "Via sem saída",
    "Proibido retornar à esquerda",
    "Retorno obrigatório"
   ],
   "c": 2,
   "e": "R-5a: a seta faz a curva em 'U' para a esquerda e está cortada pela tarja. Proíbe o retorno (dar a volta), não a conversão comum.",
   "placa": "proibido_retornar_esq"
  },
  {
   "m": "Legislação",
   "p": "Segundo o CTB, as vias URBANAS classificam-se em:",
   "a": [
    "Expressa, rápida e lenta",
    "Rodovia, estrada, avenida e rua",
    "Trânsito rápido, arterial, coletora e local",
    "Principal, secundária e terciária"
   ],
   "c": 2,
   "e": "Art. 60: urbanas = trânsito rápido, arterial, coletora e local. Rurais = rodovias e estradas."
  },
  {
   "m": "Legislação",
   "p": "A penalidade de suspensão ou proibição de obter a permissão ou a habilitação, imposta como pena por crime de trânsito, dura:",
   "a": [
    "De 10 a 20 anos",
    "Para sempre, em qualquer caso",
    "De 2 meses a 5 anos",
    "De 1 a 30 dias"
   ],
   "c": 2,
   "e": "Art. 293: a suspensão ou proibição aplicada pelo juiz em crime de trânsito tem duração de 2 meses a 5 anos."
  },
  {
   "m": "Legislação",
   "p": "O agente, à noite, estende o braço horizontalmente agitando uma luz vermelha. Isso é ordem de:",
   "a": [
    "Parada de quem recebe a luz",
    "Acender o farol alto e seguir",
    "Siga com cuidado pela direita",
    "Diminuir a velocidade"
   ],
   "c": 0,
   "e": "A luz vermelha agitada é usada principalmente à noite e indica parada para os veículos na direção em que ela está apontada."
  },
  {
   "m": "Legislação",
   "p": "Estacionar em desacordo com as condições desta placa (por exemplo, sem o cartão ou além do tempo permitido) é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 0,
   "e": "É a R-6b (estacionamento regulamentado, como zona azul). Descumprir as condições é leve (art. 181, XVII), com remoção do veículo.",
   "placa": "estacionamento_regulamentado"
  },
  {
   "m": "Legislação",
   "p": "Desobedecer às ordens dadas por agente de trânsito é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 195 do CTB: desobedecer às ordens da autoridade de trânsito ou de seus agentes é infração grave (5 pontos)."
  },
  {
   "m": "Legislação",
   "p": "Ao ouvir a sirene de um veículo de emergência se aproximando, o pedestre deve:",
   "a": [
    "Fazer sinal para o veículo parar",
    "Atravessar rapidamente antes que ele chegue",
    "Continuar a travessia normalmente",
    "Aguardar na calçada e só atravessar depois que ele passar"
   ],
   "c": 3,
   "e": "Art. 29, VII, b: os pedestres, ao ouvirem o alarme sonoro, devem aguardar no passeio e só atravessar depois que o veículo passar."
  },
  {
   "m": "Legislação",
   "p": "Antes de mudar de faixa, o condutor deve:",
   "a": [
    "Certificar-se de que pode fazê-lo sem perigo e sinalizar com antecedência",
    "Acelerar e mudar o mais rápido possível",
    "Buzinar para avisar os demais",
    "Sinalizar só depois de entrar na outra faixa"
   ],
   "c": 0,
   "e": "Arts. 34 e 35: antes de qualquer manobra, verifique (espelhos e ponto cego) se é seguro e ligue a seta com antecedência."
  },
  {
   "m": "Legislação",
   "p": "É uma MEDIDA ADMINISTRATIVA, e não uma penalidade:",
   "a": [
    "Cassação da CNH",
    "Advertência por escrito",
    "Remoção do veículo",
    "Multa"
   ],
   "c": 2,
   "e": "Medidas administrativas (art. 269) servem para corrigir a situação na hora: retenção, remoção, recolhimento de documentos, teste de alcoolemia. Multa, advertência e cassação são penalidades."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao se aproximar de um ciclista na mesma faixa, sem espaço para ultrapassá-lo com segurança, você deve:",
   "a": [
    "Esperar atrás dele até poder ultrapassar com segurança",
    "Passar pelo acostamento, já que ele ocupa a faixa",
    "Passar mesmo assim, bem devagar e bem perto dele",
    "Buzinar até que ele saia da via e libere a faixa"
   ],
   "c": 0,
   "e": "A bicicleta tem direito de usar a via. Se não há como guardar distância lateral segura, espere com paciência."
  },
  {
   "m": "Direção defensiva",
   "p": "A força que tende a jogar o carro para fora da curva aumenta principalmente com:",
   "a": [
    "O uso do cinto pelos ocupantes",
    "O aumento da velocidade",
    "A cor e o tamanho da carroceria",
    "Os faróis acesos durante o dia"
   ],
   "c": 1,
   "e": "Quanto maior a velocidade (e mais fechada a curva), maior a força que empurra o carro para fora. Por isso a velocidade deve ser reduzida antes."
  },
  {
   "m": "Direção defensiva",
   "p": "Diante de um veículo parado na frente de uma faixa de pedestres para dar passagem, o condutor da faixa ao lado deve:",
   "a": [
    "Buzinar para que o veículo parado siga em frente",
    "Parar também, pois pode haver pedestre à frente dele",
    "Ultrapassá-lo pela outra faixa, já que ela está livre",
    "Desviar pela calçada para não ficar esperando"
   ],
   "c": 1,
   "e": "O carro parado pode estar esperando um pedestre que você não vê, escondido à frente dele. Pare também: o pedestre na faixa tem preferência (art. 214) e ultrapassar ali é muito perigoso."
  },
  {
   "m": "Direção defensiva",
   "p": "Cortar caminho pela contramão em uma curva sem visibilidade é perigoso porque:",
   "a": [
    "Gasta mais pneu e desalinha a direção do veículo",
    "Danifica a sinalização pintada no centro da pista",
    "Aumenta o consumo de combustível do veículo",
    "Pode causar batida de frente com quem vem"
   ],
   "c": 3,
   "e": "Na curva fechada você não vê quem vem do outro lado. Invadir a contramão ali é um convite à batida de frente."
  },
  {
   "m": "Direção defensiva",
   "p": "Antes de dirigir, quem começou a tomar um medicamento novo deve:",
   "a": [
    "Dirigir normalmente, pois remédio com receita nunca atrapalha",
    "Tomar um café forte junto para cortar qualquer efeito",
    "Verificar na bula ou com o médico se ele dá sono",
    "Tomar o remédio sempre só depois de chegar ao destino"
   ],
   "c": 2,
   "e": "Vários remédios (calmantes, antialérgicos, relaxantes musculares, alguns para dor) causam sonolência. A bula costuma avisar sobre operar máquinas e dirigir; na dúvida, consulte o médico."
  },
  {
   "m": "Direção defensiva",
   "p": "O bebê-conforto, usado para bebês, deve ser instalado:",
   "a": [
    "No colo de um adulto que esteja usando o cinto",
    "Solto sobre o banco, sem o cinto do carro",
    "De costas para o movimento, no banco de trás",
    "Virado para a frente, no banco do carona"
   ],
   "c": 2,
   "e": "O bebê-conforto fica de costas para o movimento (virado para trás). Assim, numa freada ou batida, as costas do bebê absorvem o impacto e o pescoço, ainda frágil, fica protegido."
  },
  {
   "m": "Direção defensiva",
   "p": "Transportar criança sem observar as normas de segurança (dispositivo de retenção adequado) é infração:",
   "a": [
    "Leve, com multa e orientação ao condutor",
    "Média, com multa e advertência por escrito",
    "Grave, sem nenhuma medida administrativa",
    "Gravíssima, com retenção do veículo"
   ],
   "c": 3,
   "e": "O art. 168 do CTB prevê infração gravíssima para quem transporta criança sem observar as normas de segurança, com retenção do veículo até que a situação seja regularizada."
  },
  {
   "m": "Direção defensiva",
   "p": "Com o passar dos anos, é comum o condutor idoso apresentar:",
   "a": [
    "Maior sensibilidade a sons agudos e sirenes",
    "Visão noturna pior e reflexos mais lentos",
    "Reflexos mais rápidos por causa da experiência",
    "Melhora da visão noturna e menos ofuscamento"
   ],
   "c": 1,
   "e": "Com a idade, a visão noturna e a resistência ao ofuscamento diminuem e os reflexos ficam mais lentos. Por isso a CNH tem validade menor para quem tem mais idade e os exames são mais frequentes."
  },
  {
   "m": "Primeiros socorros",
   "p": "Se um veículo acidentado começar a pegar fogo no motor, o leigo deve:",
   "a": [
    "Abrir totalmente o capô de uma vez e jogar água",
    "Dar a partida no motor para tentar apagar o fogo",
    "Esperar o fogo crescer para então usar o extintor",
    "Usar o extintor só se for seguro e chamar o 193"
   ],
   "c": 3,
   "e": "Fogo deve ser combatido no início e com segurança. Se não for possível controlar, afaste-se e acione os Bombeiros (193)."
  },
  {
   "m": "Primeiros socorros",
   "p": "Por que não se deve retirar um objeto encravado no corpo da vítima?",
   "a": [
    "Porque ele serve como prova para a perícia",
    "Porque ele pode estar contendo uma hemorragia interna",
    "Porque isso só pode ser feito pela polícia no local",
    "Porque a vítima pode querer guardá-lo de lembrança"
   ],
   "c": 1,
   "e": "O objeto encravado muitas vezes funciona como tampão. Ao ser retirado fora do hospital, pode provocar sangramento intenso."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em um adulto, o pulso costuma ser verificado com mais facilidade:",
   "a": [
    "Na parte de trás do joelho, com a perna esticada",
    "No pescoço, ao lado da traqueia (pulso carotídeo)",
    "Na ponta do dedão do pé, embaixo da unha",
    "Na testa, logo acima das sobrancelhas"
   ],
   "c": 1,
   "e": "O pulso carotídeo, no pescoço, é o mais fácil de sentir em emergência. Use os dedos indicador e médio, nunca o polegar."
  },
  {
   "m": "Primeiros socorros",
   "p": "Durante a avaliação, a vítima de um acidente está inconsciente e não respira. O socorrista leigo deve:",
   "a": [
    "Dar água para a vítima voltar a respirar sozinha",
    "Pedir o socorro e iniciar compressões no centro do peito",
    "Esperar a ambulância chegar sem tocar na vítima, só observando",
    "Colocar a vítima sentada e abaná-la com uma revista"
   ],
   "c": 1,
   "e": "Vítima inconsciente e sem respiração está em parada cardiorrespiratória. Garanta o acionamento do 192 e comece as compressões torácicas."
  },
  {
   "m": "Meio ambiente",
   "p": "O catalisador, instalado no sistema de escapamento, serve para:",
   "a": [
    "Filtrar as impurezas do combustível no tanque",
    "Aumentar o ronco e a potência do motor",
    "Transformar gases tóxicos em gases menos nocivos",
    "Resfriar a água do sistema de arrefecimento"
   ],
   "c": 2,
   "e": "O catalisador converte CO, hidrocarbonetos e NOx em gás carbônico, vapor de água e nitrogênio, que são bem menos nocivos."
  },
  {
   "m": "Meio ambiente",
   "p": "Ao entrar em uma rua transversal, há pedestres atravessando essa rua. O condutor deve:",
   "a": [
    "Dar preferência aos pedestres que atravessam",
    "Passar rápido antes que cheguem ao meio",
    "Contornar os pedestres pela calçada",
    "Buzinar para que liberem a passagem"
   ],
   "c": 0,
   "e": "Quem faz a conversão deve dar preferência ao pedestre que atravessa a via em que vai entrar. Não fazer isso é infração grave (art. 214, V)."
  },
  {
   "m": "Meio ambiente",
   "p": "A escala usada na fiscalização para avaliar a fumaça preta de veículos a diesel chama-se:",
   "a": [
    "Escala Mercalli",
    "Escala Richter",
    "Escala Celsius",
    "Escala Ringelmann"
   ],
   "c": 3,
   "e": "A escala Ringelmann compara a cor da fumaça com tons de cinza: quanto mais escura, mais fuligem. Richter e Mercalli medem terremotos; Celsius, temperatura."
  },
  {
   "m": "Mecânica básica",
   "p": "Óleo do motor com aspecto leitoso, cor de café com leite, na vareta pode indicar:",
   "a": [
    "Excesso de combustível no tanque do veículo",
    "Mistura com líquido de arrefecimento",
    "Pneus com pressão abaixo da recomendada",
    "Óleo novo de boa qualidade e bem filtrado"
   ],
   "c": 1,
   "e": "Água ou aditivo misturado ao óleo deixa esse aspecto. Costuma indicar junta do cabeçote danificada, muitas vezes após superaquecimento."
  },
  {
   "m": "Mecânica básica",
   "p": "A luz de advertência da injeção eletrônica (desenho de um motor) acendeu e ficou acesa. O condutor deve:",
   "a": [
    "Completar o nível do líquido do radiador",
    "Procurar uma oficina para diagnóstico",
    "Ignorar, pois ela não indica problema",
    "Desligar e ligar a bateria para apagar a luz"
   ],
   "c": 1,
   "e": "Ela indica falha no gerenciamento do motor. Rodar assim pode aumentar consumo, poluição e danos. Se piscar, o problema é mais sério."
  },
  {
   "m": "Mecânica básica",
   "p": "Dirigir com o pé apoiado sobre o pedal da embreagem:",
   "a": [
    "Economiza combustível no trânsito da cidade",
    "Melhora a resposta do freio em emergências",
    "É recomendado para trocar marchas mais rápido",
    "Causa desgaste prematuro da embreagem"
   ],
   "c": 3,
   "e": "Mesmo um leve apoio faz o disco e o rolamento trabalharem e patinarem. O pé deve ir ao pedal só na hora de usar."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 7,
 "q": [
  {
   "m": "Legislação",
   "p": "O condutor ainda com Permissão para Dirigir (PPD) que comete uma infração GRAVÍSSIMA:",
   "a": [
    "Apenas paga a multa, sem outra consequência",
    "Não recebe a CNH definitiva e reinicia o processo de habilitação",
    "Recebe a CNH normalmente ao fim de 1 ano",
    "Tem a PPD prorrogada por mais 1 ano"
   ],
   "c": 1,
   "e": "Art. 148, §§ 3º e 4º: quem comete grave, gravíssima ou é reincidente em média durante a PPD não recebe a CNH e precisa reiniciar todo o processo."
  },
  {
   "m": "Legislação",
   "p": "É equipamento obrigatório do automóvel:",
   "a": [
    "Kit de primeiros socorros",
    "Extintor de incêndio",
    "Farol de neblina",
    "Triângulo de sinalização de emergência"
   ],
   "c": 3,
   "e": "O triângulo (dispositivo de sinalização refletora de emergência) é obrigatório. O kit de primeiros socorros não é exigido, e o extintor virou facultativo."
  },
  {
   "m": "Legislação",
   "p": "Fazer retorno em local proibido pela sinalização é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 206: retornar em local proibido pela sinalização é gravíssima (7 pontos). Não confunda com virar em local proibido, que é grave."
  },
  {
   "m": "Legislação",
   "p": "Em uma rodovia de pista dupla sem placa, um automóvel, em condições normais, não pode trafegar abaixo de:",
   "a": [
    "45 km/h",
    "50 km/h",
    "55 km/h",
    "60 km/h"
   ],
   "c": 2,
   "e": "Máxima para automóvel em pista dupla = 110 km/h. Mínima = metade = 55 km/h (art. 62). Cuidado para não usar o limite da pista simples (100)."
  },
  {
   "m": "Legislação",
   "p": "Ultrapassar veículos que estão parados em fila por causa de sinal luminoso, cancela ou bloqueio é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 211: grave. Furar a fila de veículos parados expõe pedestres e quem está atravessando a pista."
  },
  {
   "m": "Legislação",
   "p": "Braço esquerdo estendido para fora, voltado para baixo, com movimentos de cima para baixo, indica:",
   "a": [
    "Ultrapassagem permitida para quem vem atrás",
    "Pedido de socorro",
    "Virar à esquerda",
    "Diminuir a marcha ou parar"
   ],
   "c": 3,
   "e": "O movimento de 'abanar para baixo' avisa quem vem atrás que o veículo vai reduzir ou parar."
  },
  {
   "m": "Legislação",
   "p": "A CNH digital, no aplicativo oficial Carteira Digital de Trânsito:",
   "a": [
    "Vale apenas no estado onde foi emitida",
    "Só vale acompanhada da CNH impressa",
    "Tem a mesma validade jurídica da CNH impressa",
    "Substitui o documento do veículo (CRLV)"
   ],
   "c": 2,
   "e": "A CNH digital tem o mesmo valor da versão em papel e vale em todo o Brasil. Ela não substitui o CRLV, que é o documento do veículo."
  },
  {
   "m": "Legislação",
   "p": "Estacionar o veículo sobre a calçada ou sobre a faixa de pedestres é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 181, VIII: estacionar no passeio, na faixa de pedestres, em ciclovia, canteiros ou gramados é grave, com remoção do veículo."
  },
  {
   "m": "Legislação",
   "p": "Ultrapassar outro veículo pelo acostamento é infração:",
   "a": [
    "Média, com multa simples",
    "Grave, com multa simples",
    "Gravíssima, com multa x5",
    "Gravíssima, com multa x10"
   ],
   "c": 2,
   "e": "Art. 202: ultrapassar pelo acostamento ou em interseções e passagens de nível é gravíssima com multa x5 (R$ 1.467,35)."
  },
  {
   "m": "Legislação",
   "p": "Esta placa indica:",
   "a": [
    "Ponto de táxi",
    "Proibido parar e estacionar",
    "Estacionamento regulamentado",
    "Proibido estacionar"
   ],
   "c": 2,
   "e": "R-6b: letra E sem tarja. Indica que é permitido estacionar, mas seguindo as regras do local (horário, tempo, tipo de veículo), geralmente em informação complementar.",
   "placa": "estacionamento_regulamentado"
  },
  {
   "m": "Legislação",
   "p": "Uma linha branca CONTÍNUA separando duas faixas de mesmo sentido indica que:",
   "a": [
    "A ultrapassagem pode ser feita pela contramão",
    "É proibido mudar de faixa naquele trecho",
    "A faixa da esquerda é exclusiva de motos",
    "É permitido estacionar sobre ela"
   ],
   "c": 1,
   "e": "Linha contínua, seja branca ou amarela, não deve ser cruzada. A branca contínua proíbe a troca de faixa no mesmo sentido, comum perto de cruzamentos e túneis."
  },
  {
   "m": "Legislação",
   "p": "O agente com o braço estendido na horizontal, palma da mão para baixo, fazendo movimentos verticais (para cima e para baixo), ordena:",
   "a": [
    "Encoste para fiscalização",
    "Parada obrigatória",
    "Diminuição da velocidade",
    "Siga"
   ],
   "c": 2,
   "e": "Movimento de 'abaixa, abaixa' com a palma para baixo é a ordem de reduzir a velocidade."
  },
  {
   "m": "Direção defensiva",
   "p": "Antes de uma viagem noturna, é essencial verificar:",
   "a": [
    "Se faróis, lanternas e luz de freio funcionam",
    "Se os bancos estão limpos e confortáveis",
    "Se o porta-malas está vazio para não pesar",
    "Se o rádio está sintonizado em estação local"
   ],
   "c": 0,
   "e": "Luz queimada ou suja reduz o quanto você vê e o quanto é visto. Confira faróis, lanternas, setas e luz de freio antes de sair."
  },
  {
   "m": "Direção defensiva",
   "p": "Um motorista que observa constantemente a via, os retrovisores e o painel, sem se distrair, está praticando o elemento:",
   "a": [
    "Habilidade",
    "Atenção",
    "Conhecimento",
    "Decisão"
   ],
   "c": 1,
   "e": "Atenção é estar sempre alerta ao que acontece ao redor. Celular, conversa animada e pensamentos longe roubam a atenção."
  },
  {
   "m": "Direção defensiva",
   "p": "Pela regra dos dois segundos, se você passar pelo ponto de referência ANTES de terminar a contagem, deve:",
   "a": [
    "Reduzir para aumentar a distância",
    "Manter a velocidade, pois a distância está boa",
    "Buzinar para o motorista da frente acelerar",
    "Acelerar e ultrapassar o veículo da frente"
   ],
   "c": 0,
   "e": "Chegar ao ponto antes dos dois segundos mostra que você está perto demais. Alivie o acelerador até a distância voltar a ser segura."
  },
  {
   "m": "Direção defensiva",
   "p": "Qual destes fatores AUMENTA o risco de aquaplanagem?",
   "a": [
    "Calibragem dos pneus feita conforme o manual do veículo",
    "Pneus novos, com sulcos profundos e bem calibrados",
    "Velocidade baixa e constante sobre a pista molhada",
    "Pneus gastos e velocidade alta sobre a água"
   ],
   "c": 3,
   "e": "Os sulcos do pneu escoam a água. Pneu careca não escoa, e velocidade alta faz o pneu 'subir' na água. Reduzir e manter os pneus bons previne."
  },
  {
   "m": "Direção defensiva",
   "p": "Dirigir usando fones de ouvido ligados ao celular ou a um aparelho de som é:",
   "a": [
    "Infração média",
    "Infração gravíssima com suspensão",
    "Infração apenas para motociclistas",
    "Permitido, se o volume estiver baixo"
   ],
   "c": 0,
   "e": "Pelo art. 252, VI, usar fones nos ouvidos é infração média, porque isola o motorista de sons importantes, como sirenes e buzinas. Segurar o celular na mão é que é gravíssima."
  },
  {
   "m": "Direção defensiva",
   "p": "Antes de mudar de faixa, o motorista de carro deve tomar cuidado especial com as motos porque:",
   "a": [
    "Elas sempre buzinam antes de se aproximar",
    "Elas não podem ultrapassar carros",
    "Elas são obrigadas a andar sempre no acostamento",
    "Por serem pequenas, podem estar escondidas no ponto cego"
   ],
   "c": 3,
   "e": "Uma moto pode ficar escondida no ponto cego, área que os retrovisores não mostram. Antes de trocar de faixa, use a seta, confira os espelhos e olhe rapidamente por cima do ombro."
  },
  {
   "m": "Direção defensiva",
   "p": "Óculos de sol são úteis ao dirigir de dia, mas NÃO devem ser usados:",
   "a": [
    "À noite ou em túneis escuros",
    "Em dias de sol forte",
    "Em rodovias",
    "Quando o sol está baixo no horizonte"
   ],
   "c": 0,
   "e": "Lentes escuras reduzem a luz que chega aos olhos. À noite, isso dificulta enxergar pedestres e obstáculos. De dia, ajudam a evitar ofuscamento."
  },
  {
   "m": "Direção defensiva",
   "p": "A posição das mãos no volante recomendada pela direção defensiva é a de:",
   "a": [
    "Dez para as duas, com os polegares por dentro do aro",
    "Nove e quinze, com as duas mãos nas laterais do volante",
    "Seis e meia, com as mãos na parte de baixo",
    "Meio-dia, com uma mão só no alto do volante"
   ],
   "c": 1,
   "e": "Na posição 'nove e quinze' as mãos ficam nas laterais, dando mais controle nas manobras e deixando livre a área central de abertura do airbag."
  },
  {
   "m": "Primeiros socorros",
   "p": "Além de elevar as pernas, outra medida correta no desmaio é:",
   "a": [
    "Afrouxar as roupas e manter o local arejado",
    "Cobrir o rosto dela com um pano molhado",
    "Dar café ou água imediatamente, mesmo desacordada",
    "Dar tapas no rosto para ela acordar logo"
   ],
   "c": 0,
   "e": "Afrouxar golas e cintos e afastar os curiosos melhora a respiração. Não dê nada pela boca enquanto a pessoa não estiver bem acordada."
  },
  {
   "m": "Primeiros socorros",
   "p": "Depois de sinalizar o local e acionar o socorro, o próximo passo do socorrista leigo é:",
   "a": [
    "Liberar a pista empurrando os veículos",
    "Levar as vítimas ao hospital no próprio carro",
    "Avaliar o estado das vítimas sem movê-las",
    "Retirar todas as vítimas dos veículos"
   ],
   "c": 2,
   "e": "Com o local seguro e o socorro a caminho, o leigo avalia as vítimas (consciência, respiração, sangramentos) sem movimentá-las."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma convulsão que dura mais de cerca de 5 minutos ou que se repete sem a pessoa acordar exige:",
   "a": [
    "Acionar o socorro com urgência pelo 192",
    "Esperar, pois é normal e não exige ajuda",
    "Segurar a pessoa até a crise parar",
    "Dar um remédio qualquer que estiver no carro"
   ],
   "c": 0,
   "e": "Crise prolongada ou repetida é emergência médica. Chame o 192 e continue protegendo a vítima."
  },
  {
   "m": "Primeiros socorros",
   "p": "O principal motivo para não mover a vítima de um acidente de trânsito é o risco de:",
   "a": [
    "Atrasar a chegada da polícia ao local",
    "Agravar uma lesão na coluna e causar paralisia",
    "Apagar provas importantes para a perícia e para o seguro",
    "Sujar a roupa do socorrista com sangue"
   ],
   "c": 1,
   "e": "Uma lesão na coluna pode piorar com movimentos errados, causando paralisia permanente. Por isso a regra é não mover."
  },
  {
   "m": "Meio ambiente",
   "p": "A vaga especial para idosos é destinada a pessoas com idade a partir de:",
   "a": [
    "55 anos",
    "60 anos",
    "65 anos",
    "70 anos"
   ],
   "c": 1,
   "e": "Pelo Estatuto da Pessoa Idosa, é idosa a pessoa com 60 anos ou mais. Para usar a vaga, ela precisa da credencial à vista no veículo."
  },
  {
   "m": "Meio ambiente",
   "p": "Um filtro de ar sujo ou entupido faz o motor:",
   "a": [
    "Funcionar mais frio e com mais potência",
    "Consumir mais combustível e poluir mais",
    "Consumir menos combustível e poluir menos",
    "Ficar mais silencioso e mais econômico"
   ],
   "c": 1,
   "e": "Com pouco ar entrando, a mistura fica rica em combustível e a queima é incompleta: o carro gasta mais e solta mais poluentes."
  },
  {
   "m": "Meio ambiente",
   "p": "Dirigir ameaçando pedestres que atravessam a via ou os demais veículos é infração:",
   "a": [
    "Leve, apenas com advertência",
    "Média, com retenção do veículo",
    "Grave, apenas com multa",
    "Gravíssima, com suspensão do direito de dirigir"
   ],
   "c": 3,
   "e": "É gravíssima, com suspensão do direito de dirigir (art. 170 do CTB). Usar o carro para intimidar é uma das formas mais graves de agressividade."
  },
  {
   "m": "Mecânica básica",
   "p": "Um sinal visível de amortecedor com defeito é:",
   "a": [
    "Pneu com sulcos profundos",
    "Luz alta acendendo no painel",
    "Água limpa no reservatório do radiador",
    "Óleo vazando pelo corpo do amortecedor"
   ],
   "c": 3,
   "e": "O amortecedor trabalha com óleo interno. Se ele está 'suando' ou vazando, perdeu a capacidade de amortecer e deve ser trocado."
  },
  {
   "m": "Mecânica básica",
   "p": "Se a luz do ABS acender e permanecer acesa durante a condução:",
   "a": [
    "Os freios param de funcionar totalmente na hora",
    "Basta calibrar os pneus para a luz apagar",
    "O motor desliga sozinho em poucos minutos",
    "O freio comum funciona, mas sem o antitravamento"
   ],
   "c": 3,
   "e": "O freio convencional continua atuando, mas as rodas podem travar numa frenagem forte. Dirija com cuidado e leve à oficina."
  },
  {
   "m": "Mecânica básica",
   "p": "Em descidas longas, manter uma marcha reduzida engatada ajuda porque:",
   "a": [
    "Desliga o sistema de freios e economiza as pastilhas",
    "Aumenta o consumo de óleo e esquenta o motor",
    "Deixa o câmbio em ponto morto e o carro mais leve",
    "Usa o freio motor e poupa os freios de serviço"
   ],
   "c": 3,
   "e": "Com marcha engatada o próprio motor segura o carro, evitando que os freios superaqueçam e percam eficiência."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 8,
 "q": [
  {
   "m": "Legislação",
   "p": "Em um local com esta placa, o motorista que quer apenas deixar um passageiro descer:",
   "a": [
    "Pode estacionar por até 15 minutos",
    "Pode parar rapidamente, sem deixar o veículo estacionado",
    "Só pode parar com o pisca-alerta ligado por 5 minutos",
    "Não pode parar em nenhuma hipótese"
   ],
   "c": 1,
   "e": "A R-6a proíbe ESTACIONAR, mas permite PARAR pelo tempo do embarque ou desembarque. Quem proíbe até a parada é a R-6c.",
   "placa": "proibido_estacionar"
  },
  {
   "m": "Legislação",
   "p": "Deixar de indicar com antecedência, pela seta ou pelo gesto de braço, uma mudança de direção ou de faixa é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 196: não sinalizar o início da marcha, a parada, a mudança de direção ou de faixa é infração grave."
  },
  {
   "m": "Legislação",
   "p": "Estacionar em frente à guia rebaixada destinada à entrada ou saída de veículos (garagem) é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "Art. 181, IX: média, com remoção do veículo. Vale mesmo que você fique só 'um minutinho'."
  },
  {
   "m": "Legislação",
   "p": "A placa 'Não ultrapasse pelo acostamento', retangular de fundo branco e letras pretas, tem caráter:",
   "a": [
    "Turístico",
    "De orientação de destino",
    "De advertência de obras",
    "Educativo"
   ],
   "c": 3,
   "e": "É uma placa educativa: lembra uma regra de comportamento seguro. O formato retangular branco é a marca desse grupo."
  },
  {
   "m": "Legislação",
   "p": "As placas de regulamentação têm como função principal:",
   "a": [
    "Indicar destinos, distâncias e cidades próximas",
    "Divulgar pontos turísticos e serviços da região",
    "Informar obrigações, limitações e proibições",
    "Alertar sobre perigos e situações inesperadas na via"
   ],
   "c": 2,
   "e": "Regulamentação = regras que devem ser cumpridas (proibido, obrigatório, limites). Desobedecer é infração. Alertar perigos é função da advertência."
  },
  {
   "m": "Legislação",
   "p": "Para conduzir veículo de transporte escolar, além de ter a categoria D, o condutor precisa:",
   "a": [
    "Ter mais de 30 anos",
    "Ser dono do veículo",
    "Ser aprovado em curso especializado",
    "Ter CNH há pelo menos 10 anos"
   ],
   "c": 2,
   "e": "Pelo art. 138 do CTB, o condutor de escolar precisa ter mais de 21 anos, categoria D e aprovação em curso especializado, além de não ter histórico recente de infrações que a lei impede."
  },
  {
   "m": "Legislação",
   "p": "A realização do teste do etilômetro (bafômetro) é classificada pelo CTB como:",
   "a": [
    "Penalidade",
    "Crime de trânsito",
    "Recurso administrativo",
    "Medida administrativa"
   ],
   "c": 3,
   "e": "Art. 269, IX: o teste de alcoolemia é uma medida administrativa. Recusar-se a fazê-lo gera as penalidades do art. 165-A."
  },
  {
   "m": "Legislação",
   "p": "Negado o recurso pela Jari, numa multa aplicada por órgão estadual ou municipal, cabe recurso em 2ª instância ao:",
   "a": [
    "Detran que aplicou a multa",
    "Cetran (ou Contrandife, no Distrito Federal)",
    "Supremo Tribunal Federal",
    "Prefeito do município"
   ],
   "c": 1,
   "e": "Art. 289: para penalidades de órgãos estaduais e municipais, a 2ª instância administrativa é o Cetran; no DF, o Contrandife."
  },
  {
   "m": "Legislação",
   "p": "Nas infrações que preveem suspensão direta (sem depender de pontos) e que não trazem prazo próprio, a suspensão é de:",
   "a": [
    "1 a 2 anos",
    "2 a 8 meses",
    "6 meses a 1 ano",
    "15 a 30 dias"
   ],
   "c": 1,
   "e": "Art. 261, § 1º, II: 2 a 8 meses, e de 8 a 18 meses na reincidência em 12 meses. A lei seca tem prazo próprio: 12 meses."
  },
  {
   "m": "Legislação",
   "p": "Na faixa da direita há uma seta pintada no chão apontando só para a direita. O condutor que está nela deve:",
   "a": [
    "Virar à esquerda com cuidado",
    "Virar à direita no cruzamento",
    "Parar e aguardar autorização",
    "Seguir em frente se preferir"
   ],
   "c": 1,
   "e": "Se a seta indica apenas a direita, essa é a única manobra prevista naquela faixa. Quem quer seguir em frente deve mudar de faixa antes, onde a linha for tracejada."
  },
  {
   "m": "Legislação",
   "p": "Ao flagrar um condutor dirigindo sob a influência de álcool, o agente adota as medidas administrativas de:",
   "a": [
    "Recolhimento do CRLV e liberação imediata",
    "Recolhimento da CNH e retenção do veículo",
    "Remoção do veículo para leilão",
    "Apenas advertência verbal"
   ],
   "c": 1,
   "e": "Art. 165: medidas de recolhimento do documento de habilitação e retenção do veículo até a apresentação de condutor habilitado em condições de dirigir."
  },
  {
   "m": "Legislação",
   "p": "Qual destes órgãos faz parte do Sistema Nacional de Trânsito?",
   "a": [
    "O Ministério Público",
    "A Receita Federal",
    "A Jari",
    "O Procon"
   ],
   "c": 2,
   "e": "Art. 7º do CTB: compõem o SNT o Contran, os Cetran, os órgãos executivos de trânsito e rodoviários, a PRF, as Polícias Militares e as Jari."
  },
  {
   "m": "Direção defensiva",
   "p": "Distância de seguimento é:",
   "a": [
    "O espaço mantido até o veículo da frente para parar a tempo",
    "A distância entre o carro e o próximo semáforo",
    "O comprimento total do veículo, do para-choque à traseira",
    "A distância lateral entre o carro e o meio-fio"
   ],
   "c": 0,
   "e": "É o espaço livre à frente que dá tempo de reagir e frear se o veículo da frente parar de repente. Art. 29, II do CTB exige distância de segurança."
  },
  {
   "m": "Direção defensiva",
   "p": "Qual destes fatores AUMENTA a distância de frenagem?",
   "a": [
    "Pista seca, limpa e com asfalto em bom estado",
    "Velocidade mais baixa ao se aproximar do obstáculo",
    "Pneus novos e calibrados conforme o fabricante",
    "Pista molhada e pneus gastos"
   ],
   "c": 3,
   "e": "Frenagem depende do atrito entre pneu e pista. Água, óleo, areia e pneu careca diminuem o atrito e o carro demora mais para parar."
  },
  {
   "m": "Direção defensiva",
   "p": "Pneus carecas, freios gastos e limpador de para-brisa com defeito são condições adversas do(a):",
   "a": [
    "Via",
    "Trânsito",
    "Veículo",
    "Tempo"
   ],
   "c": 2,
   "e": "Problemas mecânicos e de manutenção são condições adversas do veículo. A prevenção é a manutenção periódica."
  },
  {
   "m": "Direção defensiva",
   "p": "Em uma descida, comparada a um trecho plano e na mesma velocidade, a distância necessária para parar:",
   "a": [
    "Aumenta",
    "Não muda",
    "Fica zero com freio de mão",
    "Diminui"
   ],
   "c": 0,
   "e": "Na descida a gravidade empurra o carro para frente, contra a ação dos freios. Por isso, reduza a velocidade e mantenha mais distância."
  },
  {
   "m": "Direção defensiva",
   "p": "Dirigir com o braço apoiado na janela e só uma mão no volante é uma prática:",
   "a": [
    "Recomendada para descansar em viagens longas",
    "Errada, pois reduz o controle do veículo",
    "Indiferente, pois não afeta a segurança",
    "Correta, desde que seja em rodovias retas"
   ],
   "c": 1,
   "e": "Com uma mão só, o motorista demora mais para reagir a um buraco, a um pneu furado ou a um desvio. As duas mãos devem ficar no volante, exceto ao trocar marcha ou acionar comandos."
  },
  {
   "m": "Direção defensiva",
   "p": "Quanto de álcool o condutor pode ter no organismo para dirigir sem cometer infração?",
   "a": [
    "Até 0,6 grama por litro de sangue",
    "Até uma lata de cerveja",
    "Nenhuma quantidade, a tolerância é zero",
    "Até duas taças de vinho"
   ],
   "c": 2,
   "e": "Pelo CTB, dirigir sob influência de QUALQUER concentração de álcool é infração gravíssima (art. 165). O valor de 0,6 g/L é o limite que caracteriza também CRIME (art. 306), não um 'limite permitido'."
  },
  {
   "m": "Direção defensiva",
   "p": "Deixar o condutor ou um passageiro de usar o cinto de segurança é infração:",
   "a": [
    "Leve, apenas com multa e sem medida administrativa",
    "Média, e apenas quando for o próprio motorista",
    "Grave, com retenção do veículo",
    "Gravíssima, com suspensão do direito de dirigir"
   ],
   "c": 2,
   "e": "É infração grave (art. 167), e a medida administrativa é a retenção do veículo até que o cinto seja colocado. Vale também para passageiros do banco de trás."
  },
  {
   "m": "Direção defensiva",
   "p": "Para o motorista de carro, é difícil calcular a velocidade de uma moto que se aproxima porque:",
   "a": [
    "As motos sempre andam devagar no trânsito",
    "As motos fazem pouco barulho e não são ouvidas",
    "As motos não são obrigadas a usar farol de dia",
    "Ela parece mais longe e mais lenta do que está"
   ],
   "c": 3,
   "e": "Objetos estreitos enganam a noção de distância e velocidade. Por isso, antes de entrar numa via ou converter, o motorista deve olhar duas vezes e esperar quando houver dúvida."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em uma queimadura com bolhas, o socorrista leigo deve:",
   "a": [
    "Não estourar e cobrir com pano limpo úmido",
    "Estourar as bolhas com uma agulha limpa",
    "Passar óleo de cozinha sobre as bolhas",
    "Arrancar a pele que cobre as bolhas"
   ],
   "c": 0,
   "e": "A bolha protege a pele contra infecção. Não estoure; resfrie com água e cubra com pano limpo e úmido."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao socorrer uma pessoa que desmaiou, sem sinais de trauma, o leigo deve:",
   "a": [
    "Dar álcool para ela cheirar",
    "Jogar água fria no rosto dela",
    "Sentá-la e colocar a cabeça entre os joelhos com força",
    "Deitá-la de costas e elevar suas pernas"
   ],
   "c": 3,
   "e": "Deitar e elevar as pernas ajuda o sangue a voltar ao cérebro. Água no rosto e álcool para cheirar são crendices sem benefício."
  },
  {
   "m": "Primeiros socorros",
   "p": "Qual é a ordem correta de ações de quem chega primeiro a um acidente com vítimas?",
   "a": [
    "Sinalizar o local, acionar o socorro e avaliar as vítimas",
    "Acionar o socorro, remover os veículos e sinalizar",
    "Retirar as vítimas, dar água e acionar o socorro",
    "Avaliar as vítimas, retirá-las dos veículos e depois sinalizar"
   ],
   "c": 0,
   "e": "Primeiro se protege o local (sinalizar) para evitar novos acidentes; depois se chama o socorro; só então se avaliam as vítimas."
  },
  {
   "m": "Primeiros socorros",
   "p": "Transportar uma vítima de acidente ao hospital em carro particular é:",
   "a": [
    "Obrigatório quando a ambulância demora mais de 10 minutos",
    "Recomendado sempre que a vítima estiver consciente e falando",
    "Desaconselhado, pois pode agravar lesões; deve-se aguardar o socorro",
    "A melhor opção, pois o carro particular chega bem antes da ambulância"
   ],
   "c": 2,
   "e": "O transporte improvisado pode agravar fraturas e lesões na coluna. O correto é chamar o socorro especializado (192/193) e aguardar."
  },
  {
   "m": "Meio ambiente",
   "p": "Usar indevidamente no veículo alarme ou aparelho que produza sons que perturbem o sossego público é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "É infração média (art. 229 do CTB). Não confunda com o som em volume não autorizado (art. 228), que é grave."
  },
  {
   "m": "Meio ambiente",
   "p": "Quem mais sofre com a poluição do ar causada pelos veículos nas grandes cidades?",
   "a": [
    "Crianças, idosos e pessoas com doenças respiratórias",
    "Apenas os moradores da zona rural, longe do trânsito",
    "Somente os motoristas profissionais de caminhão",
    "Somente quem dirige à noite, quando o ar esfria"
   ],
   "c": 0,
   "e": "A poluição afeta todos, mas crianças, idosos e quem tem asma, bronquite ou problemas cardíacos são os mais prejudicados."
  },
  {
   "m": "Meio ambiente",
   "p": "Embalagens e filtros de óleo usados na troca devem ser:",
   "a": [
    "Lavados em casa e usados para guardar alimentos",
    "Destinados à coleta adequada, pois ficam contaminados",
    "Queimados junto com o lixo doméstico no quintal",
    "Jogados no bueiro mais próximo após o uso"
   ],
   "c": 1,
   "e": "Frascos e filtros ficam impregnados de óleo e são resíduos perigosos. Devem ficar na oficina ou posto para destinação correta."
  },
  {
   "m": "Mecânica básica",
   "p": "Rodar com amortecedores gastos:",
   "a": [
    "Aumenta a distância de frenagem e a instabilidade",
    "Não interfere na segurança, apenas no conforto",
    "Reduz a distância de frenagem em piso molhado",
    "Economiza os pneus por deixar o carro mais macio"
   ],
   "c": 0,
   "e": "Com o carro quicando, o pneu perde contato com o solo por instantes: freia pior, sai mais fácil em curvas e o pneu desgasta irregular."
  },
  {
   "m": "Mecânica básica",
   "p": "A ordem correta dos tempos de um motor de quatro tempos é:",
   "a": [
    "Admissão, compressão, explosão e escape",
    "Admissão, explosão, compressão e escape",
    "Explosão, admissão, compressão e escape",
    "Compressão, admissão, escape e explosão"
   ],
   "c": 0,
   "e": "Primeiro a mistura entra (admissão), é comprimida (compressão), queima e empurra o pistão (explosão) e os gases saem (escape)."
  },
  {
   "m": "Mecânica básica",
   "p": "Velas de ignição gastas ou com defeito podem causar:",
   "a": [
    "Pneus com desgaste concentrado no centro da banda",
    "Pedal de freio esponjoso e afundando",
    "Vazamento de óleo pelos amortecedores dianteiros",
    "Falhas no motor, partida difícil e maior consumo"
   ],
   "c": 3,
   "e": "Com faísca fraca a mistura não queima bem: o motor 'engasga', perde força, demora a pegar e gasta mais combustível."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 9,
 "q": [
  {
   "m": "Legislação",
   "p": "Mesmo durante o dia, o farol baixo deve ser usado:",
   "a": [
    "Somente onde houver radar",
    "Somente em viadutos",
    "Em túneis e sob chuva, neblina ou cerração",
    "Apenas em vias urbanas"
   ],
   "c": 2,
   "e": "Art. 40, I: além da noite, o farol baixo é obrigatório de dia em túneis e quando houver chuva, neblina ou cerração."
  },
  {
   "m": "Legislação",
   "p": "Num cruzamento não sinalizado entre uma rodovia e uma via comum, tem preferência o veículo que:",
   "a": [
    "Transita pela via comum",
    "Vem pela direita, seja qual for a via",
    "Chegou primeiro ao cruzamento",
    "Transita pela rodovia"
   ],
   "c": 3,
   "e": "Pegadinha! Art. 29, III, a: quando uma das vias é rodovia, quem está nela tem a preferência. A regra de 'quem vem pela direita' só vale nos demais casos."
  },
  {
   "m": "Legislação",
   "p": "Um passageiro do banco traseiro está sem cinto de segurança. Nesse caso:",
   "a": [
    "Só o passageiro recebe a multa",
    "O condutor é autuado em infração grave",
    "O proprietário recebe só advertência",
    "Ninguém é punido, pois o cinto traseiro é opcional"
   ],
   "c": 1,
   "e": "Art. 167: o cinto é obrigatório para condutor e TODOS os passageiros, em todos os bancos. A infração (grave) é registrada para o condutor."
  },
  {
   "m": "Legislação",
   "p": "A sinalização temporária de obras na via usa, como cor de fundo característica:",
   "a": [
    "Verde",
    "Marrom",
    "Azul",
    "Laranja"
   ],
   "c": 3,
   "e": "Laranja com símbolos pretos identifica obras e situações temporárias. Ao ver laranja, reduza e siga as orientações do desvio."
  },
  {
   "m": "Legislação",
   "p": "Uma linha amarela pintada junto ao meio-fio, de forma CONTÍNUA, indica:",
   "a": [
    "Proibido apenas estacionar",
    "Proibido parar e estacionar",
    "Vaga exclusiva de idosos",
    "Estacionamento permitido para carga e descarga"
   ],
   "c": 1,
   "e": "Linha amarela contínua no meio-fio = proibido parar e estacionar. Se for tracejada, a proibição é só de estacionar."
  },
  {
   "m": "Legislação",
   "p": "O ciclista desmontado, empurrando a bicicleta, equipara-se:",
   "a": [
    "Ao pedestre, em direitos e deveres",
    "A um ciclomotor",
    "A um veículo de tração animal",
    "A um veículo automotor"
   ],
   "c": 0,
   "e": "Art. 68, § 1º: quem empurra a bicicleta a pé tem os mesmos direitos e deveres do pedestre, podendo usar a calçada e a faixa de pedestres."
  },
  {
   "m": "Legislação",
   "p": "Após a cassação do documento de habilitação, o condutor só pode requerer a reabilitação depois de:",
   "a": [
    "1 ano",
    "2 anos",
    "5 anos",
    "6 meses"
   ],
   "c": 1,
   "e": "Art. 263, § 2º: decorridos 2 anos da cassação, o infrator pode pedir a reabilitação, refazendo os exames exigidos para a habilitação."
  },
  {
   "m": "Legislação",
   "p": "É uma PENALIDADE prevista no CTB:",
   "a": [
    "Retenção do veículo",
    "Suspensão do direito de dirigir",
    "Remoção do veículo",
    "Recolhimento do documento de habilitação"
   ],
   "c": 1,
   "e": "Penalidades (art. 256): advertência por escrito, multa, suspensão, cassação e curso de reciclagem. Retenção, remoção e recolhimento são MEDIDAS ADMINISTRATIVAS (art. 269)."
  },
  {
   "m": "Legislação",
   "p": "Desrespeitar esta placa, passando sem parar, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Avançar o sinal de parada obrigatória é infração gravíssima (art. 208 do CTB), a mesma do sinal vermelho do semáforo.",
   "placa": "pare"
  },
  {
   "m": "Legislação",
   "p": "Placa circular de borda vermelha com uma corneta (buzina) cortada por tarja indica:",
   "a": [
    "Área de silêncio apenas à noite",
    "Proibido acionar buzina ou sinal sonoro",
    "Proximidade de escola",
    "Proibido trânsito de veículos com som alto"
   ],
   "c": 1,
   "e": "É a R-20, proibido acionar buzina ou sinal sonoro. É comum perto de hospitais. Fora dessas áreas, a buzina só pode ser usada em toque breve, como advertência."
  },
  {
   "m": "Legislação",
   "p": "Dirigir veículo sem possuir CNH, Permissão para Dirigir ou ACC é infração:",
   "a": [
    "Média, com advertência",
    "Grave, com multa simples",
    "Gravíssima, sem multiplicador da multa",
    "Gravíssima, com multa multiplicada por 3"
   ],
   "c": 3,
   "e": "Art. 162, I: dirigir sem ser habilitado é gravíssima, com multa (3 vezes) e retenção do veículo até a apresentação de condutor habilitado."
  },
  {
   "m": "Legislação",
   "p": "Em 12 meses, um condutor cometeu uma infração leve e uma grave. Quantos pontos ele somou?",
   "a": [
    "7 pontos",
    "8 pontos",
    "9 pontos",
    "10 pontos"
   ],
   "c": 1,
   "e": "Leve vale 3 pontos e grave vale 5. Somando: 3 + 5 = 8 pontos."
  },
  {
   "m": "Direção defensiva",
   "p": "Raiva, preocupação, efeito de remédios e cansaço são condições adversas do(a):",
   "a": [
    "Via",
    "Condutor",
    "Tempo",
    "Trânsito"
   ],
   "c": 1,
   "e": "O estado físico e emocional de quem dirige é condição adversa do condutor. Nervoso ou cansado, ele demora mais para reagir e erra mais."
  },
  {
   "m": "Direção defensiva",
   "p": "A forma mais segura de não ficar no ponto cego de outro veículo é:",
   "a": [
    "Ficar colado na traseira dele, bem no centro",
    "Andar emparelhado ao lado dele pelo maior tempo possível",
    "Não ficar ao lado dele: avançar ou recuar",
    "Piscar o farol continuamente para ser notado"
   ],
   "c": 2,
   "e": "Se você vê o rosto do outro motorista no retrovisor dele, ele pode ver você. Emparelhado na lateral traseira, provavelmente não vê."
  },
  {
   "m": "Direção defensiva",
   "p": "Para evitar que o veículo de trás bata no seu, você deve:",
   "a": [
    "Manter o pisca-alerta ligado durante todo o percurso",
    "Frear bruscamente para ele aprender a manter distância",
    "Sinalizar antes e frear de forma gradual",
    "Acelerar sempre que ele se aproximar da sua traseira"
   ],
   "c": 2,
   "e": "Seta com antecedência e frenagem suave dão tempo ao motorista de trás para reagir. Frear de repente sem motivo é convite para batida traseira."
  },
  {
   "m": "Direção defensiva",
   "p": "Sob chuva, o condutor deve, em relação ao veículo da frente:",
   "a": [
    "Manter a mesma distância usada em pista seca, sem mudanças",
    "Diminuir a distância para enxergar melhor as lanternas dele",
    "Aumentar a distância de seguimento",
    "Seguir colado para aproveitar o rastro seco dos pneus dele"
   ],
   "c": 2,
   "e": "Com pista molhada o carro precisa de mais espaço para parar. Aumente a distância de seguimento (pelo menos o dobro do tempo usado em pista seca)."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao perceber um pedestre idoso atravessando devagar, o motorista defensivo:",
   "a": [
    "Tem paciência e aguarda a travessia",
    "Pisca o farol para que ele ande mais depressa",
    "Acelera para passar antes que ele chegue ao meio",
    "Desvia por trás dele sem reduzir a velocidade"
   ],
   "c": 0,
   "e": "Muitos idosos andam devagar, demoram a perceber o carro e podem hesitar no meio da travessia. Paciência e espera evitam atropelamentos."
  },
  {
   "m": "Direção defensiva",
   "p": "Pela regra de responsabilidade do CTB, no trânsito:",
   "a": [
    "Os maiores respondem pela segurança dos menores",
    "Os pedestres respondem pela segurança dos veículos",
    "Cada um responde somente pela própria segurança",
    "Os menores sempre devem dar passagem aos maiores"
   ],
   "c": 0,
   "e": "O art. 29, §2º, diz que os veículos de maior porte são responsáveis pela segurança dos menores, os motorizados pelos não motorizados e, juntos, pela incolumidade dos pedestres."
  },
  {
   "m": "Direção defensiva",
   "p": "Levar o bebê no colo de um adulto, mesmo que este esteja de cinto, é perigoso porque:",
   "a": [
    "Numa batida, o adulto não consegue segurá-lo",
    "É permitido apenas em trajetos curtos e na cidade",
    "O cinto do adulto acaba protegendo os dois",
    "O bebê fica mais calmo e, por isso, mais seguro"
   ],
   "c": 0,
   "e": "Numa colisão, o peso do bebê multiplica-se muitas vezes e nenhum braço consegue segurá-lo. Além disso, o adulto pode esmagá-lo. A criança deve ir no dispositivo próprio."
  },
  {
   "m": "Direção defensiva",
   "p": "Substâncias estimulantes, como o 'rebite' usado para não dormir, são perigosas na direção porque:",
   "a": [
    "Melhoram o reflexo de forma segura e duradoura",
    "Deixam o motorista com muito sono logo após o uso",
    "Só fazem efeito em viagens curtas, dentro da cidade",
    "Escondem o cansaço, que volta de repente"
   ],
   "c": 3,
   "e": "Estimulantes escondem a fadiga, mas não a eliminam. Quando o efeito passa, o cansaço aparece de uma vez, com risco de dormir ao volante, além de causar agitação e falsa confiança."
  },
  {
   "m": "Primeiros socorros",
   "p": "No local de um acidente com vazamento de combustível, é proibido:",
   "a": [
    "Fumar ou acender fósforos e isqueiros",
    "Ligar para o Corpo de Bombeiros",
    "Colocar o triângulo de sinalização",
    "Ligar o pisca-alerta dos outros veículos"
   ],
   "c": 0,
   "e": "Qualquer chama perto de combustível derramado pode provocar incêndio ou explosão. Não fume e não deixe ninguém fumar no local."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em uma rodovia com velocidade máxima de 100 km/h, durante o dia e com tempo bom, a sinalização deve começar a:",
   "a": [
    "Cerca de 50 passos longos do acidente",
    "Cerca de 100 passos longos do acidente",
    "Cerca de 10 passos longos do acidente",
    "Cerca de 200 passos longos do acidente"
   ],
   "c": 1,
   "e": "Com tempo bom e de dia, usa-se a regra básica: número de passos longos igual à velocidade máxima da via. 100 km/h = 100 passos."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma pessoa diz que está tonta, pálida e sente que vai desmaiar. O socorrista deve:",
   "a": [
    "Deixá-la em pé encostada em um poste",
    "Ajudá-la a deitar ou sentar para evitar a queda",
    "Dar a ela um cigarro para acalmar",
    "Pedir que ela caminhe rápido para melhorar a circulação"
   ],
   "c": 1,
   "e": "Deitar ou sentar evita que a pessoa caia e se machuque, e melhora a circulação para o cérebro."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em um acidente com várias pessoas presentes no local, o ideal é que o socorrista:",
   "a": [
    "Mande todos irem embora para liberar logo a pista",
    "Faça sozinho todas as tarefas, uma de cada vez, sem ajuda",
    "Distribua tarefas: um sinaliza, outro liga para o socorro",
    "Peça que todos se aproximem das vítimas para confortá-las"
   ],
   "c": 2,
   "e": "Dividir tarefas agiliza o atendimento: enquanto uma pessoa sinaliza a via, outra já aciona o socorro e outra acompanha as vítimas."
  },
  {
   "m": "Meio ambiente",
   "p": "Segundo o CTB, os veículos maiores são responsáveis pela segurança dos menores, e todos juntos são responsáveis pela segurança:",
   "a": [
    "Apenas dos caminhões",
    "Apenas dos agentes de trânsito",
    "Dos pedestres",
    "Somente dos ônibus"
   ],
   "c": 2,
   "e": "Art. 29, §2º: os maiores protegem os menores, os motorizados protegem os não motorizados e todos protegem os pedestres."
  },
  {
   "m": "Meio ambiente",
   "p": "O lixo produzido durante uma viagem de carro deve ser:",
   "a": [
    "Guardado em um saco e descartado em lixeira",
    "Deixado embaixo do veículo ao estacionar",
    "Jogado no acostamento, onde não atrapalha",
    "Atirado pela janela quando for só papel"
   ],
   "c": 0,
   "e": "Leve um saquinho de lixo no carro e descarte em lixeira na parada. Qualquer objeto atirado do veículo é infração (art. 172)."
  },
  {
   "m": "Meio ambiente",
   "p": "Dirigir com o pé apoiado no pedal da embreagem:",
   "a": [
    "Ajuda a frear mais rápido",
    "É recomendado nas curvas",
    "Economiza combustível e protege o câmbio",
    "Desgasta a embreagem e pode aumentar o consumo"
   ],
   "c": 3,
   "e": "O pé apoiado faz a embreagem patinar: ela se desgasta antes do tempo e parte da força do motor é desperdiçada."
  },
  {
   "m": "Mecânica básica",
   "p": "A função da embreagem é:",
   "a": [
    "Desacoplar o motor do câmbio para trocar as marchas",
    "Controlar a direção e deixar o volante mais leve",
    "Resfriar o óleo da caixa de câmbio durante o uso",
    "Frear o veículo nas descidas longas de serra"
   ],
   "c": 0,
   "e": "Ao pisar no pedal, o motor é desacoplado da caixa de marchas, permitindo engatar ou trocar a marcha sem 'arranhar'."
  },
  {
   "m": "Mecânica básica",
   "p": "O veículo 'puxa' para um lado em reta, sem frear. As causas mais prováveis são:",
   "a": [
    "Óleo do motor no nível e filtro trocado",
    "Bateria descarregada e faróis mais fracos",
    "Desalinhamento ou pneus com pressões diferentes",
    "Embreagem nova ainda em fase de assentamento"
   ],
   "c": 2,
   "e": "Geometria fora do padrão ou um pneu mais murcho que o outro fazem o carro desviar. Calibre e faça o alinhamento."
  },
  {
   "m": "Mecânica básica",
   "p": "Pneus com desgaste em manchas ou ondulações espalhadas pela banda de rodagem podem indicar:",
   "a": [
    "Bateria com pouca carga e alternador fraco",
    "Óleo do motor acima da marca de máximo",
    "Pressão sempre correta e rodízio em dia",
    "Problema nos amortecedores ou no balanceamento"
   ],
   "c": 3,
   "e": "Quando a roda 'pula' (amortecedor ruim) ou vibra (roda desbalanceada), o pneu toca o chão de forma desigual e gasta em manchas."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 10,
 "q": [
  {
   "m": "Legislação",
   "p": "No semáforo de PEDESTRES, a luz vermelha piscando (intermitente) indica que:",
   "a": [
    "Que não se deve começar a travessia",
    "Que o pedestre pode começar a travessia",
    "Os veículos devem parar imediatamente",
    "O semáforo está com defeito"
   ],
   "c": 0,
   "e": "Vermelho intermitente para pedestres: quem ainda não começou não deve iniciar; quem já está atravessando deve terminar o mais rápido possível."
  },
  {
   "m": "Legislação",
   "p": "Ultrapassar pela DIREITA um ônibus escolar parado para embarque/desembarque, sem refúgio para pedestres, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 200: é gravíssima, porque os passageiros descem justamente pelo lado direito. Só não é infração se houver refúgio de segurança para o pedestre."
  },
  {
   "m": "Legislação",
   "p": "Conduzir veículo sem equipamento obrigatório, ou com ele ineficiente ou inoperante, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 230, IX: faltar equipamento obrigatório (ou estar sem funcionar) é infração grave, com retenção do veículo para regularização."
  },
  {
   "m": "Legislação",
   "p": "Entre as infrações abaixo, qual gera MAIS pontos na CNH?",
   "a": [
    "Ultrapassar pela direita",
    "Deixar de usar o cinto de segurança",
    "Avançar o sinal vermelho do semáforo",
    "Estacionar no acostamento sem necessidade"
   ],
   "c": 2,
   "e": "Avançar o sinal vermelho é gravíssima (7 pontos, art. 208). Sem cinto é grave (5), estacionar no acostamento é leve (3) e ultrapassar pela direita é média (4)."
  },
  {
   "m": "Legislação",
   "p": "Segundo o CTB, fazem parte da sinalização de trânsito:",
   "a": [
    "Somente as placas oficiais fixadas em postes",
    "Apenas placas e semáforos",
    "Placas, marcas, luzes, sons, dispositivos e gestos",
    "Apenas placas, semáforos e faixas pintadas no chão"
   ],
   "c": 2,
   "e": "Art. 87 do CTB: os sinais são verticais, horizontais, dispositivos de sinalização auxiliar, luminosos, sonoros e gestos do agente e do condutor."
  },
  {
   "m": "Legislação",
   "p": "Conduzir o veículo sem portar os documentos de porte obrigatório é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 0,
   "e": "Art. 232: é infração leve, com retenção do veículo até a apresentação do documento. Não confunda com NÃO TER habilitação, que é gravíssima."
  },
  {
   "m": "Legislação",
   "p": "Deixar de parar o veículo antes de cruzar uma linha férrea é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 212: gravíssima. O trem não consegue frear a tempo; quem deve parar é sempre o veículo."
  },
  {
   "m": "Legislação",
   "p": "Esta placa indica:",
   "a": [
    "Proibido virar à esquerda",
    "Curva à direita",
    "Curva acentuada à esquerda",
    "Retorno à esquerda"
   ],
   "c": 2,
   "e": "Losango amarelo com seta dobrando para a esquerda: curva acentuada à esquerda. É aviso de perigo, não proibição.",
   "placa": "curva_esq"
  },
  {
   "m": "Legislação",
   "p": "Braço esquerdo para fora com o antebraço dobrado para cima (mão apontando para o alto) indica que o condutor vai:",
   "a": [
    "Dobrar à esquerda",
    "Mudar para a faixa da esquerda",
    "Parar imediatamente",
    "Dobrar à direita"
   ],
   "c": 3,
   "e": "Como o motorista só consegue usar o braço esquerdo, para indicar a DIREITA ele dobra o antebraço para cima. Esquerda é o braço esticado."
  },
  {
   "m": "Legislação",
   "p": "Usar o pisca-alerta com o veículo em movimento, fora das exceções legais, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "Art. 251: usar o pisca-alerta fora de imobilização ou emergência (ou sem determinação da sinalização) é infração média."
  },
  {
   "m": "Legislação",
   "p": "Permitir, confiar ou entregar a direção do seu veículo a uma pessoa não habilitada é:",
   "a": [
    "Permitido, se o dono estiver ao lado",
    "Permitido em estradas de terra",
    "Apenas uma orientação, sem punição",
    "Crime, além de infração administrativa"
   ],
   "c": 3,
   "e": "Art. 310: crime com detenção de 6 meses a 1 ano, ou multa. Também é infração gravíssima (art. 163), com as mesmas penas de quem dirige sem CNH."
  },
  {
   "m": "Legislação",
   "p": "Em caso de reincidência em 12 meses, a suspensão aplicada por atingir o limite de pontos passa a ser de:",
   "a": [
    "2 a 8 meses",
    "3 a 5 anos",
    "6 meses a 1 ano",
    "8 meses a 2 anos"
   ],
   "c": 3,
   "e": "Art. 261, § 1º, I: por pontos, o normal é de 6 meses a 1 ano; se o condutor reincidir em 12 meses, o prazo vai de 8 meses a 2 anos."
  },
  {
   "m": "Direção defensiva",
   "p": "Tempo de reação é o tempo que o condutor leva para:",
   "a": [
    "Trocar de marcha sem deixar o motor perder rotação",
    "Perceber o perigo e começar a agir",
    "Frear desde o início até o carro parar totalmente",
    "Completar a ultrapassagem de outro veículo"
   ],
   "c": 1,
   "e": "É o intervalo entre ver o perigo e iniciar a ação. Durante esse tempo o carro continua andando na mesma velocidade."
  },
  {
   "m": "Direção defensiva",
   "p": "Descer a serra com o carro desengrenado (em ponto morto, a famosa 'banguela') é:",
   "a": [
    "Obrigatório para veículos muito carregados",
    "Recomendado em carros com freio ABS",
    "Permitido, pois economiza combustível na descida",
    "Infração e perigoso, pois perde-se o freio motor"
   ],
   "c": 3,
   "e": "Art. 231, IX do CTB: transitar com o veículo desligado ou desengrenado em declive é infração média. Sem marcha engatada, você perde o freio motor e o controle."
  },
  {
   "m": "Direção defensiva",
   "p": "Usar o pedal do freio continuamente em uma descida longa pode causar:",
   "a": [
    "Aumento da potência do motor na descida",
    "Economia de pastilhas, que trabalham mais frias",
    "Desgaste do câmbio e da embreagem",
    "Superaquecimento e perda de eficiência dos freios"
   ],
   "c": 3,
   "e": "Freios superaquecidos perdem eficiência e podem 'sumir' quando mais se precisa. Por isso use marcha reduzida (freio motor)."
  },
  {
   "m": "Direção defensiva",
   "p": "Revisar pneus, freios e luzes e planejar paradas para descanso antes de uma viagem é exemplo de:",
   "a": [
    "Habilidade",
    "Previsão mediata",
    "Previsão imediata",
    "Decisão de emergência"
   ],
   "c": 1,
   "e": "Previsão mediata é a que se faz com antecedência, antes de sair: checar o veículo, a rota, o tempo e o próprio estado físico."
  },
  {
   "m": "Direção defensiva",
   "p": "Um efeito do álcool na VISÃO do condutor é:",
   "a": [
    "Aumentar o campo de visão lateral do motorista",
    "Reduzir a visão lateral (visão de túnel)",
    "Melhorar a visão noturna por dilatar as pupilas",
    "Diminuir o ofuscamento causado pelos faróis"
   ],
   "c": 1,
   "e": "O álcool estreita o campo visual (visão de túnel), piora a noção de distância e deixa a adaptação aos faróis mais lenta. O motorista passa a não perceber pedestres e veículos que vêm pelos lados."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao sentir o carro sendo empurrado por um vento lateral forte, o condutor deve:",
   "a": [
    "Segurar firme o volante e reduzir",
    "Acelerar bastante para atravessar logo o trecho",
    "Soltar o volante para o carro se ajustar sozinho",
    "Frear bruscamente até parar o veículo na pista"
   ],
   "c": 0,
   "e": "Rajadas laterais desviam o carro da faixa. Mãos firmes no volante e velocidade menor ajudam a manter a trajetória. Frear bruscamente pode causar derrapagem."
  },
  {
   "m": "Direção defensiva",
   "p": "Em caso de pane na rodovia, a primeira coisa a fazer é:",
   "a": [
    "Descer e começar o conserto imediatamente",
    "Ligar o farol alto e esperar dentro do carro",
    "Parar onde estiver, no meio da faixa de rolamento",
    "Ligar o pisca-alerta e tirar o carro da pista"
   ],
   "c": 3,
   "e": "O veículo parado na pista é um grande risco de batida. Sinalize com o pisca-alerta e tire o carro da pista, se possível. Depois, coloque o triângulo."
  },
  {
   "m": "Direção defensiva",
   "p": "Se a luz de advertência do airbag permanecer acesa no painel com o carro ligado, isso indica:",
   "a": [
    "Possível falha no sistema do airbag",
    "Que o airbag acabou de ser acionado por um impacto",
    "Que o airbag está pronto e funcionando normalmente",
    "Que o cinto do motorista está bem afivelado"
   ],
   "c": 0,
   "e": "A luz do airbag deve acender ao ligar o carro e apagar em seguida. Se ficar acesa, o sistema pode não abrir numa batida e precisa ser checado por uma oficina."
  },
  {
   "m": "Primeiros socorros",
   "p": "A frequência normal do pulso de um adulto em repouso fica, aproximadamente, entre:",
   "a": [
    "5 e 15 batimentos por minuto",
    "20 e 40 batimentos por minuto",
    "60 e 100 batimentos por minuto",
    "150 e 200 batimentos por minuto"
   ],
   "c": 2,
   "e": "O normal no adulto em repouso é de 60 a 100 batimentos por minuto. Pulso muito rápido e fraco pode indicar estado de choque."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma pessoa que passa por um acidente, não envolvida nele, e não ajuda nem chama socorro, podendo fazê-lo sem risco:",
   "a": [
    "Só é punida se for motorista profissional",
    "Pode responder por omissão de socorro pelo Código Penal",
    "Só é punida se conhecer a vítima",
    "Não tem nenhum dever legal, pois não causou o acidente"
   ],
   "c": 1,
   "e": "O dever de socorro vale para todos. O Código Penal (art. 135) pune quem deixa de ajudar ou de pedir socorro, quando possível sem risco pessoal."
  },
  {
   "m": "Primeiros socorros",
   "p": "Por que se deve cobrir a vítima em estado de choque com um cobertor ou casaco?",
   "a": [
    "Para evitar a perda de calor do corpo",
    "Para esconder os ferimentos dos curiosos",
    "Para fazê-la suar e eliminar toxinas",
    "Para impedir que ela se mexa"
   ],
   "c": 0,
   "e": "No choque, a vítima perde calor com facilidade. Aquecê-la, sem exagero, ajuda a manter o funcionamento do organismo."
  },
  {
   "m": "Primeiros socorros",
   "p": "Por que a distância da sinalização deve ser maior em vias de velocidade mais alta?",
   "a": [
    "Porque a lei exige que o triângulo fique sempre a 1 km do carro",
    "Porque em vias rápidas passam menos veículos que nas cidades",
    "Porque veículos mais rápidos precisam de mais espaço para frear",
    "Porque o triângulo fica menos visível sobre o asfalto novo"
   ],
   "c": 2,
   "e": "Quanto maior a velocidade, maior a distância que o motorista percorre até perceber o perigo e parar. Por isso a sinalização precisa começar mais longe."
  },
  {
   "m": "Meio ambiente",
   "p": "Carregar peso desnecessário no porta-malas por longos períodos:",
   "a": [
    "Melhora a frenagem do veículo",
    "Não interfere no desempenho",
    "Aumenta o consumo de combustível",
    "Diminui o consumo de combustível"
   ],
   "c": 2,
   "e": "Quanto mais pesado o veículo, mais força o motor precisa fazer e mais combustível gasta. Tire do carro o que não for usar."
  },
  {
   "m": "Meio ambiente",
   "p": "Entre os combustíveis abaixo, o que mais emite material particulado (fumaça preta) é:",
   "a": [
    "Etanol",
    "GNV (gás natural veicular)",
    "Óleo diesel",
    "Gasolina"
   ],
   "c": 2,
   "e": "Os motores a diesel são os maiores emissores de fuligem e também de NOx. Por isso existem o diesel S10 e o Arla 32."
  },
  {
   "m": "Meio ambiente",
   "p": "A obrigação de fabricantes e vendedores de receberem de volta pneus, baterias e óleo usados é chamada de:",
   "a": [
    "Recall",
    "Inspeção veicular",
    "Licenciamento anual",
    "Logística reversa"
   ],
   "c": 3,
   "e": "Logística reversa (Política Nacional de Resíduos Sólidos) faz o produto usado voltar a quem fabricou ou vendeu, para reciclagem ou descarte correto."
  },
  {
   "m": "Mecânica básica",
   "p": "A caixa de câmbio (caixa de marchas) serve para:",
   "a": [
    "Variar a força e a velocidade enviadas às rodas",
    "Absorver os impactos causados pelos buracos do piso",
    "Filtrar as impurezas do óleo lubrificante do motor",
    "Gerar energia elétrica e recarregar a bateria"
   ],
   "c": 0,
   "e": "Marchas baixas dão mais força (arrancada e subida); marchas altas dão mais velocidade com menor giro do motor."
  },
  {
   "m": "Mecânica básica",
   "p": "Na partida com cabos auxiliares (a 'chupeta'), a ligação correta entre as baterias é:",
   "a": [
    "Apenas o cabo positivo ligado, sem nenhum negativo",
    "Positivo com positivo e negativo com negativo (ou massa)",
    "Apenas o cabo negativo ligado entre as duas baterias",
    "Positivo com negativo e negativo com positivo"
   ],
   "c": 1,
   "e": "Inverter os polos causa faíscas e pode queimar módulos eletrônicos. Positivo (+, vermelho) no positivo; negativo no negativo ou na massa."
  },
  {
   "m": "Mecânica básica",
   "p": "A peça que transforma o movimento de sobe e desce dos pistões em movimento giratório é o(a):",
   "a": [
    "Radiador do arrefecimento",
    "Virabrequim (árvore de manivelas)",
    "Cárter (reservatório de óleo)",
    "Comando de válvulas do cabeçote"
   ],
   "c": 1,
   "e": "As bielas ligam os pistões ao virabrequim, que converte o vai e vem em rotação e a envia para a transmissão."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 11,
 "q": [
  {
   "m": "Legislação",
   "p": "Quais placas de regulamentação NÃO têm formato circular?",
   "a": [
    "Sentido proibido e Proibido estacionar",
    "Proibido virar à esquerda e à direita",
    "Velocidade máxima e Proibido ultrapassar",
    "Parada obrigatória e Dê a preferência"
   ],
   "c": 3,
   "e": "Só duas fogem do círculo: PARE (octógono) e Dê a preferência (triângulo com ponta para baixo). Formatos únicos ajudam a reconhecê-las até de costas ou cobertas."
  },
  {
   "m": "Legislação",
   "p": "Ao condutor que, em acidente com vítima, presta pronto e integral socorro a ela:",
   "a": [
    "Não se impõe prisão em flagrante nem se exige fiança",
    "Não é dado nenhum benefício legal",
    "Aplica-se a pena em dobro",
    "Cassa-se a CNH na hora"
   ],
   "c": 0,
   "e": "Art. 301: socorrer a vítima de forma pronta e integral livra o condutor da prisão em flagrante e da fiança. É um incentivo legal ao socorro."
  },
  {
   "m": "Legislação",
   "p": "O condutor que, em 12 meses, tem DUAS ou mais infrações gravíssimas terá a suspensão aplicada ao atingir:",
   "a": [
    "14 pontos",
    "20 pontos",
    "30 pontos",
    "40 pontos"
   ],
   "c": 1,
   "e": "Com 2 ou mais gravíssimas, o limite cai para 20 pontos. Com 1 gravíssima é 30, e sem gravíssima é 40 pontos."
  },
  {
   "m": "Legislação",
   "p": "Deixar de dar passagem a veículo de emergência em serviço de urgência, com sirene e luz ligadas, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 189: não dar passagem a ambulância, bombeiros ou polícia em serviço de urgência devidamente identificados é gravíssima."
  },
  {
   "m": "Legislação",
   "p": "Losango amarelo com o desenho de duas setas verticais, uma para cima e outra para baixo, indica:",
   "a": [
    "Pista dividida",
    "Via passa a ter mão dupla",
    "Proibido ultrapassar",
    "Siga em frente"
   ],
   "c": 1,
   "e": "Avisa que a via passa a ter mão dupla (sentido duplo). Cuidado com veículos vindo de frente."
  },
  {
   "m": "Legislação",
   "p": "Um condutor que vira à direita onde existe esta placa comete infração por:",
   "a": [
    "Desrespeitar uma placa de advertência",
    "Desobedecer à sinalização de regulamentação",
    "Parar em local proibido",
    "Transitar em velocidade incompatível"
   ],
   "c": 1,
   "e": "A R-4b é placa de regulamentação (círculo, borda vermelha). Desobedecê-la é infração. Placas de advertência só alertam sobre perigos.",
   "placa": "proibido_virar_dir"
  },
  {
   "m": "Legislação",
   "p": "Placa em forma de X (cruz de Santo André), colocada junto a trilhos que cruzam a via, indica:",
   "a": [
    "Área de manobra de trens com preferência para carros",
    "Cruz de Santo André: cruzamento com linha férrea",
    "Cruzamento de vias urbanas",
    "Proibido trânsito de veículos"
   ],
   "c": 1,
   "e": "A cruz de Santo André marca a passagem de nível com a linha de trem. O trem sempre tem preferência: pare, olhe e escute antes de cruzar."
  },
  {
   "m": "Legislação",
   "p": "Em rodovia sem placa, de pista simples ou dupla, a velocidade máxima para caminhões e ônibus é:",
   "a": [
    "80 km/h",
    "90 km/h",
    "100 km/h",
    "110 km/h"
   ],
   "c": 1,
   "e": "Art. 61: os 'demais veículos' (caminhões, ônibus etc.) têm limite de 90 km/h em rodovias, tanto de pista simples quanto de pista dupla."
  },
  {
   "m": "Legislação",
   "p": "A via destinada a recolher e distribuir o trânsito que precisa entrar ou sair das vias de trânsito rápido ou arteriais é a via:",
   "a": [
    "Local",
    "De trânsito rápido",
    "Rural",
    "Coletora"
   ],
   "c": 3,
   "e": "Via coletora: faz a ligação entre as vias locais e as vias de maior fluxo (arteriais e de trânsito rápido). Sem placa, o limite é 40 km/h."
  },
  {
   "m": "Legislação",
   "p": "Para se habilitar nas categorias C, D ou E, o condutor NÃO pode, nos últimos 12 meses:",
   "a": [
    "Ter cometido infração grave ou gravíssima, nem ser reincidente em média",
    "Ter recebido qualquer multa, mesmo leve",
    "Ter trocado de veículo",
    "Ter mudado de endereço"
   ],
   "c": 0,
   "e": "Art. 145, III: nos últimos 12 meses, não pode ter infração grave ou gravíssima nem ser reincidente em infrações médias. Leves não impedem."
  },
  {
   "m": "Legislação",
   "p": "Numa via com limite de 40 km/h, um carro foi flagrado com velocidade considerada de 46 km/h. A infração é:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "46 km/h é 15% acima de 40 (6/40). Até 20% acima do limite, a infração é média (art. 218, I). Não existe excesso de velocidade leve."
  },
  {
   "m": "Legislação",
   "p": "Dirigir ameaçando pedestres que estão atravessando a via ou os demais veículos é infração:",
   "a": [
    "Leve, com advertência",
    "Média, com multa simples",
    "Grave, com retenção do veículo",
    "Gravíssima, com suspensão do direito de dirigir"
   ],
   "c": 3,
   "e": "Art. 170: gravíssima, com suspensão do direito de dirigir e recolhimento do documento de habilitação."
  },
  {
   "m": "Direção defensiva",
   "p": "O momento mais perigoso de uma chuva, quanto à aderência dos pneus, costuma ser:",
   "a": [
    "Logo no início, quando a água se mistura ao óleo da pista",
    "Quando a chuva para de repente e o sol volta a aparecer",
    "Depois de várias horas de chuva forte e contínua",
    "Durante a madrugada, quando a temperatura do asfalto cai"
   ],
   "c": 0,
   "e": "Nos primeiros minutos a água se mistura com óleo, poeira e borracha acumulados no asfalto, formando uma camada muito escorregadia."
  },
  {
   "m": "Direção defensiva",
   "p": "Uma regra prática para escolher a marcha em uma descida íngreme é usar:",
   "a": [
    "A mesma marcha que seria usada para subir o trecho",
    "O ponto morto, controlando tudo com o freio",
    "Qualquer marcha, desde que o carro tenha ABS",
    "A marcha mais alta, para o motor girar menos"
   ],
   "c": 0,
   "e": "A marcha que você usaria para subir a ladeira costuma dar freio motor suficiente para descê-la com segurança."
  },
  {
   "m": "Direção defensiva",
   "p": "Um veículo vem na contramão invadindo sua faixa. A melhor reação é:",
   "a": [
    "Desviar para a esquerda, ocupando a faixa que ele deixou livre",
    "Manter a faixa e acelerar, pois a preferência é sua",
    "Parar no meio da pista e esperar que ele desvie",
    "Reduzir, alertar e desviar para a direita"
   ],
   "c": 3,
   "e": "Desviar para a esquerda é perigoso: o outro pode voltar para a faixa dele e bater de frente. Reduza e saia pela direita, buscando o acostamento."
  },
  {
   "m": "Direção defensiva",
   "p": "Um veículo que vai à sua frente reduz e liga a seta para entrar à direita. A atitude defensiva é:",
   "a": [
    "Aproximar-se da traseira dele para ocupar o espaço",
    "Desviar pela esquerda sem olhar, para não perder tempo",
    "Reduzir também e manter distância",
    "Buzinar para que ele faça a conversão mais rápido"
   ],
   "c": 2,
   "e": "Quem vai virar precisa reduzir muito. Reduza também e mantenha distância: ele pode parar de repente para um pedestre na esquina."
  },
  {
   "m": "Direção defensiva",
   "p": "O triângulo de segurança deve ser colocado:",
   "a": [
    "Encostado na traseira do carro, junto à placa",
    "Na frente do veículo, encostado no para-choque",
    "Atrás do veículo, com boa antecedência",
    "Em cima do teto do carro, para ser bem visto"
   ],
   "c": 2,
   "e": "O triângulo serve para avisar com antecedência. Encostado no carro, ele não dá tempo de reação. As normas do Contran exigem pelo menos 30 metros atrás do veículo; em vias rápidas, mais longe."
  },
  {
   "m": "Direção defensiva",
   "p": "Uma bola atravessa a rua à sua frente, saindo entre carros estacionados. O motorista defensivo deve:",
   "a": [
    "Reduzir, pois pode vir uma criança atrás",
    "Desviar da bola e seguir na mesma velocidade",
    "Buzinar e acelerar para passar logo pelo local",
    "Passar por cima da bola sem mudar a trajetória"
   ],
   "c": 0,
   "e": "Onde tem bola, pode ter criança atrás. Crianças agem por impulso e não avaliam o perigo. Reduzir já prepara o carro para uma parada rápida."
  },
  {
   "m": "Direção defensiva",
   "p": "Mesmo falando no viva-voz, a conversa ao celular pode ser perigosa porque:",
   "a": [
    "Divide a atenção e atrasa as reações",
    "É sempre infração gravíssima, igual a segurar o aparelho",
    "Faz o rádio e o GPS pararem de funcionar",
    "Descarrega a bateria do carro mais rapidamente"
   ],
   "c": 0,
   "e": "Além de tirar as mãos e os olhos, a conversa tira a mente da direção. Mesmo sem segurar o aparelho, ligações longas ou tensas aumentam o tempo de reação."
  },
  {
   "m": "Direção defensiva",
   "p": "Antes de abrir a porta do carro estacionado do lado da via, o condutor ou passageiro deve:",
   "a": [
    "Abrir rapidamente para não atrapalhar o trânsito",
    "Buzinar antes de abrir para avisar quem vem atrás",
    "Abrir só metade da porta, sem precisar olhar",
    "Olhar o retrovisor e por cima do ombro"
   ],
   "c": 3,
   "e": "Abrir a porta sem olhar pode derrubar um ciclista ou motociclista que vem passando. O CTB (art. 49) só permite abrir a porta depois de se certificar de que não há perigo."
  },
  {
   "m": "Primeiros socorros",
   "p": "Depois de iniciar as compressões em uma vítima em parada, o leigo deve continuar até:",
   "a": [
    "Perceber que o corpo da vítima esfriou",
    "Fazer 30 compressões e parar para descansar",
    "O socorro chegar ou a vítima voltar a respirar",
    "Completar exatamente 1 minuto de compressões"
   ],
   "c": 2,
   "e": "As compressões mantêm o sangue circulando. Só pare quando a equipe assumir, a vítima mostrar sinais de vida ou você não aguentar mais."
  },
  {
   "m": "Primeiros socorros",
   "p": "Quando o condutor não tem condições de socorrer pessoalmente a vítima sem risco, ele cumpre o dever de socorro ao:",
   "a": [
    "Pedir o socorro das autoridades, como o 192 ou 193",
    "Esperar que outra pessoa tome a iniciativa",
    "Ir embora do local e avisar a família da vítima mais tarde",
    "Apenas anotar a placa dos veículos"
   ],
   "c": 0,
   "e": "Prestar socorro inclui solicitar ajuda especializada. Quem não pode ajudar diretamente deve acionar o socorro."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao controlar o sangramento ao redor de um objeto encravado, o socorrista deve:",
   "a": [
    "Lavar o ferimento com álcool antes de cobrir",
    "Pressionar com força bem em cima do objeto",
    "Retirar o objeto com cuidado antes de começar a comprimir",
    "Fazer compressão ao redor do objeto, sem pressioná-lo"
   ],
   "c": 3,
   "e": "A pressão deve ser feita em volta do objeto, com panos ou rolos de tecido, sem empurrá-lo para dentro."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao avaliar várias vítimas, o socorrista leigo deve dar atenção primeiro àquela que:",
   "a": [
    "Está sentada no acostamento, falando ao celular",
    "Está andando pelo local, confusa e assustada",
    "Está calada e imóvel, podendo estar inconsciente",
    "Está gritando muito de dor e pedindo ajuda"
   ],
   "c": 2,
   "e": "Pegadinha clássica: quem grita está consciente e respirando. A vítima quieta e imóvel pode estar inconsciente ou sem respirar e precisa de atenção primeiro."
  },
  {
   "m": "Meio ambiente",
   "p": "Em uma rodovia, em velocidade alta, sobre o consumo de combustível é correto afirmar:",
   "a": [
    "Janelas abertas aumentam a resistência do ar e o consumo",
    "O ar-condicionado não consome nenhum combustível",
    "Janelas abertas sempre economizam mais que o ar ligado",
    "A velocidade não tem influência sobre o consumo"
   ],
   "c": 0,
   "e": "Em alta velocidade, janelas abertas atrapalham a aerodinâmica e o consumo sobe, podendo superar o gasto do ar-condicionado. Na cidade, em baixa velocidade, é o contrário."
  },
  {
   "m": "Meio ambiente",
   "p": "Manter o motor regulado e a manutenção em dia traz qual benefício ambiental?",
   "a": [
    "Aumenta a emissão de fumaça pelo escapamento",
    "Deixa o motor mais barulhento e mais potente",
    "Menor consumo e menor emissão de poluentes",
    "Não faz nenhuma diferença na poluição do ar"
   ],
   "c": 2,
   "e": "Motor regulado queima o combustível de forma completa: gasta menos e polui menos. É a atitude ambiental mais simples do condutor."
  },
  {
   "m": "Meio ambiente",
   "p": "O óleo lubrificante usado jogado no solo ou na rede de esgoto:",
   "a": [
    "É filtrado pelo solo e não causa dano",
    "Pode contaminar uma grande quantidade de água",
    "Se decompõe sozinho em poucas horas",
    "Serve como adubo para hortas e jardins"
   ],
   "c": 1,
   "e": "Uma pequena quantidade de óleo forma uma película que contamina enorme volume de água e prejudica a vida aquática e o solo."
  },
  {
   "m": "Mecânica básica",
   "p": "A função das velas de ignição é:",
   "a": [
    "Medir a temperatura do líquido do radiador",
    "Injetar o combustível dentro do cilindro",
    "Iluminar o compartimento do motor à noite",
    "Produzir a faísca que inflama a mistura"
   ],
   "c": 3,
   "e": "Nos motores a gasolina, etanol ou flex, a vela solta uma centelha no fim da compressão e inicia a queima da mistura."
  },
  {
   "m": "Mecânica básica",
   "p": "Na hora de completar ou trocar o óleo do motor, deve-se usar:",
   "a": [
    "Óleo de câmbio misturado ao óleo de motor",
    "O óleo com a especificação indicada pelo fabricante",
    "O óleo mais grosso disponível no posto de combustível",
    "Qualquer óleo de motor, pois todos são iguais"
   ],
   "c": 1,
   "e": "Viscosidade e especificação erradas prejudicam a lubrificação. O manual indica o tipo certo para cada motor."
  },
  {
   "m": "Mecânica básica",
   "p": "Não se deve abrir a tampa do radiador ou do reservatório com o motor quente porque:",
   "a": [
    "O motor pode apagar sozinho e não pegar mais",
    "O líquido perde todo o aditivo ao entrar em contato com o ar",
    "A ventoinha desliga e só volta a funcionar na oficina",
    "O sistema está sob pressão e o líquido fervente pode espirrar"
   ],
   "c": 3,
   "e": "Quente, o sistema fica pressurizado e o líquido passa de 100 °C. Ao abrir, ele jorra e causa queimaduras graves. Espere esfriar."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 12,
 "q": [
  {
   "m": "Legislação",
   "p": "Ao perceber que vai ser ultrapassado, o condutor que está na faixa da esquerda deve:",
   "a": [
    "Deslocar-se para a faixa da direita, sem acelerar",
    "Frear bruscamente para dar passagem",
    "Manter-se na faixa e ligar o pisca-alerta",
    "Acelerar para não ser ultrapassado"
   ],
   "c": 0,
   "e": "Art. 30: quem é ultrapassado deve ir para a direita (se estiver na esquerda) e não pode aumentar a velocidade."
  },
  {
   "m": "Legislação",
   "p": "A pena para o crime de homicídio culposo na direção de veículo automotor (art. 302), sem agravantes, é:",
   "a": [
    "Apenas multa gravíssima x10",
    "Detenção de 6 meses a 1 ano, ou multa",
    "Detenção de 2 a 4 anos e suspensão ou proibição de dirigir",
    "Reclusão de 12 a 30 anos"
   ],
   "c": 2,
   "e": "Art. 302: detenção de 2 a 4 anos e suspensão ou proibição de obter a permissão ou a habilitação. Culposo = sem intenção de matar."
  },
  {
   "m": "Legislação",
   "p": "Defensas metálicas e barreiras de concreto na lateral da rodovia são dispositivos auxiliares de:",
   "a": [
    "Proteção contínua",
    "Sinalização educativa",
    "Sinalização sonora",
    "Uso temporário"
   ],
   "c": 0,
   "e": "São dispositivos de proteção contínua: impedem que o veículo saia da pista ou invada a contramão, reduzindo a gravidade dos acidentes."
  },
  {
   "m": "Legislação",
   "p": "Losango amarelo com uma linha em zigue-zague (várias curvas seguidas) indica:",
   "a": [
    "Curva acentuada",
    "Pista sinuosa",
    "Pista irregular",
    "Pista escorregadia"
   ],
   "c": 1,
   "e": "Seta em zigue-zague = pista sinuosa, ou seja, várias curvas em sequência. Curva acentuada mostra uma única curva fechada."
  },
  {
   "m": "Legislação",
   "p": "No exame de sangue, configura crime de embriaguez ao volante a concentração igual ou superior a:",
   "a": [
    "1 decigrama de álcool por litro de sangue",
    "2 decigramas de álcool por litro de sangue",
    "6 decigramas de álcool por litro de sangue",
    "10 decigramas de álcool por litro de sangue"
   ],
   "c": 2,
   "e": "Art. 306, § 1º, I: 6 dg/L de sangue (equivale a 0,3 mg/L no bafômetro). Abaixo disso, ainda há a infração administrativa do art. 165."
  },
  {
   "m": "Legislação",
   "p": "O condutor que se RECUSA a fazer o teste do bafômetro:",
   "a": [
    "Sofre somente a remoção do veículo",
    "Recebe as mesmas penalidades de quem dirige alcoolizado",
    "Não sofre nenhuma punição",
    "Comete apenas infração leve"
   ],
   "c": 1,
   "e": "Art. 165-A: a recusa é gravíssima, multa x10 (R$ 2.934,70) e suspensão por 12 meses, igual ao art. 165. Recusar não livra ninguém da punição."
  },
  {
   "m": "Legislação",
   "p": "Estacionar o veículo ao lado de outro, em fila dupla, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 181, XI: fila dupla é grave (5 pontos), com remoção do veículo. Mesmo com o pisca-alerta ligado continua sendo infração."
  },
  {
   "m": "Legislação",
   "p": "Com o semáforo verde, mas com o trânsito parado logo depois do cruzamento, o condutor deve:",
   "a": [
    "Aguardar antes do cruzamento para não ficar retido nele",
    "Buzinar para os veículos da frente andarem",
    "Desviar pelo acostamento ou pela calçada",
    "Avançar e parar no meio do cruzamento"
   ],
   "c": 0,
   "e": "Art. 45: mesmo com o sinal verde, não se deve entrar no cruzamento se houver risco de ficar parado nele, bloqueando a passagem da via transversal."
  },
  {
   "m": "Legislação",
   "p": "Losango amarelo com o desenho de um carro deixando marcas sinuosas atrás indica:",
   "a": [
    "Declive acentuado",
    "Pista sinuosa",
    "Área de derrapagem para testes",
    "Pista escorregadia"
   ],
   "c": 3,
   "e": "As marcas em 'S' atrás do carro mostram derrapagem: pista escorregadia. Reduza a velocidade e evite frear ou virar bruscamente."
  },
  {
   "m": "Legislação",
   "p": "Com esta placa no local, o condutor que deseja voltar no sentido contrário deve:",
   "a": [
    "Dar ré até a esquina anterior e entrar na outra rua",
    "Retornar usando o acostamento",
    "Fazer o retorno ali mesmo, desde que com cuidado",
    "Procurar outro local onde o retorno seja permitido"
   ],
   "c": 3,
   "e": "A R-5a proíbe o retorno naquele ponto. O jeito certo é seguir e retornar onde for permitido. Dar ré na via para isso também é irregular.",
   "placa": "proibido_retornar_esq"
  },
  {
   "m": "Legislação",
   "p": "No processo de primeira habilitação, o candidato é submetido, entre outros, aos exames de:",
   "a": [
    "Vista apenas, refeito todo ano",
    "Sangue e raio-X do tórax",
    "Aptidão física e mental e avaliação psicológica",
    "Audiometria e teste de esforço físico"
   ],
   "c": 2,
   "e": "Art. 147: entre os exames estão o de aptidão física e mental (médico) e a avaliação psicológica, além do teórico e do prático."
  },
  {
   "m": "Legislação",
   "p": "Além de habilitar a dirigir, a CNH vale em todo o território nacional como:",
   "a": [
    "Título de eleitor",
    "Documento de identidade",
    "Comprovante de residência",
    "Documento do veículo"
   ],
   "c": 1,
   "e": "Art. 159: a CNH tem fé pública e equivale a documento de identidade em todo o país."
  },
  {
   "m": "Direção defensiva",
   "p": "Você começou uma ultrapassagem e percebe que um veículo vem em sentido contrário mais perto do que imaginava. O mais seguro é:",
   "a": [
    "Ficar emparelhado esperando o outro veículo reduzir",
    "Desistir e voltar para trás do veículo",
    "Acelerar ao máximo e tentar concluir a manobra",
    "Ligar o pisca-alerta para avisar quem vem de frente"
   ],
   "c": 1,
   "e": "Se ainda não emparelhou, desistir é a decisão defensiva. Teimar com a ultrapassagem é a principal causa de colisão frontal."
  },
  {
   "m": "Direção defensiva",
   "p": "Em pista simples, a colisão frontal ocorre com mais frequência:",
   "a": [
    "Em retornos feitos dentro de postos de combustível",
    "Em ultrapassagens mal feitas e ao cortar curvas",
    "Ao estacionar de ré em vagas na rua",
    "Em cruzamentos controlados por semáforo"
   ],
   "c": 1,
   "e": "Ultrapassar sem visibilidade, cortar curvas ou dormir ao volante leva o carro para a contramão, onde vem o tráfego de frente."
  },
  {
   "m": "Direção defensiva",
   "p": "Buracos, pista sem acostamento e sinalização apagada são condições adversas de:",
   "a": [
    "Condutor",
    "Via",
    "Trânsito",
    "Luz"
   ],
   "c": 1,
   "e": "Tudo que se refere ao estado da pista (buracos, falta de acostamento, obras, sinalização ruim) é condição adversa de via."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao se aproximar de uma passagem de nível (cruzamento com linha de trem) sem cancela, o condutor deve:",
   "a": [
    "Cruzar sem parar, a menos que ouça o apito do trem",
    "Buzinar bem forte e cruzar sem precisar parar",
    "Acelerar para cruzar os trilhos o mais rápido possível",
    "Reduzir, olhar e escutar dos dois lados antes de cruzar"
   ],
   "c": 3,
   "e": "O trem não consegue parar ou desviar. Certifique-se de que nenhum trem se aproxima, olhando para os dois lados, antes de atravessar os trilhos."
  },
  {
   "m": "Direção defensiva",
   "p": "Se o veículo parou logo depois de uma curva, o triângulo deve ser colocado:",
   "a": [
    "Logo atrás do carro, ainda dentro da curva",
    "Em lugar nenhum, pois em curvas o triângulo é dispensado",
    "Na frente do veículo, depois da curva",
    "Antes da curva, para avisar quem vem"
   ],
   "c": 3,
   "e": "Quem vem pela curva não enxerga o carro parado. O aviso precisa estar antes da curva, num trecho em que o triângulo seja visto com antecedência."
  },
  {
   "m": "Direção defensiva",
   "p": "O uso do cinto de segurança é obrigatório:",
   "a": [
    "Para todos os ocupantes, mas apenas em rodovias",
    "Apenas nos bancos dianteiros, para todos ocupantes",
    "Apenas para o motorista, em qualquer tipo de via",
    "Para todos os ocupantes, em todas as vias"
   ],
   "c": 3,
   "e": "O art. 65 do CTB obriga o uso do cinto pelo condutor e por todos os passageiros, em todas as vias do país, inclusive na cidade e no banco de trás."
  },
  {
   "m": "Direção defensiva",
   "p": "O 'efeito chicote', que o encosto de cabeça ajuda a evitar, acontece quando:",
   "a": [
    "A cabeça vai para trás e para a frente, bruscamente",
    "O volante gira sozinho depois de uma manobra",
    "O carro derrapa e gira numa curva fechada",
    "O motorista freia de leve em uma descida"
   ],
   "c": 0,
   "e": "É o movimento violento da cabeça para trás e para a frente, típico de batidas traseiras, que lesiona músculos e vértebras do pescoço."
  },
  {
   "m": "Direção defensiva",
   "p": "Num veículo que só tem banco dianteiro (como uma picape cabine simples), a criança menor de 10 anos:",
   "a": [
    "Pode ir na caçamba, desde que acompanhada",
    "Não pode ser transportada nesse veículo, de jeito nenhum",
    "Pode ir na frente, no dispositivo adequado",
    "Pode ir no banco da frente usando só o cinto"
   ],
   "c": 2,
   "e": "As normas do Contran permitem a criança no banco da frente quando o veículo só tem esse banco, desde que use o dispositivo adequado à sua idade, peso e altura."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma vítima com suspeita de hemorragia interna pede água insistentemente. O socorrista deve:",
   "a": [
    "Dar bastante água para repor o sangue perdido",
    "Dar café forte para aumentar a pressão",
    "Não dar líquidos e aguardar o socorro",
    "Dar suco com açúcar para dar energia"
   ],
   "c": 2,
   "e": "Sede é sinal comum de hemorragia, mas a vítima pode precisar de cirurgia e pode vomitar e se engasgar. Não dê nada pela boca."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em um acidente envolvendo caminhão com placa laranja de produto perigoso, o leigo deve:",
   "a": [
    "Aproximar-se para ler a carga e tentar conter o vazamento",
    "Cobrir o vazamento com terra usando as próprias mãos",
    "Manter distância, não tocar na carga e informar o socorro",
    "Retirar o motorista e a carga do caminhão o quanto antes"
   ],
   "c": 2,
   "e": "Produtos perigosos podem ser tóxicos, inflamáveis ou explosivos. Afaste-se, isole a área de longe e passe ao 193 os números do painel laranja, se puder ver."
  },
  {
   "m": "Primeiros socorros",
   "p": "O primeiro cuidado com uma queimadura de pele causada por calor é:",
   "a": [
    "Aplicar pasta de dente para refrescar a pele",
    "Passar manteiga ou margarina na pele para aliviar a ardência",
    "Colocar gelo direto sobre a pele por bastante tempo",
    "Resfriar o local com água corrente em temperatura ambiente"
   ],
   "c": 3,
   "e": "Água corrente fria (não gelada) por vários minutos esfria a pele e alivia a dor. Manteiga, pasta e gelo pioram a lesão."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma vítima está caída no meio de uma pista movimentada, sem possibilidade de sinalizar a tempo. O socorrista deve:",
   "a": [
    "Sentá-la no meio da pista para ver se está bem",
    "Colocá-la no banco do próprio carro e levá-la ao hospital",
    "Removê-la com cuidado para local seguro, mantendo-a alinhada",
    "Deixá-la na pista e aguardar o socorro sem sinalizar"
   ],
   "c": 2,
   "e": "Risco de atropelamento é risco iminente. Nesse caso, a remoção cuidadosa, em bloco, para local seguro é justificada."
  },
  {
   "m": "Meio ambiente",
   "p": "O ônibus sinaliza que vai sair do ponto. A atitude cidadã do condutor que vem atrás é:",
   "a": [
    "Facilitar a saída, reduzindo a velocidade",
    "Fechar a passagem para não perder a vez",
    "Buzinar para que o ônibus espere mais um pouco",
    "Acelerar para passar antes que ele saia"
   ],
   "c": 0,
   "e": "Facilitar a saída do coletivo é gentileza que beneficia dezenas de passageiros e evita manobras perigosas."
  },
  {
   "m": "Meio ambiente",
   "p": "Ao ouvir a sirene e ver as luzes de uma ambulância em serviço de urgência, o condutor deve:",
   "a": [
    "Deixar livre a passagem, indo para a direita se possível",
    "Seguir colado atrás dela para ganhar tempo",
    "Acelerar para ficar à frente dela e abrir caminho",
    "Parar bruscamente no meio da faixa em que está"
   ],
   "c": 0,
   "e": "Veículos de emergência em serviço têm prioridade (art. 29, VII). Abra passagem pela direita com segurança; seguir colado atrás deles é proibido."
  },
  {
   "m": "Meio ambiente",
   "p": "Na ausência de ciclovia, ciclofaixa ou acostamento, a bicicleta deve circular:",
   "a": [
    "Na contramão, para enxergar os carros que vêm",
    "Nos bordos da pista, no mesmo sentido dos veículos",
    "No meio da faixa da esquerda, para ser visto",
    "Pela calçada, dividindo espaço com os pedestres"
   ],
   "c": 1,
   "e": "Art. 58 do CTB: a bicicleta anda nos bordos da pista, no mesmo sentido de circulação, e tem preferência sobre os veículos automotores."
  },
  {
   "m": "Mecânica básica",
   "p": "Ao acelerar, o giro do motor sobe, mas o veículo não ganha velocidade na mesma proporção. Isso indica:",
   "a": [
    "Amortecedores novos",
    "Pneus calibrados corretamente",
    "Filtro de combustível limpo",
    "Embreagem patinando"
   ],
   "c": 3,
   "e": "É o sintoma clássico de disco de embreagem gasto: o motor gira, mas a força não chega inteira às rodas. Fica pior em subidas."
  },
  {
   "m": "Mecânica básica",
   "p": "Nos motores a diesel, a queima do combustível acontece:",
   "a": [
    "Pela ação do carburador sobre a mistura",
    "Pelo calor do ar fortemente comprimido no cilindro",
    "Pela faísca das velas de ignição, como na gasolina",
    "Pelo aquecimento do líquido do radiador"
   ],
   "c": 1,
   "e": "O diesel não usa vela de ignição: o ar é tão comprimido que esquenta e o combustível injetado pega fogo sozinho."
  },
  {
   "m": "Mecânica básica",
   "p": "O nível do líquido de arrefecimento deve ser verificado:",
   "a": [
    "Com o motor frio, no reservatório de expansão",
    "Somente quando a luz do óleo acender no painel",
    "Pela vareta de óleo, com o motor em marcha lenta",
    "Com o motor quente, logo depois de uma viagem"
   ],
   "c": 0,
   "e": "Com o motor frio, o nível no reservatório deve ficar entre as marcas MIN e MAX. Quente, há risco de queimadura e a leitura engana."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 13,
 "q": [
  {
   "m": "Legislação",
   "p": "Dirigir veículo sem possuir Permissão ou CNH, GERANDO PERIGO DE DANO, é crime com pena de:",
   "a": [
    "Reclusão de 2 a 5 anos",
    "Detenção de 6 meses a 1 ano, ou multa",
    "Apenas advertência por escrito",
    "Detenção de 2 a 4 anos"
   ],
   "c": 1,
   "e": "Art. 309: o crime exige perigo de dano. Sem esse perigo, há apenas a infração administrativa gravíssima com multa x3 (art. 162, I)."
  },
  {
   "m": "Legislação",
   "p": "Dirigir com o braço do lado de fora do veículo é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "Art. 252, I: média. O mesmo vale para dirigir com calçado que não se firma nos pés ou com apenas uma das mãos."
  },
  {
   "m": "Legislação",
   "p": "O semáforo está verde para você, mas o agente de trânsito no cruzamento faz sinal de parada. Você deve:",
   "a": [
    "Seguir, pois o semáforo está verde",
    "Parar, pois a ordem do agente prevalece",
    "Seguir devagar, sem parar",
    "Buzinar para avisar o agente"
   ],
   "c": 1,
   "e": "A ordem do agente está no topo da hierarquia (art. 89). Ele pode estar organizando o trânsito por um motivo que você não vê, como um acidente."
  },
  {
   "m": "Legislação",
   "p": "O patrulhamento e a fiscalização do trânsito nas rodovias federais são feitos pela:",
   "a": [
    "Jari",
    "Guarda Municipal",
    "Polícia Civil",
    "Polícia Rodoviária Federal"
   ],
   "c": 3,
   "e": "A PRF integra o Sistema Nacional de Trânsito e atua nas rodovias e estradas federais. A Jari não fiscaliza, apenas julga recursos."
  },
  {
   "m": "Legislação",
   "p": "À noite, as luzes de posição (lanternas) devem ficar acesas quando o veículo estiver:",
   "a": [
    "Parado para embarque/desembarque ou carga/descarga",
    "Guardado dentro da garagem",
    "Em movimento em via iluminada, no lugar do farol",
    "Circulando em túnel durante o dia"
   ],
   "c": 0,
   "e": "Art. 40: à noite, o veículo parado para embarque, desembarque, carga ou descarga deve manter as luzes de posição acesas para ser visto."
  },
  {
   "m": "Legislação",
   "p": "Losango amarelo mostrando um caminhão sobre uma rampa descendente, com a indicação '10%', avisa sobre:",
   "a": [
    "Área de escape para caminhões",
    "Proibido trânsito de caminhões",
    "Declive acentuado",
    "Aclive acentuado"
   ],
   "c": 2,
   "e": "Rampa descendo = declive acentuado. Use marcha reduzida para o motor ajudar a segurar o veículo e não abuse do freio."
  },
  {
   "m": "Legislação",
   "p": "Estacionar no acostamento de uma rodovia, sem motivo de força maior, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 0,
   "e": "Art. 181, VII: leve, com remoção. Em pane ou emergência (força maior) o uso do acostamento é permitido, sinalizando o veículo."
  },
  {
   "m": "Legislação",
   "p": "Esta placa indica:",
   "a": [
    "Distância de 60 metros até um perigo",
    "Velocidade máxima permitida de 60 km/h",
    "Velocidade recomendada de 60 km/h",
    "Velocidade mínima permitida de 60 km/h"
   ],
   "c": 1,
   "e": "R-19: número com 'km/h' dentro do círculo de borda vermelha = velocidade MÁXIMA permitida. Passar desse valor é excesso de velocidade.",
   "placa": "vel_max_60"
  },
  {
   "m": "Legislação",
   "p": "Para se reabilitar após o prazo da cassação, o condutor deve:",
   "a": [
    "Submeter-se novamente aos exames exigidos para a habilitação",
    "Apresentar declaração do empregador",
    "Fazer somente o exame médico",
    "Apenas pagar uma taxa de reativação"
   ],
   "c": 0,
   "e": "Art. 263, § 2º: na reabilitação o condutor refaz os exames necessários à habilitação, como se fosse tirar a carteira de novo."
  },
  {
   "m": "Legislação",
   "p": "O pedestre que comete infração (ex.: andar pela pista onde é proibido) fica sujeito a multa de:",
   "a": [
    "Valor de infração grave",
    "Nenhuma, pedestre não pode ser multado",
    "50% do valor da infração leve",
    "Valor de infração média"
   ],
   "c": 2,
   "e": "Art. 254: o pedestre também pode ser multado. A multa é de 50% do valor da infração de natureza leve."
  },
  {
   "m": "Legislação",
   "p": "Ao parar no sinal vermelho, a frente do veículo deve ficar:",
   "a": [
    "Antes da linha de retenção",
    "Depois da faixa de pedestres, mais perto do cruzamento",
    "Exatamente em cima da linha de retenção, para ganhar tempo",
    "Sobre a faixa de pedestres"
   ],
   "c": 0,
   "e": "O veículo para antes da linha de retenção, deixando a faixa de pedestres livre. Parar sobre a faixa na mudança do sinal é infração (art. 183)."
  },
  {
   "m": "Legislação",
   "p": "São documentos de porte obrigatório para conduzir um veículo:",
   "a": [
    "CNH e comprovante do seguro particular",
    "Apenas o RG do condutor",
    "CNH (ou Permissão para Dirigir) e o CRLV",
    "Nota fiscal do veículo e comprovante de residência"
   ],
   "c": 2,
   "e": "Arts. 133 e 159: o condutor deve portar a habilitação (CNH/PPD/ACC) e o CRLV do veículo. Ambos podem estar na versão digital."
  },
  {
   "m": "Direção defensiva",
   "p": "Em qual situação a distância de seguimento deve ser AUMENTADA?",
   "a": [
    "À noite, na chuva ou atrás de veículos grandes",
    "Ao seguir um carro de passeio pequeno e leve",
    "Em pista seca e reta, durante o dia",
    "Quando o motorista está descansado e atento"
   ],
   "c": 0,
   "e": "Visibilidade ruim, pista molhada e veículos grandes (que tapam a visão) pedem mais distância. Também aumente com motorista cansado e carro carregado."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao frear forte em carro com ABS, o pedal vibra e faz ruído. Isso indica:",
   "a": [
    "Que um dos pneus furou durante a freada",
    "Que o ABS está funcionando normalmente",
    "Que o nível do fluido de freio está baixo",
    "Um defeito grave no sistema de freios"
   ],
   "c": 1,
   "e": "A vibração e o barulho são o ABS aliviando e aplicando a pressão várias vezes por segundo. É normal: mantenha o pé firme."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao avistar animais próximos à pista de uma rodovia, o condutor deve:",
   "a": [
    "Dar sinal de farol alto para assustá-los e tirá-los da pista",
    "Reduzir e ficar pronto para parar, sem manobras bruscas",
    "Manter a velocidade e desviar só no último segundo",
    "Buzinar forte e acelerar para os animais se afastarem"
   ],
   "c": 1,
   "e": "O animal é imprevisível e pode entrar na pista. Reduzir evita a batida e desvios bruscos que podem capotar o carro."
  },
  {
   "m": "Direção defensiva",
   "p": "Em geral, o retrovisor convexo (curvo) faz os objetos parecerem:",
   "a": [
    "Invertidos, de cabeça para baixo",
    "Exatamente do mesmo tamanho real",
    "Mais distantes do que realmente estão",
    "Maiores e mais próximos do que estão"
   ],
   "c": 2,
   "e": "O espelho convexo amplia o campo de visão mas faz os veículos parecerem mais longe. Por isso alguns trazem o aviso de que os objetos estão mais próximos do que parecem."
  },
  {
   "m": "Direção defensiva",
   "p": "Misturar bebida alcoólica com remédios que dão sono (como alguns antialérgicos) faz com que:",
   "a": [
    "Um medicamento anule o efeito do outro no organismo",
    "O álcool seja eliminado do sangue mais rápido",
    "Os efeitos se somem e o sono aumente",
    "Não haja nenhuma mudança no reflexo do condutor"
   ],
   "c": 2,
   "e": "Álcool e medicamentos depressores potencializam um ao outro. A mistura aumenta muito a sonolência e a lentidão dos reflexos, mesmo em pequenas doses."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao fazer uma conversão à direita, o motorista deve ter atenção especial com:",
   "a": [
    "Ciclistas e motos que seguem reto pela direita",
    "O motorista que está logo atrás do seu carro",
    "As placas de velocidade da via em que vai entrar",
    "Os veículos que vêm em sentido contrário pela esquerda"
   ],
   "c": 0,
   "e": "Ao virar à direita, o carro cruza o caminho de quem segue reto junto ao bordo. Confira o retrovisor direito e o ponto cego antes de converter."
  },
  {
   "m": "Direção defensiva",
   "p": "Para ajustar a distância do volante, uma referência prática é: com as costas apoiadas no banco, o motorista deve conseguir:",
   "a": [
    "Apoiar os pulsos no alto do volante",
    "Apoiar os cotovelos no aro do volante",
    "Alcançar o volante só com a ponta dos dedos",
    "Encostar o peito no volante ao se inclinar"
   ],
   "c": 0,
   "e": "Se os pulsos alcançam o topo do volante com as costas apoiadas, ao segurar nas laterais os braços ficam levemente dobrados: posição de controle e distância segura do airbag."
  },
  {
   "m": "Direção defensiva",
   "p": "O condutor cuja CNH exige o uso de óculos ou lentes de contato deve:",
   "a": [
    "Usá-los só se for parado pela fiscalização",
    "Usá-los apenas à noite",
    "Usá-los apenas em rodovias",
    "Usá-los sempre que estiver dirigindo"
   ],
   "c": 3,
   "e": "Se o exame médico indicou lentes corretivas, isso fica anotado na CNH e o uso é obrigatório sempre ao dirigir. Sem elas, o condutor não enxerga com a nitidez exigida."
  },
  {
   "m": "Primeiros socorros",
   "p": "Antes de se aproximar das vítimas de um acidente, o socorrista leigo deve garantir:",
   "a": [
    "Que os veículos sejam empurrados para o acostamento",
    "A própria segurança e a segurança do local",
    "Que as vítimas estejam fora dos veículos",
    "Que a polícia já tenha chegado ao local"
   ],
   "c": 1,
   "e": "Um socorrista ferido vira mais uma vítima. Por isso, a primeira preocupação é a segurança de quem ajuda e do local."
  },
  {
   "m": "Primeiros socorros",
   "p": "Na avaliação inicial de uma vítima, o leigo deve observar principalmente:",
   "a": [
    "Pressão do pneu, nível de óleo e combustível",
    "Tipo sanguíneo, idade e alergias",
    "Consciência, respiração e pulso",
    "Cor dos olhos, altura e peso"
   ],
   "c": 2,
   "e": "Na avaliação inicial, o leigo verifica se a vítima responde (consciência), se respira e se tem pulso."
  },
  {
   "m": "Primeiros socorros",
   "p": "São sinais comuns de fratura:",
   "a": [
    "Fome, muita sede e sono",
    "Coceira, espirros e olhos lacrimejando",
    "Pele quente e vermelha no corpo inteiro",
    "Dor forte, inchaço e deformidade no local"
   ],
   "c": 3,
   "e": "Dor intensa no local, inchaço, deformidade e incapacidade de movimentar indicam possível fratura. Na dúvida, trate como fratura."
  },
  {
   "m": "Primeiros socorros",
   "p": "Podem servir como tala improvisada para imobilizar uma fratura:",
   "a": [
    "Fio de arame fino, bem apertado sobre a pele",
    "Mangueira ainda quente retirada do motor",
    "Corda molhada com álcool, amarrada sobre o osso",
    "Papelão, revista enrolada ou pedaço de madeira"
   ],
   "c": 3,
   "e": "Materiais rígidos e limpos, como papelão, revistas ou madeira, servem de tala, sempre com algo macio entre a tala e a pele."
  },
  {
   "m": "Meio ambiente",
   "p": "Atitudes de gentileza no trânsito, como dar passagem e agradecer, contribuem para:",
   "a": [
    "Atrasar o trânsito e irritar quem vem atrás",
    "Diminuir a atenção do condutor na direção",
    "Reduzir o estresse e o risco de acidentes",
    "Aumentar os conflitos entre os motoristas"
   ],
   "c": 2,
   "e": "Cordialidade diminui a tensão entre os usuários da via. Motorista calmo toma decisões melhores e se envolve em menos acidentes."
  },
  {
   "m": "Meio ambiente",
   "p": "A inspeção veicular ambiental tem como finalidade principal:",
   "a": [
    "Avaliar a emissão de gases poluentes e o ruído do veículo",
    "Verificar se o condutor está com a CNH dentro da validade",
    "Conferir se o IPVA e o seguro obrigatório estão pagos",
    "Medir o desgaste dos bancos e do acabamento interno"
   ],
   "c": 0,
   "e": "O CTB (art. 104) prevê inspeção dos veículos em circulação para avaliar segurança, emissão de gases poluentes e ruído."
  },
  {
   "m": "Meio ambiente",
   "p": "Queimar pneus velhos é uma prática:",
   "a": [
    "Indicada para eliminar mosquitos da vizinhança",
    "Proibida, pois libera fumaça tóxica e polui o ar",
    "Permitida em áreas rurais, sem nenhuma restrição",
    "Recomendada, pois é a forma de reciclar a borracha"
   ],
   "c": 1,
   "e": "A queima de pneus a céu aberto é proibida: solta fumaça negra cheia de substâncias tóxicas e contamina o ar e o solo."
  },
  {
   "m": "Mecânica básica",
   "p": "Na troca do óleo do motor, normalmente também se recomenda trocar o:",
   "a": [
    "Disco de embreagem",
    "Filtro de óleo",
    "Líquido do radiador",
    "Fluido de freio"
   ],
   "c": 1,
   "e": "O filtro retém as impurezas do óleo. Óleo novo com filtro saturado volta a ficar sujo rápido; siga o manual."
  },
  {
   "m": "Mecânica básica",
   "p": "Fazem parte do sistema de ignição:",
   "a": [
    "Molas, amortecedores e bandejas",
    "Disco, pastilha e cilindro mestre",
    "Radiador, bomba d'água e válvula termostática",
    "Bobina, velas e cabos de vela"
   ],
   "c": 3,
   "e": "A bobina eleva a tensão, os cabos levam a corrente e as velas produzem a faísca. As outras opções são arrefecimento, freios e suspensão."
  },
  {
   "m": "Mecânica básica",
   "p": "Um chiado metálico agudo ao frear geralmente indica:",
   "a": [
    "Pneus recém-calibrados com ar frio",
    "Óleo do motor acima do nível máximo",
    "Bateria nova ainda sem carga completa",
    "Pastilhas de freio gastas"
   ],
   "c": 3,
   "e": "Muitas pastilhas têm um aviso metálico que raspa no disco quando estão no fim. Troque logo para não danificar o disco."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 14,
 "q": [
  {
   "m": "Legislação",
   "p": "Esta placa pertence ao grupo das placas de:",
   "a": [
    "Advertência",
    "Regulamentação",
    "Indicação",
    "Educativas"
   ],
   "c": 1,
   "e": "O triângulo de ponta para baixo (R-2) é placa de regulamentação, apesar do formato diferente. Ela impõe uma obrigação: dar a preferência.",
   "placa": "de_preferencia"
  },
  {
   "m": "Legislação",
   "p": "Quando o infrator não é identificado no ato, o proprietário tem quanto tempo, contado da notificação da autuação, para indicar o condutor?",
   "a": [
    "5 dias",
    "15 dias",
    "30 dias",
    "60 dias"
   ],
   "c": 2,
   "e": "Art. 257, § 7º (Lei 14.071/2020): o prazo para indicar o condutor passou de 15 para 30 dias. Se não indicar, o proprietário fica responsável pela infração."
  },
  {
   "m": "Legislação",
   "p": "Além da multa, deixar de usar o cinto de segurança gera a medida administrativa de:",
   "a": [
    "Recolhimento do documento de habilitação",
    "Remoção do veículo ao depósito",
    "Retenção do veículo até a colocação do cinto",
    "Suspensão imediata do direito de dirigir"
   ],
   "c": 2,
   "e": "Art. 167: infração grave (5 pontos), com retenção do veículo até que o cinto seja colocado. Basta afivelar para seguir viagem."
  },
  {
   "m": "Legislação",
   "p": "Se o condutor com Permissão para Dirigir cometer uma infração gravíssima durante a permissão:",
   "a": [
    "Fará apenas um novo exame teórico",
    "Terá a permissão prorrogada por mais 1 ano",
    "Não receberá a CNH e terá de reiniciar o processo de habilitação",
    "Pagará a multa e receberá a CNH normalmente"
   ],
   "c": 2,
   "e": "Art. 148, § 4º: quem não cumprir os requisitos ao fim da PPD (sem grave, sem gravíssima, sem reincidir em média) recomeça todo o processo de habilitação."
  },
  {
   "m": "Legislação",
   "p": "O órgão executivo de trânsito do estado, que cuida da habilitação de condutores e do registro e licenciamento de veículos, é o:",
   "a": [
    "Jari",
    "Detran",
    "Cetran",
    "Contran"
   ],
   "c": 1,
   "e": "O Detran executa: faz os exames, expede a CNH, registra e licencia os veículos. Contran e Cetran normatizam; a Jari julga recursos."
  },
  {
   "m": "Legislação",
   "p": "A ultrapassagem pela DIREITA é permitida quando o veículo da frente:",
   "a": [
    "Está abaixo da velocidade máxima da via",
    "Sinalizou que vai entrar à esquerda",
    "Está com o pisca-alerta ligado",
    "É um caminhão ou ônibus"
   ],
   "c": 1,
   "e": "Art. 29, IX: se o veículo da frente está posicionado e sinalizou que vai virar à esquerda, você pode passar pela direita dele."
  },
  {
   "m": "Legislação",
   "p": "Na moto, quando o PASSAGEIRO está sem capacete, quem é punido?",
   "a": [
    "Ninguém, se o trajeto for curto",
    "Só o passageiro, com multa leve",
    "O proprietário, com advertência",
    "O condutor, com gravíssima e suspensão"
   ],
   "c": 3,
   "e": "Art. 244, II: transportar passageiro sem capacete é infração do condutor, gravíssima, com suspensão do direito de dirigir."
  },
  {
   "m": "Legislação",
   "p": "Estacionar no local e horário em que esta placa proíbe é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "É a R-6a (proibido estacionar). Desrespeitá-la é média (art. 181, XVIII). Parar rapidamente para embarque e desembarque é permitido.",
   "placa": "proibido_estacionar"
  },
  {
   "m": "Legislação",
   "p": "O sinal verde do semáforo dá ao condutor:",
   "a": [
    "Permissão para seguir, com atenção ao cruzamento",
    "Preferência até sobre ambulância com sirene ligada",
    "Direito absoluto de passar sem olhar para os lados",
    "Ordem de acelerar ao máximo"
   ],
   "c": 0,
   "e": "Verde é permissão, não garantia. Pedestres terminando a travessia e veículos de emergência com sirene e luz ligadas continuam com prioridade."
  },
  {
   "m": "Legislação",
   "p": "Em pista com várias faixas no mesmo sentido e sem faixa especial, as faixas da DIREITA destinam-se a:",
   "a": [
    "Veículos mais lentos e de maior porte",
    "Veículos de maior velocidade",
    "Somente motocicletas",
    "Ultrapassagens"
   ],
   "c": 0,
   "e": "Art. 29, IV: as faixas da direita são para os veículos mais lentos e de maior porte; as da esquerda, para ultrapassagem e veículos mais rápidos."
  },
  {
   "m": "Legislação",
   "p": "Ao encontrar placas laranjas de obras indicando desvio e faixa interditada, o condutor deve:",
   "a": [
    "Ignorar, pois só valem as placas permanentes",
    "Reduzir e seguir a sinalização temporária",
    "Usar o acostamento para passar mais rápido",
    "Manter a velocidade, pois as obras são para os operários"
   ],
   "c": 1,
   "e": "A sinalização temporária de obras deve ser obedecida como as demais. Ela existe para proteger trabalhadores e condutores numa situação fora do normal."
  },
  {
   "m": "Legislação",
   "p": "Placa circular de borda vermelha com um caminhão desenhado e cortado por tarja indica:",
   "a": [
    "Proibido trânsito de caminhões",
    "Saída de caminhões",
    "Peso máximo permitido",
    "Rota obrigatória para caminhões"
   ],
   "c": 0,
   "e": "É a R-9, proibido trânsito de caminhões. Quando há só um número com 't' no círculo, a placa limita o peso, não proíbe um tipo de veículo."
  },
  {
   "m": "Direção defensiva",
   "p": "Para conferir o ponto cego antes de mudar de faixa, o condutor deve:",
   "a": [
    "Confiar apenas no retrovisor interno, que mostra tudo",
    "Dar dois toques na buzina antes de iniciar a manobra",
    "Olhar rapidamente por cima do ombro, para o lado da mudança",
    "Abrir a janela e colocar a cabeça para fora do carro"
   ],
   "c": 2,
   "e": "Uma olhada rápida, de relance, mostra o que os espelhos escondem. Deve ser rápida para não tirar os olhos da frente por muito tempo."
  },
  {
   "m": "Direção defensiva",
   "p": "Sobre o álcool e a direção, é correto dizer que mesmo pequenas doses:",
   "a": [
    "Só começam a fazer efeito depois de cerca de seis horas",
    "Já atrasam a reação e dão falsa confiança",
    "Melhoram os reflexos e deixam o motorista mais relaxado",
    "Não interferem se o motorista já estiver acostumado a beber"
   ],
   "c": 1,
   "e": "O álcool deixa o motorista mais lento e mais confiante ao mesmo tempo, uma combinação perigosa. Por isso a lei tem tolerância zero."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao perceber à frente uma pista com cascalho, areia ou óleo, o condutor deve:",
   "a": [
    "Frear forte em cima do trecho para parar logo",
    "Virar o volante de um lado para o outro para testar a pista",
    "Reduzir antes e passar sem manobras bruscas",
    "Acelerar para atravessar o trecho o mais rápido possível"
   ],
   "c": 2,
   "e": "Areia, óleo e cascalho reduzem a aderência. Diminua a velocidade antes e atravesse em linha reta, sem frear nem virar com força em cima do trecho."
  },
  {
   "m": "Direção defensiva",
   "p": "A distância de parada de um veículo é a soma da:",
   "a": [
    "Distância de frenagem com a distância de seguimento",
    "Distância de reação com a distância de frenagem",
    "Largura da via com o comprimento total do veículo",
    "Distância de seguimento com a distância de ultrapassagem"
   ],
   "c": 1,
   "e": "Distância de reação: o que o carro anda entre ver o perigo e pisar no freio. Distância de frenagem: o que anda depois de pisar até parar. Somadas = distância de parada."
  },
  {
   "m": "Direção defensiva",
   "p": "Um encosto de cabeça regulado muito baixo, na altura do pescoço, numa batida traseira:",
   "a": [
    "Não faz nenhuma diferença para a segurança",
    "Evita que o cinto de segurança trave no impacto",
    "Pode agravar a lesão no pescoço",
    "Protege ainda melhor a cabeça e o pescoço"
   ],
   "c": 2,
   "e": "Se o encosto estiver baixo, a cabeça se dobra para trás por cima dele, aumentando o risco de lesão na cervical. Ajuste a altura sempre que outra pessoa usar o banco."
  },
  {
   "m": "Direção defensiva",
   "p": "Conduzir motocicleta sem usar capacete de segurança é infração:",
   "a": [
    "Leve, apenas com multa",
    "Média, com retenção da moto",
    "Grave, com retenção da moto",
    "Gravíssima, com suspensão"
   ],
   "c": 3,
   "e": "O art. 244, I, prevê infração gravíssima com suspensão do direito de dirigir. A mesma regra vale quando é o passageiro que está sem capacete."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao comprar um capacete, o motociclista deve verificar:",
   "a": [
    "Se tem selo do Inmetro e é do tamanho certo",
    "Se combina com a cor e o estilo da motocicleta",
    "Se fica bem folgado, para ser mais confortável",
    "Se é o modelo mais barato e leve da loja"
   ],
   "c": 0,
   "e": "O capacete deve ser certificado pelo Inmetro (selo) e ficar justo na cabeça, sem folga. Capacete grande demais se desloca e pode sair num acidente."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao passar por um ônibus escolar parado embarcando ou desembarcando alunos, o condutor deve:",
   "a": [
    "Buzinar bem forte para alertar as crianças",
    "Reduzir bastante, pois crianças podem surgir",
    "Ultrapassar o ônibus escolar pela direita",
    "Acelerar para passar logo e liberar a via"
   ],
   "c": 1,
   "e": "Crianças que descem do ônibus podem atravessar pela frente dele, escondidas da sua visão. Passe muito devagar e pronto para parar."
  },
  {
   "m": "Primeiros socorros",
   "p": "O número da Defesa Civil, usado em casos como desabamentos e enchentes, é:",
   "a": [
    "190",
    "191",
    "192",
    "199"
   ],
   "c": 3,
   "e": "199 = Defesa Civil. Ela atua em desastres como enchentes, deslizamentos e desabamentos."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em uma rodovia, para indicar o local do acidente ao socorro, é muito útil informar:",
   "a": [
    "Apenas o nome da cidade mais próxima, sem outros detalhes",
    "O número da rodovia, o quilômetro e o sentido",
    "Somente a cor do asfalto e das placas",
    "O horário em que você saiu de casa"
   ],
   "c": 1,
   "e": "Rodovia, km e sentido permitem localizar o acidente com precisão. A placa de quilometragem fica na beira da estrada."
  },
  {
   "m": "Primeiros socorros",
   "p": "O pisca-alerta do veículo envolvido em acidente deve ser:",
   "a": [
    "Ligado, para alertar os demais motoristas",
    "Desligado, para não descarregar a bateria",
    "Ligado apenas se houver vítimas graves",
    "Ligado só depois que o socorro chegar"
   ],
   "c": 0,
   "e": "O pisca-alerta é a primeira e mais rápida forma de sinalizar. Deve ser ligado assim que possível, junto com o triângulo."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma vítima tem um pedaço de metal encravado na perna. O leigo deve:",
   "a": [
    "Empurrar o objeto mais para dentro",
    "Girar o objeto devagar para soltá-lo com cuidado da carne",
    "Não retirar o objeto e fixá-lo para que não se mova",
    "Puxar o objeto rapidamente para aliviar a dor"
   ],
   "c": 2,
   "e": "O objeto pode estar tampando um vaso sanguíneo. Retirá-lo pode causar hemorragia grave. Fixe-o com panos ao redor e aguarde o socorro."
  },
  {
   "m": "Meio ambiente",
   "p": "O ciclista desmontado, empurrando a bicicleta, é equiparado:",
   "a": [
    "A um pedestre, em direitos e deveres",
    "A um condutor de ciclomotor habilitado",
    "A um veículo de carga, por levar a bicicleta",
    "A um motociclista, devendo usar capacete"
   ],
   "c": 0,
   "e": "Art. 68, §1º: quem empurra a bicicleta a pé é equiparado ao pedestre e pode, por exemplo, usar a faixa de pedestres."
  },
  {
   "m": "Meio ambiente",
   "p": "Uma atitude de direção econômica é:",
   "a": [
    "Observar o trânsito à frente e tirar o pé do acelerador antes",
    "Andar colado no veículo da frente",
    "Aproximar-se do semáforo vermelho acelerando e frear em cima",
    "Manter o pé apoiado no pedal da embreagem"
   ],
   "c": 0,
   "e": "Antecipar as situações permite desacelerar aos poucos, usando o embalo do carro. Assim se freia menos e se gasta menos combustível."
  },
  {
   "m": "Meio ambiente",
   "p": "Ser um condutor cidadão significa:",
   "a": [
    "Dirigir sempre no limite máximo de velocidade",
    "Ter prioridade sobre os pedestres e os ciclistas",
    "Respeitar as leis somente quando há fiscalização",
    "Respeitar as normas e os direitos de todos na via"
   ],
   "c": 3,
   "e": "Cidadania no trânsito é respeitar as regras sempre, com ou sem fiscal, e lembrar que a via é de todos: pedestres, ciclistas, motociclistas e motoristas."
  },
  {
   "m": "Mecânica básica",
   "p": "No tempo de admissão de um motor de quatro tempos ocorre:",
   "a": [
    "A entrada da mistura de ar e combustível no cilindro",
    "A compressão da mistura pelo pistão que sobe",
    "A saída dos gases queimados pelo tubo de escapamento",
    "A faísca da vela que inicia a queima da mistura"
   ],
   "c": 0,
   "e": "Admissão é 'entrada': a válvula de admissão abre e o pistão desce aspirando a mistura ar-combustível."
  },
  {
   "m": "Mecânica básica",
   "p": "A pressão correta dos pneus é a indicada:",
   "a": [
    "Por qualquer valor, desde que igual nos quatro",
    "Sempre a máxima escrita na lateral do pneu",
    "Pelo fabricante do veículo, no manual ou em etiqueta",
    "Pelo frentista do posto, de acordo com a experiência"
   ],
   "c": 2,
   "e": "A pressão ideal vem no manual, na coluna da porta ou na tampa do tanque, e pode mudar conforme a carga. O valor da lateral do pneu é o máximo suportado."
  },
  {
   "m": "Mecânica básica",
   "p": "A troca do óleo do motor deve ser feita:",
   "a": [
    "Somente quando o óleo estiver bem escuro na vareta",
    "Uma vez a cada cinco anos, mesmo rodando muito",
    "Apenas quando a luz do óleo acender no painel",
    "Conforme a quilometragem ou o tempo indicados no manual"
   ],
   "c": 3,
   "e": "Vale o que vencer primeiro, km ou tempo, mesmo que o carro rode pouco. Óleo escuro não é sinal confiável."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 15,
 "q": [
  {
   "m": "Legislação",
   "p": "Se a notificação da autuação não for expedida em até 30 dias após a infração, o auto de infração:",
   "a": [
    "Continua valendo normalmente",
    "Tem o valor da multa dobrado",
    "Será arquivado e seu registro julgado insubsistente",
    "Vira advertência por escrito"
   ],
   "c": 2,
   "e": "Art. 281, parágrafo único, II: o órgão de trânsito tem até 30 dias para expedir a notificação da autuação. Passou disso, o auto é arquivado."
  },
  {
   "m": "Legislação",
   "p": "Em rodovia com acostamento e sem local apropriado para virar à esquerda, o condutor deve:",
   "a": [
    "Virar de qualquer ponto, apenas sinalizando",
    "Parar na faixa da esquerda e esperar",
    "Usar o acostamento do lado esquerdo",
    "Aguardar no acostamento, à direita, e cruzar a pista quando for seguro"
   ],
   "c": 3,
   "e": "Art. 37: na falta de local apropriado, quem vai virar à esquerda ou retornar espera no acostamento da direita e só cruza quando estiver seguro."
  },
  {
   "m": "Legislação",
   "p": "Ultrapassar pela direita, fora das situações permitidas, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "Art. 199: média. É permitido ultrapassar pela direita quando o veículo da frente indicou que vai entrar à esquerda."
  },
  {
   "m": "Legislação",
   "p": "Para recuperar o direito de dirigir após o fim do prazo da suspensão, o condutor deve:",
   "a": [
    "Apenas pagar todas as multas",
    "Esperar mais 5 anos",
    "Ser aprovado no curso de reciclagem",
    "Refazer o exame prático de direção"
   ],
   "c": 2,
   "e": "Art. 261, § 2º: o direito de dirigir só é devolvido depois de cumprida a suspensão e de aprovação no curso de reciclagem."
  },
  {
   "m": "Legislação",
   "p": "Placa circular de borda vermelha com o desenho de um pedestre cortado por tarja indica:",
   "a": [
    "Proibido trânsito de pedestres",
    "Pedestre ande pela esquerda",
    "Área escolar",
    "Passagem sinalizada de pedestres"
   ],
   "c": 0,
   "e": "É a R-29, proibido trânsito de pedestres, usada por exemplo em vias expressas. O aviso de travessia de pedestres é placa amarela de advertência."
  },
  {
   "m": "Legislação",
   "p": "Em rodovia de pista DUPLA sem placa, a velocidade máxima para automóveis, camionetas e motocicletas é:",
   "a": [
    "90 km/h",
    "100 km/h",
    "110 km/h",
    "120 km/h"
   ],
   "c": 2,
   "e": "Art. 61: rodovia de pista dupla = 110 km/h para automóveis, camionetas e motos; 90 km/h para os demais veículos."
  },
  {
   "m": "Legislação",
   "p": "Segundo o CTB, o crime de omissão de socorro do condutor envolvido no acidente existe mesmo que:",
   "a": [
    "O condutor, impedido por justa causa, tenha acionado a autoridade",
    "A vítima tenha sido socorrida por outras pessoas",
    "Não haja nenhuma vítima no acidente",
    "O condutor tenha socorrido a vítima"
   ],
   "c": 1,
   "e": "Art. 304, parágrafo único: o crime existe ainda que a omissão seja suprida por terceiros ou que a vítima tenha morte instantânea ou ferimentos leves."
  },
  {
   "m": "Legislação",
   "p": "Motocicletas, motonetas e ciclomotores devem circular com o farol baixo aceso:",
   "a": [
    "Somente à noite",
    "Somente em rodovias",
    "Somente sob chuva",
    "De dia e de noite"
   ],
   "c": 3,
   "e": "Art. 40, parágrafo único: veículos de duas rodas motorizados circulam sempre com farol baixo aceso, de dia e de noite, para serem vistos."
  },
  {
   "m": "Legislação",
   "p": "Losango amarelo com a silhueta de uma vaca ou boi indica:",
   "a": [
    "Animais na pista",
    "Feira de animais à frente",
    "Fazenda com serviços turísticos",
    "Proibido trânsito de veículos de tração animal"
   ],
   "c": 0,
   "e": "Advertência de animais na pista, comum em zonas rurais. Reduza a velocidade, principalmente à noite."
  },
  {
   "m": "Legislação",
   "p": "Entrar em uma rua onde está esta placa, no sentido em que ela está voltada, significa:",
   "a": [
    "Entrar em uma via sem saída",
    "Desobedecer uma placa de advertência",
    "Transitar na contramão de direção",
    "Usar um trecho de estacionamento proibido"
   ],
   "c": 2,
   "e": "A R-3 avisa que aquele sentido é proibido. Quem entra está circulando na contramão, o que é infração e muito perigoso.",
   "placa": "sentido_proibido"
  },
  {
   "m": "Legislação",
   "p": "O transporte de carga em veículo com peso bruto total acima de 3.500 kg exige, no mínimo, a categoria:",
   "a": [
    "A",
    "C",
    "B",
    "ACC"
   ],
   "c": 1,
   "e": "Art. 143, III: categoria C = veículos de carga com PBT acima de 3.500 kg. A B vai só até 3.500 kg."
  },
  {
   "m": "Legislação",
   "p": "Losango amarelo com o desenho de duas crianças caminhando indica:",
   "a": [
    "Proibido trânsito de pedestres",
    "Passagem sinalizada de escolares",
    "Pedestres andem pela direita",
    "Parque infantil com estacionamento"
   ],
   "c": 1,
   "e": "Avisa que há travessia de crianças (área escolar). Reduza a velocidade e redobre a atenção, principalmente na entrada e saída das aulas."
  },
  {
   "m": "Direção defensiva",
   "p": "Qual destes fatores AUMENTA o tempo de reação do condutor?",
   "a": [
    "Estar descansado e bem alimentado antes de dirigir",
    "Sono, álcool e distração com o celular",
    "Ter pneus novos e freios recém-revisados",
    "Usar o cinto de segurança bem ajustado ao corpo"
   ],
   "c": 1,
   "e": "Cansaço, álcool, remédios e distração deixam o cérebro mais lento. Pneus e freios influenciam a distância de frenagem, não o tempo de reação."
  },
  {
   "m": "Direção defensiva",
   "p": "A maneira mais eficaz de evitar derrapagens é:",
   "a": [
    "Frear somente com o freio de mão em pista molhada",
    "Calibrar os pneus bem acima do recomendado",
    "Fazer as curvas sempre em ponto morto",
    "Dirigir em velocidade compatível e com pneus bons"
   ],
   "c": 3,
   "e": "A maioria das derrapagens vem de velocidade alta para a condição da pista, pneus gastos e manobras bruscas. Prevenir é mais fácil do que corrigir."
  },
  {
   "m": "Direção defensiva",
   "p": "Durante uma derrapagem, a atitude que mais piora a situação é:",
   "a": [
    "Segurar o volante com firmeza e calma",
    "Frear bruscamente e girar o volante com violência",
    "Olhar para o lugar para onde quer levar o carro",
    "Tirar o pé do acelerador com suavidade"
   ],
   "c": 1,
   "e": "Freada brusca trava as rodas e movimentos violentos no volante tiram o resto da aderência. Suavidade é a regra para recuperar o controle."
  },
  {
   "m": "Direção defensiva",
   "p": "Na direção defensiva, o elemento PREVISÃO significa:",
   "a": [
    "Saber de cor as leis de trânsito e o significado das placas",
    "Antecipar o risco antes que ele aconteça",
    "Ter reflexos rápidos para frear quando algo aparecer",
    "Manter o carro revisado, com pneus e freios em ordem"
   ],
   "c": 1,
   "e": "Previsão é antever o perigo: imaginar que a criança pode atravessar ou que o carro parado pode sair. Saber as leis é 'conhecimento'; reflexo e manobra são 'habilidade'."
  },
  {
   "m": "Direção defensiva",
   "p": "Com o carro cheio de passageiros e bagagem, a calibragem dos pneus deve ser:",
   "a": [
    "Reduzida, para o pneu absorver melhor o peso",
    "Feita com os pneus quentes, depois de rodar",
    "A de carga máxima indicada no manual",
    "Igual à de uso urbano, em qualquer situação"
   ],
   "c": 2,
   "e": "Os fabricantes indicam uma pressão maior para o carro carregado. Pneu com pressão baixa para o peso esquenta, gasta mais e deixa o carro instável."
  },
  {
   "m": "Direção defensiva",
   "p": "A forma correta de usar o cinto de três pontos é com a faixa de baixo:",
   "a": [
    "Sobre os ossos do quadril (bacia)",
    "Solta, com folga, para não apertar o corpo",
    "Sobre a barriga, na altura do umbigo",
    "Embaixo do braço, para não incomodar"
   ],
   "c": 0,
   "e": "A faixa inferior deve ficar sobre os ossos do quadril, que suportam a força do impacto; a diagonal passa pelo meio do ombro e do peito, longe do pescoço. Cinto na barriga pode lesionar órgãos."
  },
  {
   "m": "Direção defensiva",
   "p": "A audição é importante para o motorista porque permite perceber:",
   "a": [
    "A distância exata até o veículo que está à frente",
    "A cor do semáforo quando ele está muito distante",
    "Sirenes, buzinas e ruídos anormais do carro",
    "As placas de regulamentação ao longo da via"
   ],
   "c": 2,
   "e": "Pela audição o condutor percebe ambulâncias, buzinas e barulhos estranhos no veículo. Som muito alto dentro do carro atrapalha essa percepção."
  },
  {
   "m": "Direção defensiva",
   "p": "Um pedestre usando bengala branca indica, em geral, que ele:",
   "a": [
    "Tem deficiência visual e exige atenção especial",
    "Está pedindo carona aos motoristas que passam",
    "É um agente de trânsito orientando a travessia",
    "Vai atravessar fora da faixa de propósito"
   ],
   "c": 0,
   "e": "A bengala branca identifica pessoas cegas ou com baixa visão. O motorista deve parar, esperar com calma e não buzinar, para não assustar nem confundir."
  },
  {
   "m": "Primeiros socorros",
   "p": "Sobre os curiosos que se aglomeram no local do acidente, o socorrista deve:",
   "a": [
    "Afastá-los ou dar a eles tarefas úteis, como sinalizar",
    "Pedir que ajudem a retirar as vítimas dos carros",
    "Deixá-los em volta das vítimas para protegê-las do sol e da chuva",
    "Pedir que deem água e comida às vítimas"
   ],
   "c": 0,
   "e": "Aglomeração atrapalha o socorro e cria risco de atropelamento. O ideal é afastar os curiosos ou orientá-los a ajudar na sinalização."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao conversar com uma vítima consciente, o socorrista deve:",
   "a": [
    "Contar a ela detalhes sobre os outros feridos graves",
    "Pedir que ela mova a cabeça para os lados para testar",
    "Dizer a ela quem foi o culpado pelo acidente",
    "Acalmá-la e evitar comentários sobre a gravidade"
   ],
   "c": 3,
   "e": "Tranquilizar a vítima ajuda a reduzir o medo e o risco de choque. Comentários alarmantes pioram o estado emocional."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao ligar para o socorro, uma das informações mais importantes a passar é:",
   "a": [
    "O local exato do acidente, com pontos de referência",
    "A marca, o modelo e a cor de todos os veículos envolvidos",
    "O valor estimado do prejuízo dos veículos",
    "O nome completo de quem provocou o acidente"
   ],
   "c": 0,
   "e": "Sem o endereço exato (rua, rodovia, km, sentido, referência), a equipe não chega. As outras informações não ajudam o resgate."
  },
  {
   "m": "Primeiros socorros",
   "p": "Um motociclista caído de bruços está respirando e não há risco no local. O leigo deve:",
   "a": [
    "Virá-lo de barriga para cima imediatamente",
    "Deixá-lo como está e observar a respiração",
    "Retirar o capacete para conseguir ver o rosto",
    "Levantá-lo e sentá-lo na calçada para descansar"
   ],
   "c": 1,
   "e": "Se ele respira e o local é seguro, não mexa. Virar a vítima sem técnica pode agravar uma lesão na coluna."
  },
  {
   "m": "Meio ambiente",
   "p": "Em comparação com a gasolina e o diesel, o GNV geralmente:",
   "a": [
    "Emite menos poluentes na queima",
    "Emite muito mais fumaça preta",
    "Não pode ser usado em carros",
    "É renovável e feito de cana-de-açúcar"
   ],
   "c": 0,
   "e": "O gás natural queima de forma mais limpa e solta pouca fuligem. Ainda assim é combustível fóssil, não renovável."
  },
  {
   "m": "Meio ambiente",
   "p": "Em baixa velocidade, no trânsito urbano, para economizar combustível costuma ser melhor:",
   "a": [
    "Manter o motor acelerado em ponto morto",
    "Acelerar mais para o ar gelar mais rápido",
    "Abrir as janelas em vez de ligar o ar-condicionado",
    "Usar o ar-condicionado no máximo o tempo todo"
   ],
   "c": 2,
   "e": "O compressor do ar-condicionado é movido pelo motor e aumenta o consumo. Em baixa velocidade, a janela aberta quase não afeta a aerodinâmica."
  },
  {
   "m": "Meio ambiente",
   "p": "Vazamento de combustível ou óleo do veículo na via:",
   "a": [
    "Melhora a aderência dos pneus",
    "Não causa problemas, pois evapora rápido",
    "Só é problema em dias de sol",
    "Polui o ambiente e deixa a pista escorregadia"
   ],
   "c": 3,
   "e": "Óleo e combustível na pista contaminam solo e água e reduzem a aderência, causando derrapagens, principalmente de motos. Conserte vazamentos logo."
  },
  {
   "m": "Mecânica básica",
   "p": "Segurar o carro parado em uma subida usando só a embreagem e o acelerador ('meia embreagem'):",
   "a": [
    "Recarrega a bateria mais rápido",
    "É a forma correta de evitar que o carro desça",
    "Desgasta rapidamente a embreagem",
    "Aumenta a vida útil do disco de embreagem"
   ],
   "c": 2,
   "e": "Nessa situação o disco fica patinando e esquenta. Para manter o carro parado em rampa use o freio de serviço ou o de estacionamento."
  },
  {
   "m": "Mecânica básica",
   "p": "Ao precisar trocar um pneu na via, a primeira providência é:",
   "a": [
    "Levantar o carro com o macaco imediatamente, na faixa",
    "Retirar todos os parafusos da roda antes de sinalizar",
    "Desligar a bateria do veículo para evitar faíscas",
    "Parar em local seguro e sinalizar (pisca-alerta e triângulo)"
   ],
   "c": 3,
   "e": "Antes de tudo, segurança: saia da faixa de rolamento, ligue o pisca-alerta, coloque o triângulo e acione o freio de mão."
  },
  {
   "m": "Mecânica básica",
   "p": "O sistema de alimentação do veículo é responsável por:",
   "a": [
    "Fornecer a mistura de ar e combustível ao motor",
    "Gerar e armazenar a energia elétrica do veículo",
    "Manter o motor na temperatura ideal de funcionamento",
    "Reduzir o atrito entre as peças móveis do motor"
   ],
   "c": 0,
   "e": "Tanque, bomba, filtro de combustível, filtro de ar e bicos injetores levam ao motor a mistura que será queimada."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 16,
 "q": [
  {
   "m": "Legislação",
   "p": "Forçar passagem entre veículos que vêm em sentidos opostos, quando estão prestes a se cruzar, ao ultrapassar, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 191: é gravíssima, com multa multiplicada por 10 e suspensão do direito de dirigir. É uma das manobras mais perigosas, com risco de colisão frontal."
  },
  {
   "m": "Legislação",
   "p": "As placas de atrativos turísticos têm fundo na cor:",
   "a": [
    "Verde",
    "Marrom",
    "Laranja",
    "Azul"
   ],
   "c": 1,
   "e": "Marrom com símbolos e letras brancas é a cor do turismo: praias, museus, parques, igrejas históricas."
  },
  {
   "m": "Legislação",
   "p": "Associe corretamente a cor ao grupo de placas:",
   "a": [
    "Azul: advertência; laranja: turismo",
    "Marrom: serviços; vermelho: educativas",
    "Amarelo: advertência; marrom: turismo",
    "Verde: regulamentação; amarelo: obras"
   ],
   "c": 2,
   "e": "Macete das cores: amarelo avisa perigo, laranja é obra, marrom é turismo, azul é serviço (ou orientação urbana), verde é destino em rodovia, branco é educativa."
  },
  {
   "m": "Legislação",
   "p": "Virar à esquerda ou à direita em local proibido pela sinalização é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 207: conversão em local proibido é grave. Pegadinha comum: RETORNO em local proibido é gravíssima (art. 206)."
  },
  {
   "m": "Legislação",
   "p": "A ordem das luzes de um semáforo vertical de veículos, de cima para baixo, é:",
   "a": [
    "Amarelo, vermelho e verde",
    "Verde, amarelo e vermelho",
    "Vermelho, amarelo e verde",
    "Vermelho, verde e amarelo"
   ],
   "c": 2,
   "e": "Vermelho sempre em cima, amarelo no meio e verde embaixo. A posição ajuda inclusive pessoas com dificuldade de enxergar cores."
  },
  {
   "m": "Legislação",
   "p": "Para um condutor de 72 anos, a CNH renovada terá validade de:",
   "a": [
    "2 anos",
    "3 anos",
    "5 anos",
    "10 anos"
   ],
   "c": 1,
   "e": "A partir dos 70 anos, a CNH vale 3 anos. Entre 50 e 69 anos, 5 anos. Abaixo de 50 anos, 10 anos."
  },
  {
   "m": "Legislação",
   "p": "Ao ver esta placa, o condutor deve:",
   "a": [
    "Manter a velocidade e se aproximar do centro da pista",
    "Ultrapassar antes que a curva comece",
    "Reduzir a velocidade antes de entrar na curva",
    "Frear com força no meio da curva"
   ],
   "c": 2,
   "e": "Em curva, o certo é reduzir ANTES de entrar, nunca frear forte no meio dela. A placa avisa com antecedência para dar tempo de diminuir.",
   "placa": "curva_dir"
  },
  {
   "m": "Legislação",
   "p": "Deixar de dar passagem pela esquerda quando solicitado por outro veículo é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "Art. 198: média. Quem está sendo ultrapassado deve se manter na faixa da direita e não acelerar."
  },
  {
   "m": "Legislação",
   "p": "Qual é o valor da multa por transitar em velocidade superior à máxima permitida em mais de 50%?",
   "a": [
    "R$ 293,47",
    "R$ 880,41",
    "R$ 1.467,35",
    "R$ 2.934,70"
   ],
   "c": 1,
   "e": "Art. 218, III: gravíssima com multa x3 (R$ 293,47 x 3 = R$ 880,41), além de suspensão do direito de dirigir."
  },
  {
   "m": "Legislação",
   "p": "Estacionar afastado da guia da calçada (meio-fio) de 50 cm a 1 metro é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 0,
   "e": "Art. 181, II: de 50 cm a 1 m = leve. Mais de 1 m = grave (art. 181, III). Pegadinha comum: a distância maior é bem mais grave."
  },
  {
   "m": "Legislação",
   "p": "Para automóveis, camionetas e caminhonetes, o extintor de incêndio atualmente é:",
   "a": [
    "Proibido",
    "Facultativo",
    "Obrigatório, com recarga anual",
    "Obrigatório apenas em rodovias"
   ],
   "c": 1,
   "e": "Resolução Contran 556/2015: o extintor deixou de ser obrigatório para automóveis, camionetas, caminhonetes e triciclos de cabine fechada."
  },
  {
   "m": "Legislação",
   "p": "Quando o condutor comete duas ou mais infrações ao mesmo tempo:",
   "a": [
    "Somente a infração mais grave é punida",
    "As penalidades são aplicadas cumulativamente",
    "Todas viram uma única advertência",
    "Somente a primeira infração é punida"
   ],
   "c": 1,
   "e": "Art. 266: quando o infrator comete, simultaneamente, duas ou mais infrações, são aplicadas, cumulativamente, as respectivas penalidades."
  },
  {
   "m": "Direção defensiva",
   "p": "Após passar por uma poça funda ou alagamento, o condutor deve:",
   "a": [
    "Testar os freios com leves toques no pedal",
    "Puxar o freio de mão algumas vezes com o carro andando",
    "Acelerar forte por alguns minutos para secar o motor",
    "Desligar o motor logo depois e esperar ele esfriar"
   ],
   "c": 0,
   "e": "Freios molhados perdem eficiência. Pequenos toques no pedal, com velocidade baixa, ajudam a secá-los e a confirmar que estão funcionando."
  },
  {
   "m": "Direção defensiva",
   "p": "Para-brisa sujo ou embaçado, em relação ao ofuscamento, tende a:",
   "a": [
    "Não ter efeito, pois só a película influi",
    "Aumentar o ofuscamento de faróis e do sol",
    "Diminuir o ofuscamento, pois filtra a luz",
    "Melhorar a visão noturna do motorista"
   ],
   "c": 1,
   "e": "Sujeira e gordura no vidro espalham a luz e aumentam o clarão. Mantenha o para-brisa limpo por dentro e por fora."
  },
  {
   "m": "Direção defensiva",
   "p": "Para ir da faixa da direita para a da esquerda numa via com três faixas, o correto é:",
   "a": [
    "Mudar uma faixa por vez, sinalizando e checando",
    "Fazer a mudança sem seta para concluir mais rápido",
    "Cruzar as três faixas de uma só vez, com a seta ligada",
    "Olhar só o retrovisor interno antes de iniciar a manobra"
   ],
   "c": 0,
   "e": "Atravessar várias faixas de uma vez pega de surpresa quem vem na faixa do meio ou na outra. Uma faixa por vez, com sinalização e checagem."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao perceber que está sendo ultrapassado, o condutor deve:",
   "a": [
    "Ir para a esquerda para bloquear a passagem dele",
    "Acelerar para não deixar que a ultrapassagem aconteça",
    "Frear bruscamente para ele passar logo",
    "Manter-se à direita, sem acelerar"
   ],
   "c": 3,
   "e": "Art. 30 do CTB: quem está sendo ultrapassado deve manter-se à direita e não acelerar a marcha. Acelerar prolonga a manobra e pode causar colisão frontal."
  },
  {
   "m": "Direção defensiva",
   "p": "Crianças pequenas são pedestres de alto risco porque:",
   "a": [
    "Enxergam melhor que os adultos e se arriscam mais",
    "Sempre atravessam fora da faixa de propósito",
    "São lentas demais para conseguir atravessar a rua",
    "São difíceis de ver e não avaliam a velocidade"
   ],
   "c": 3,
   "e": "A criança não consegue calcular quão rápido o carro vem, se distrai com facilidade e, por ser baixa, some atrás de carros estacionados. O motorista é quem precisa prever o perigo."
  },
  {
   "m": "Direção defensiva",
   "p": "Usar o acostamento para ultrapassar ou fugir de um congestionamento é:",
   "a": [
    "Permitido se ligar o pisca-alerta",
    "Infração leve",
    "Permitido em rodovias de pista dupla",
    "Infração gravíssima"
   ],
   "c": 3,
   "e": "O acostamento é para emergências. Ultrapassar por ele é gravíssima com multa x5 (art. 202); transitar por ele é gravíssima com multa x3 (art. 193)."
  },
  {
   "m": "Direção defensiva",
   "p": "Em viagens longas, para prevenir a fadiga, recomenda-se:",
   "a": [
    "Dirigir direto para chegar mais cedo",
    "Fazer paradas regulares, mais ou menos a cada 2 horas",
    "Viajar sempre de madrugada, com menos trânsito",
    "Fazer refeições bem pesadas antes de sair"
   ],
   "c": 1,
   "e": "Pausas regulares (em geral a cada 2 horas) para esticar o corpo e descansar mantêm a atenção. Refeição pesada e madrugada aumentam o sono."
  },
  {
   "m": "Direção defensiva",
   "p": "Antes de uma viagem, além dos pneus de rodagem, o condutor deve verificar:",
   "a": [
    "O estado e a calibragem do estepe",
    "Apenas a limpeza interna",
    "Somente o som do carro",
    "Somente o nível do combustível"
   ],
   "c": 0,
   "e": "De nada adianta ter estepe se ele estiver murcho ou danificado. Na revisão antes da viagem confira também macaco, chave de roda e triângulo."
  },
  {
   "m": "Primeiros socorros",
   "p": "Na massagem cardíaca em adulto, as mãos devem ser posicionadas:",
   "a": [
    "Sobre a barriga, um pouco abaixo do umbigo",
    "No centro do peito, sobre o osso esterno",
    "No pescoço, ao lado da traqueia",
    "No lado esquerdo do peito, sobre as costelas"
   ],
   "c": 1,
   "e": "As mãos ficam no centro do peito, entre os mamilos, sobre a metade inferior do esterno. Comprimir as costelas ou a barriga é errado."
  },
  {
   "m": "Primeiros socorros",
   "p": "Se o acidente aconteceu logo depois de uma curva, a sinalização deve ser colocada:",
   "a": [
    "Logo depois do acidente, apenas no sentido contrário",
    "Dentro da curva, bem no meio da pista, para ser visto",
    "Somente ao lado dos veículos acidentados, no acostamento",
    "Antes da curva, para que quem vem seja avisado a tempo"
   ],
   "c": 3,
   "e": "Quem vem pela curva não enxerga o acidente. A sinalização deve começar antes da curva para dar tempo de o motorista reduzir."
  },
  {
   "m": "Primeiros socorros",
   "p": "A pessoa que sinaliza o local do acidente para avisar os outros motoristas deve:",
   "a": [
    "Ficar de costas para o trânsito, olhando o acidente",
    "Ficar fora da pista, em local seguro e bem visível",
    "Ficar logo atrás dos veículos acidentados",
    "Ficar no meio da pista para obrigar os carros a parar"
   ],
   "c": 1,
   "e": "Quem sinaliza deve ficar no acostamento ou fora da pista, de frente para o trânsito e visível, sem se expor a atropelamento."
  },
  {
   "m": "Primeiros socorros",
   "p": "Qual destes sinais pode indicar hemorragia interna em uma vítima de acidente?",
   "a": [
    "Pele quente, rosada e pulso normal e forte",
    "Coceira na pele e espirros",
    "Pele fria, pálida e pulso rápido e fraco",
    "Fome intensa e vontade de dormir"
   ],
   "c": 2,
   "e": "Na hemorragia interna o sangue não aparece, mas o corpo reage: palidez, pele fria e úmida, pulso rápido e fraco, sede e tontura."
  },
  {
   "m": "Meio ambiente",
   "p": "Nos carros modernos com injeção eletrônica, deixar o motor ligado parado por muito tempo para 'aquecer':",
   "a": [
    "Desperdiça combustível e polui; basta sair rodando suave",
    "Reduz a emissão de poluentes e protege o meio ambiente",
    "Aumenta a vida útil do catalisador e do escapamento",
    "É indispensável todas as manhãs, por pelo menos 10 minutos"
   ],
   "c": 0,
   "e": "Basta esperar alguns segundos e sair rodando com suavidade. O motor aquece mais rápido andando, e parado ele só gasta e polui."
  },
  {
   "m": "Meio ambiente",
   "p": "Buzinar para apressar o motorista da frente assim que o semáforo abre:",
   "a": [
    "É uma forma correta de comunicação",
    "É obrigatório para evitar atrasos",
    "Gera estresse e é uso indevido da buzina",
    "Mostra atenção ao trânsito"
   ],
   "c": 2,
   "e": "A buzina serve só para um toque breve de advertência, para evitar acidentes. Usá-la para pressionar os outros gera conflito e barulho."
  },
  {
   "m": "Meio ambiente",
   "p": "Transitar com o veículo produzindo fumaça, gases ou partículas acima dos limites fixados pelo Contran é:",
   "a": [
    "Permitido em rodovias, sendo proibido só nas cidades",
    "Permitido em veículos com mais de 10 anos de uso",
    "Infração leve, punida apenas com advertência por escrito",
    "Infração grave, com retenção do veículo para regularização"
   ],
   "c": 3,
   "e": "É infração grave (art. 231, III, do CTB), e o veículo fica retido até ser regularizado. Idade do veículo não libera a poluição acima do limite."
  },
  {
   "m": "Mecânica básica",
   "p": "Na suspensão, a peça que controla as oscilações das molas, evitando que o carro fique 'quicando', é o:",
   "a": [
    "Alternador",
    "Diferencial",
    "Radiador",
    "Amortecedor"
   ],
   "c": 3,
   "e": "A mola sustenta o peso e absorve o impacto; o amortecedor freia o balanço da mola para o carro se estabilizar logo."
  },
  {
   "m": "Mecânica básica",
   "p": "Ao usar o macaco para trocar o pneu, o condutor deve:",
   "a": [
    "Ficar embaixo do carro para conferir o apoio",
    "Apoiá-lo em qualquer parte da lataria que esteja livre",
    "Usá-lo no ponto indicado pelo fabricante, em piso firme",
    "Levantar o carro com os passageiros dentro"
   ],
   "c": 2,
   "e": "Fora do ponto certo o macaco pode escorregar ou amassar a lataria. Nunca coloque nenhuma parte do corpo sob o veículo erguido."
  },
  {
   "m": "Mecânica básica",
   "p": "O veículo 'puxa' para um dos lados somente quando o condutor freia. A causa provável é:",
   "a": [
    "Defeito nos freios de uma das rodas",
    "Filtro de ar entupido por poeira",
    "Bateria com pouca carga e faróis fracos",
    "Excesso de óleo no cárter do motor"
   ],
   "c": 0,
   "e": "Se um lado freia mais que o outro (pinça travada, pastilha contaminada, vazamento), o carro desvia na frenagem."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 17,
 "q": [
  {
   "m": "Legislação",
   "p": "A forma padrão das placas de regulamentação é:",
   "a": [
    "Triângulo com ponta para cima",
    "Círculo",
    "Retângulo",
    "Losango"
   ],
   "c": 1,
   "e": "O padrão é círculo de fundo branco, borda vermelha e símbolo preto. As exceções são o PARE (octógono) e o Dê a preferência (triângulo invertido)."
  },
  {
   "m": "Legislação",
   "p": "Como regra geral do CTB, a circulação dos veículos nas vias deve ser feita:",
   "a": [
    "Pelo lado direito da via, salvo exceções sinalizadas",
    "Pelo lado que estiver mais livre",
    "Pelo centro da pista, sempre",
    "Pelo lado esquerdo da via"
   ],
   "c": 0,
   "e": "Art. 29, I: a circulação é feita pelo lado direito da via, admitindo-se as exceções devidamente sinalizadas. O lado esquerdo fica para a ultrapassagem."
  },
  {
   "m": "Legislação",
   "p": "É proibido ultrapassar pela contramão:",
   "a": [
    "Quando o veículo da frente está lento",
    "Em rodovias de pista dupla",
    "Em reta com linha tracejada e boa visibilidade",
    "Em curvas e aclives sem visibilidade suficiente"
   ],
   "c": 3,
   "e": "Art. 32 e art. 203: sem visibilidade (curvas, aclives, declives), em pontes, viadutos, túneis e faixas de pedestres não se ultrapassa pela contramão."
  },
  {
   "m": "Legislação",
   "p": "O desconto de 40% no valor da multa é possível quando o infrator:",
   "a": [
    "Apresenta recurso à JARI",
    "Paga a multa no último dia do prazo",
    "Tem mais de 60 anos de idade",
    "Adere à notificação eletrônica (SNE) e abre mão de recorrer"
   ],
   "c": 3,
   "e": "Art. 284, § 1º: quem opta pelo Sistema de Notificação Eletrônica e reconhece a infração, sem apresentar defesa ou recurso, pode pagar com 40% de desconto."
  },
  {
   "m": "Legislação",
   "p": "Um condutor de 35 anos que tira ou renova a CNH recebe um documento com validade de:",
   "a": [
    "1 ano",
    "3 anos",
    "5 anos",
    "10 anos"
   ],
   "c": 3,
   "e": "Lei 14.071/2020: validade de 10 anos para quem tem menos de 50 anos; 5 anos entre 50 e 69; 3 anos a partir dos 70."
  },
  {
   "m": "Legislação",
   "p": "Ao comprar um veículo usado, o novo proprietário tem prazo de quantos dias para transferir o registro para o seu nome?",
   "a": [
    "15 dias",
    "30 dias",
    "60 dias",
    "90 dias"
   ],
   "c": 1,
   "e": "Art. 123, § 1º: o comprador tem 30 dias para tomar as providências de expedição do novo Certificado de Registro de Veículo (CRV)."
  },
  {
   "m": "Legislação",
   "p": "Transitar em velocidade superior à máxima permitida em MAIS de 20% até 50% é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 218, II: entre 20% e 50% acima do limite é grave (5 pontos, R$ 195,23). Macete: 20% média, 50% grave, acima disso gravíssima."
  },
  {
   "m": "Legislação",
   "p": "Placa circular de borda vermelha mostrando dois carros lado a lado, um vermelho e um preto, cortados por tarja. Ela indica:",
   "a": [
    "Proibido estacionar em fila dupla",
    "Duplo sentido de circulação",
    "Proibido mudar de faixa para a direita",
    "Proibido ultrapassar"
   ],
   "c": 3,
   "e": "É a R-7, proibido ultrapassar. Ela costuma reforçar trechos perigosos, como curvas e subidas, junto com a linha amarela contínua no chão."
  },
  {
   "m": "Legislação",
   "p": "Ser condenado judicialmente por crime de trânsito pode levar à:",
   "a": [
    "Advertência por escrito",
    "Isenção das multas pendentes",
    "Cassação do documento de habilitação",
    "Renovação automática da CNH"
   ],
   "c": 2,
   "e": "Art. 263, III: a condenação judicial por delito de trânsito é uma das hipóteses de cassação do documento de habilitação."
  },
  {
   "m": "Legislação",
   "p": "Transitar com o veículo por cima das marcas de canalização (zebrado) é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 193 do CTB: transitar em calçadas, canteiros, ilhas, refúgios e marcas de canalização é gravíssima, com multa multiplicada por três."
  },
  {
   "m": "Legislação",
   "p": "Diante desta placa, no próximo cruzamento o condutor pode:",
   "a": [
    "Virar à esquerda com cuidado",
    "Apenas fazer o retorno",
    "Virar à esquerda só fora do horário de pico",
    "Seguir em frente ou virar à direita, se permitido"
   ],
   "c": 3,
   "e": "A R-4a proíbe somente a conversão à esquerda. Os outros movimentos continuam liberados, desde que não haja outra proibição.",
   "placa": "proibido_virar_esq"
  },
  {
   "m": "Legislação",
   "p": "O recurso em 1ª instância contra a aplicação de uma multa é julgado pela:",
   "a": [
    "JARI",
    "Câmara de Vereadores",
    "Polícia Militar",
    "CETRAN"
   ],
   "c": 0,
   "e": "Art. 285: JARI (Junta Administrativa de Recursos de Infrações) julga o recurso em 1ª instância. Se negado, cabe recurso em 2ª instância (em regra, ao Cetran)."
  },
  {
   "m": "Direção defensiva",
   "p": "Antes de dirigir, quem tomou um medicamento novo deve:",
   "a": [
    "Checar com o médico ou na bula se ele dá sono",
    "Tomar um café forte para cortar o efeito do remédio",
    "Dirigir apenas em rodovias, onde o trânsito é mais simples",
    "Dirigir normalmente, pois remédio receitado não afeta reflexos"
   ],
   "c": 0,
   "e": "Calmantes, antialérgicos e outros remédios podem dar sono e lentidão nos reflexos. Na dúvida, não dirija."
  },
  {
   "m": "Direção defensiva",
   "p": "A colisão frontal é considerada um dos tipos mais graves porque:",
   "a": [
    "Acontece quase sempre com caminhões e ônibus pesados",
    "As velocidades dos dois veículos se somam",
    "Só ocorre em vias urbanas, onde há muitos cruzamentos",
    "O airbag não é acionado em batidas de frente"
   ],
   "c": 1,
   "e": "As velocidades se somam (dois carros a 80 km/h = 160 km/h de velocidade relativa) e toda essa energia é absorvida de uma vez pelos veículos e ocupantes. Por isso costuma ser fatal."
  },
  {
   "m": "Direção defensiva",
   "p": "Previsão imediata, na direção defensiva, é:",
   "a": [
    "Revisar pneus, freios e luzes do carro antes de uma viagem",
    "Perceber o risco que surge na hora, à sua frente",
    "Consultar a previsão do tempo antes de pegar a estrada",
    "Planejar o trajeto e os horários de saída no dia anterior"
   ],
   "c": 1,
   "e": "Previsão mediata é planejar antes (revisão, rota, descanso). Previsão imediata é perceber o perigo na hora: a bola que rola para a rua, o carro que vai sair da vaga."
  },
  {
   "m": "Direção defensiva",
   "p": "Numa freada de emergência em carro com ABS, o condutor deve:",
   "a": [
    "Bombear o pedal várias vezes, pisando e soltando",
    "Pisar firme e manter, desviando se preciso",
    "Puxar o freio de mão junto com o pedal",
    "Pisar de leve para o ABS não entrar em ação"
   ],
   "c": 1,
   "e": "Com ABS, não bombeie: pise forte e mantenha. O sistema faz a modulação sozinho e você pode esterçar para desviar."
  },
  {
   "m": "Direção defensiva",
   "p": "A pressa ao dirigir é um fator de risco porque leva o condutor a:",
   "a": [
    "Usar a seta com mais frequência do que o normal",
    "Correr e forçar ultrapassagens",
    "Manter uma distância maior do veículo da frente",
    "Prestar mais atenção nos pedestres e nas placas"
   ],
   "c": 1,
   "e": "Quem está atrasado tende a exceder a velocidade, furar sinal amarelo e ultrapassar sem segurança. Sair com antecedência é uma atitude de direção defensiva."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao ultrapassar um caminhão na rodovia, o motorista deve considerar que:",
   "a": [
    "A manobra é mais rápida que a de um carro pequeno",
    "Pode ficar ao lado do caminhão o tempo que quiser",
    "Precisa de mais espaço e o vento pode desviar o carro",
    "Não é preciso sinalizar com a seta ao ultrapassar"
   ],
   "c": 2,
   "e": "O caminhão é longo, então a ultrapassagem demora mais e exige visibilidade maior. Ao passar ao lado, o vento deslocado pode puxar ou empurrar o carro; segure firme o volante."
  },
  {
   "m": "Direção defensiva",
   "p": "Passar a faixa diagonal do cinto por trás das costas ou embaixo do braço:",
   "a": [
    "É recomendado para pessoas de baixa estatura",
    "É mais confortável e oferece a mesma segurança",
    "Tira a proteção do tórax numa batida",
    "É permitido para passageiros do banco de trás"
   ],
   "c": 2,
   "e": "Sem a faixa diagonal no ombro, o tronco é lançado para a frente e a força se concentra no abdômen. O cinto só protege se estiver na posição correta e esticado."
  },
  {
   "m": "Direção defensiva",
   "p": "Dirigir muito cansado, sem ter dormido, prejudica o motorista porque:",
   "a": [
    "Melhora a concentração por causa da adrenalina",
    "Não altera o reflexo, apenas o humor do condutor",
    "Deixa as reações lentas, como o álcool",
    "Só afeta a visão à noite, sem mudar os reflexos"
   ],
   "c": 2,
   "e": "A privação de sono deixa o tempo de reação lento e a atenção falha, de modo comparável a quem bebeu. Por isso dirigir sem descanso é uma condição adversa grave."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em uma vítima de queimadura extensa, o leigo deve evitar:",
   "a": [
    "Cobrir a área queimada com pano limpo",
    "Chamar o socorro pelo 192 ou 193",
    "Passar pó de café ou produtos caseiros",
    "Conversar com a vítima para acalmá-la"
   ],
   "c": 2,
   "e": "Produtos caseiros grudam na ferida, dificultam o atendimento e aumentam o risco de infecção. Apenas resfrie, cubra e chame o socorro."
  },
  {
   "m": "Primeiros socorros",
   "p": "Chegando ao local, você vê fumaça saindo de um carro e a vítima está consciente dentro dele. Essa é uma situação de:",
   "a": [
    "Risco apenas para os veículos, não para a vítima",
    "Baixo risco, bastando abrir os vidros do carro",
    "Risco iminente, em que é aceitável retirar a vítima com cuidado",
    "Rotina, em que se deve esperar o socorro sem tocar na vítima"
   ],
   "c": 2,
   "e": "Fogo ou risco de explosão é exceção à regra de não mover a vítima. Nesse caso, retire-a com cuidado, mantendo cabeça, pescoço e tronco alinhados."
  },
  {
   "m": "Primeiros socorros",
   "p": "Barriga dura e dolorida após uma batida, sem sangramento visível, pode indicar:",
   "a": [
    "Hemorragia interna no abdômen",
    "Que a vítima está com fome",
    "Que o cinto de segurança estava folgado demais",
    "Apenas um susto sem importância"
   ],
   "c": 0,
   "e": "Abdômen rígido e dolorido após trauma é sinal de alerta para sangramento interno. Chame o socorro e não dê nada para a vítima comer ou beber."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao socorrer uma vítima com queimadura, o leigo deve retirar:",
   "a": [
    "Anéis e pulseiras perto da área queimada",
    "As bolhas que se formarem na pele",
    "A roupa que estiver grudada na pele",
    "A pele queimada que estiver solta ou pendurada"
   ],
   "c": 0,
   "e": "O local queimado incha. Retire anéis e pulseiras logo, antes que fiquem presos. Pele, bolhas e roupa grudada não devem ser removidas."
  },
  {
   "m": "Meio ambiente",
   "p": "Deixar o bagageiro ou rack instalado no teto sem necessidade:",
   "a": [
    "Reduz o consumo pela melhor aerodinâmica",
    "Diminui o ruído interno",
    "Melhora a estabilidade em curvas",
    "Aumenta a resistência do ar e o consumo"
   ],
   "c": 3,
   "e": "O rack no teto 'segura' o ar e piora a aerodinâmica, principalmente em velocidade alta. Retire quando não estiver usando."
  },
  {
   "m": "Meio ambiente",
   "p": "Jogar a ponta de cigarro acesa pela janela do veículo pode:",
   "a": [
    "Provocar incêndios na vegetação à beira da via",
    "Ser feito sem problema em dias de chuva",
    "Evitar o acúmulo de lixo no carro",
    "Ajudar a adubar a vegetação"
   ],
   "c": 0,
   "e": "A bituca acesa pode iniciar queimadas nas margens das rodovias, e a fumaça ainda reduz a visibilidade. Também é infração de atirar objetos (art. 172)."
  },
  {
   "m": "Meio ambiente",
   "p": "Sobre o CO e o CO2 liberados pelo escapamento, é correto afirmar:",
   "a": [
    "Os dois são a mesma substância, só com nomes diferentes",
    "O CO2 é o mais tóxico e mata rápido em garagens fechadas",
    "O CO é tóxico; o CO2 contribui mais para o efeito estufa",
    "Os dois são gases inofensivos e não afetam a saúde"
   ],
   "c": 2,
   "e": "Pegadinha clássica: o monóxido (CO) é o veneno que mata em locais fechados; o dióxido (CO2) é o gás ligado ao aquecimento global."
  },
  {
   "m": "Mecânica básica",
   "p": "Uma bolha (calombo) na lateral do pneu indica:",
   "a": [
    "Pneu novo ainda em fase de amaciamento",
    "Estrutura danificada, com risco de estouro",
    "Que o pneu está calibrado com a pressão certa",
    "Excesso de borracha da fábrica, sem nenhum risco"
   ],
   "c": 1,
   "e": "A bolha surge quando a estrutura interna se rompe, geralmente após impacto em buraco. O pneu deve ser substituído."
  },
  {
   "m": "Mecânica básica",
   "p": "Um filtro de ar muito sujo ou entupido pode provocar:",
   "a": [
    "Maior consumo de combustível e perda de potência",
    "Superaquecimento dos discos e pastilhas de freio",
    "Desgaste irregular nas bordas dos pneus",
    "Descarga rápida da bateria com o carro parado"
   ],
   "c": 0,
   "e": "Com pouco ar entrando, a mistura fica rica (muito combustível), o motor perde força e gasta mais."
  },
  {
   "m": "Mecânica básica",
   "p": "Ao conferir a vareta, o nível do óleo do motor deve estar:",
   "a": [
    "Entre as marcas de mínimo e máximo",
    "Exatamente acima da marca de máximo",
    "Fora da vareta, no bocal",
    "Abaixo da marca de mínimo"
   ],
   "c": 0,
   "e": "Entre MIN e MAX está correto. Abaixo do mínimo, complete com o óleo especificado no manual."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 18,
 "q": [
  {
   "m": "Legislação",
   "p": "Ultrapassar pela contramão em pontes, viadutos ou túneis é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 203: ultrapassar pela contramão nesses locais é gravíssima, com multa multiplicada por 5 (e dobrada em caso de reincidência em 12 meses)."
  },
  {
   "m": "Legislação",
   "p": "Transitar abaixo da metade da velocidade máxima da via, atrapalhando o trânsito sem motivo, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "Art. 219: andar abaixo da velocidade mínima, retardando ou obstruindo o trânsito, é infração média, salvo quando as condições exigirem."
  },
  {
   "m": "Legislação",
   "p": "Fora do perímetro urbano, em rodovia de pista simples, de dia, o carro sem luz de rodagem diurna (DRL) deve:",
   "a": [
    "Circular com as luzes apagadas",
    "Circular com o farol baixo aceso",
    "Circular só com a luz de posição",
    "Circular com o farol alto aceso"
   ],
   "c": 1,
   "e": "Lei 14.071/2020: em rodovias de pista simples fora do perímetro urbano, o farol baixo é obrigatório também de dia, para quem não tem DRL."
  },
  {
   "m": "Legislação",
   "p": "As placas educativas, com mensagens como 'Use o cinto de segurança', são normalmente:",
   "a": [
    "Losangos amarelos com letras pretas",
    "Retangulares, fundo branco e letras pretas",
    "Circulares com borda vermelha",
    "Retangulares, com fundo marrom"
   ],
   "c": 1,
   "e": "Placas educativas são retangulares, de fundo branco com orla e mensagem pretas. Elas educam e conscientizam, não regulamentam."
  },
  {
   "m": "Legislação",
   "p": "Usar veículo para, deliberadamente, interromper ou restringir a circulação na via sem autorização é infração gravíssima com multa:",
   "a": [
    "x5 e retenção do veículo",
    "x3 e advertência por escrito",
    "Simples e recolhimento do CRLV",
    "x20 e suspensão por 12 meses"
   ],
   "c": 3,
   "e": "Art. 253-A (incluído em 2016): gravíssima, multa x20, suspensão por 12 meses e remoção do veículo. Para quem organiza a conduta, a multa é x60."
  },
  {
   "m": "Legislação",
   "p": "Antes de ultrapassar, o condutor deve certificar-se, entre outras coisas, de que:",
   "a": [
    "A via é de sentido único",
    "A buzina do veículo está funcionando",
    "O veículo da frente está acima da velocidade",
    "Nenhum veículo que vem atrás já começou a ultrapassá-lo"
   ],
   "c": 3,
   "e": "Art. 29, X: confira se ninguém atrás já iniciou ultrapassagem, se o da frente não vai ultrapassar um terceiro e se a faixa a usar está livre numa extensão suficiente."
  },
  {
   "m": "Legislação",
   "p": "As placas de indicação têm a função de:",
   "a": [
    "Avisar sobre perigos e obstáculos na pista",
    "Proibir manobras perigosas em trechos críticos",
    "Indicar o limite de velocidade da via",
    "Orientar sobre destinos, distâncias e serviços"
   ],
   "c": 3,
   "e": "Placas de indicação informam e orientam: nomes de cidades, distâncias, serviços como posto e hospital, atrativos turísticos. Elas não proíbem nem alertam."
  },
  {
   "m": "Legislação",
   "p": "Estacionar o veículo em viadutos, pontes ou túneis é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 181, XIV: grave, com remoção. Nesses locais não há espaço de escape, e o veículo parado provoca acidentes."
  },
  {
   "m": "Legislação",
   "p": "Balizadores são dispositivos auxiliares que servem para:",
   "a": [
    "Controlar o tempo do semáforo",
    "Registrar infrações de estacionamento",
    "Indicar o alinhamento da via e delimitar áreas",
    "Avisar sobre a proximidade de escolas e hospitais"
   ],
   "c": 2,
   "e": "Balizadores (pequenos postes ou marcos) mostram o traçado da pista e separam áreas, ajudando o condutor a enxergar o caminho, principalmente à noite."
  },
  {
   "m": "Legislação",
   "p": "O condutor envolvido em acidente que deixa de prestar socorro imediato à vítima, podendo fazê-lo, comete crime com pena de:",
   "a": [
    "Detenção de 2 a 4 anos",
    "Detenção de 6 meses a 1 ano, ou multa",
    "Reclusão de 5 a 10 anos",
    "Apenas multa leve"
   ],
   "c": 1,
   "e": "Art. 304: omissão de socorro. Se não puder socorrer diretamente por justa causa, deve pedir ajuda à autoridade (SAMU, Bombeiros, polícia)."
  },
  {
   "m": "Legislação",
   "p": "Sobre a diferença entre suspensão e cassação, é correto afirmar:",
   "a": [
    "A cassação dura no máximo 30 dias",
    "Na suspensão, a CNH é perdida para sempre",
    "Na cassação, é preciso refazer os exames de habilitação",
    "As duas são medidas administrativas"
   ],
   "c": 2,
   "e": "Na suspensão, o condutor fica um tempo sem dirigir e faz reciclagem. Na cassação, perde o documento e, após 2 anos, refaz os exames. Ambas são penalidades."
  },
  {
   "m": "Legislação",
   "p": "Esta placa é amarela porque pertence ao grupo das placas de:",
   "a": [
    "Indicação turística",
    "Regulamentação",
    "Advertência",
    "Obras"
   ],
   "c": 2,
   "e": "Amarelo com símbolo preto e formato de losango é a marca das placas de advertência. Obras usam fundo laranja.",
   "placa": "curva_esq"
  },
  {
   "m": "Direção defensiva",
   "p": "Durante o tempo de reação, quanto maior a velocidade:",
   "a": [
    "A distância é sempre a mesma, seja qual for a velocidade",
    "Maior a distância percorrida antes de frear",
    "O carro passa a frear sozinho, sem ajuda do motorista",
    "Menor a distância que o carro percorre nesse tempo"
   ],
   "c": 1,
   "e": "No tempo de reação o carro mantém a velocidade. A 100 km/h, cerca de 28 metros por segundo, até o pé chegar ao freio."
  },
  {
   "m": "Direção defensiva",
   "p": "Se a traseira do carro começar a derrapar para a direita, o condutor deve:",
   "a": [
    "Frear com toda força e soltar o volante",
    "Virar o volante para a direita, sem frear bruscamente",
    "Puxar o freio de mão para endireitar o carro",
    "Virar o volante com força para a esquerda e frear"
   ],
   "c": 1,
   "e": "A correção é esterçar para o mesmo lado em que a traseira escorrega, com suavidade, aliviando o acelerador. Freada brusca ou freio de mão fazem o carro rodar."
  },
  {
   "m": "Direção defensiva",
   "p": "Sob neblina forte, se a visibilidade ficar quase nula e for preciso parar, o mais seguro é:",
   "a": [
    "Seguir colado nas lanternas do veículo da frente, sem parar",
    "Parar na própria faixa, ligar o pisca-alerta e aguardar",
    "Parar no acostamento com as luzes apagadas para economizar",
    "Sair da via para um local seguro e sinalizar"
   ],
   "c": 3,
   "e": "Parar na pista ou no acostamento estreito pode causar engavetamento. Procure posto, recuo ou área de escape, saia da via e sinalize o veículo."
  },
  {
   "m": "Direção defensiva",
   "p": "O sol baixo no horizonte batendo de frente nos olhos do motorista é uma condição adversa de:",
   "a": [
    "Luz",
    "Veículo",
    "Via",
    "Tempo"
   ],
   "c": 0,
   "e": "Ofuscamento pelo sol, faróis e a penumbra do amanhecer e entardecer são condições adversas de luz. Use o quebra-sol e reduza."
  },
  {
   "m": "Direção defensiva",
   "p": "Quando não há ciclovia ou ciclofaixa, o ciclista deve circular:",
   "a": [
    "Na contramão, para enxergar os carros de frente",
    "Sobre a calçada, em qualquer situação ou horário",
    "No bordo da pista, no sentido dos veículos",
    "No meio da faixa da esquerda, para ser bem visto"
   ],
   "c": 2,
   "e": "O art. 58 do CTB determina que, sem ciclovia ou acostamento utilizável, o ciclista ande nos bordos da pista, no mesmo sentido de circulação dos carros, com preferência sobre os veículos automotores."
  },
  {
   "m": "Direção defensiva",
   "p": "Um condutor tomou remédio para gripe e sente-se sonolento. A atitude correta é:",
   "a": [
    "Não dirigir enquanto durar o efeito",
    "Dirigir um pouco mais rápido para chegar logo em casa",
    "Ligar o rádio bem alto para se manter acordado",
    "Abrir a janela para entrar ar fresco e seguir viagem"
   ],
   "c": 0,
   "e": "Se o remédio causou sono, o condutor não está em condições de dirigir. Janela aberta e som alto não devolvem os reflexos."
  },
  {
   "m": "Direção defensiva",
   "p": "Para pilotar moto com mais segurança, o vestuário recomendado inclui:",
   "a": [
    "Jaqueta, calça, luvas e calçado fechado",
    "Roupas escuras para esconder sujeira e graxa",
    "Roupas largas e soltas, para ventilar melhor",
    "Bermuda e chinelo, para ficar mais leve no calor"
   ],
   "c": 0,
   "e": "Roupas resistentes protegem a pele em quedas, e calçado fechado protege os pés. Roupas largas podem enroscar e chinelo escapa do pé com facilidade."
  },
  {
   "m": "Direção defensiva",
   "p": "Os ventos laterais costumam ser mais perigosos:",
   "a": [
    "Em pontes e saídas de túneis",
    "Em congestionamentos, com o trânsito parado",
    "Em ruas estreitas e cheias de prédios na cidade",
    "Dentro de túneis longos e bem fechados"
   ],
   "c": 0,
   "e": "Em pontes e áreas abertas o vento bate sem barreiras, e ao sair de túneis ou cruzar com caminhões há deslocamentos de ar fortes e repentinos. Nesses pontos, redobre a atenção."
  },
  {
   "m": "Primeiros socorros",
   "p": "Na hemorragia externa, o leigo NÃO deve:",
   "a": [
    "Retirar o pano já colocado sobre o ferimento",
    "Acionar o socorro pelo 192",
    "Pressionar o ferimento com um pano limpo e seco",
    "Usar luvas ou sacos plásticos nas mãos"
   ],
   "c": 0,
   "e": "Retirar o pano remove o coágulo e o sangramento volta. As demais atitudes são corretas."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em suspeita de fratura na coluna, a vítima de acidente deve:",
   "a": [
    "Ser carregada nos braços até o acostamento",
    "Permanecer imóvel até a chegada do socorro especializado",
    "Ser sentada para aliviar a dor nas costas",
    "Movimentar os pés e as pernas sem parar para testar a força"
   ],
   "c": 1,
   "e": "Fratura na coluna pode lesionar a medula e causar paralisia. A vítima não deve ser movida, salvo em risco iminente."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma vítima consciente, com ferimentos, pede um copo d'água. O socorrista deve:",
   "a": [
    "Dar a água, já que ela está consciente e pediu",
    "Explicar que não pode dar e aguardar o socorro",
    "Dar um pouco de bebida alcoólica para acalmá-la",
    "Dar um analgésico com água para aliviar a dor"
   ],
   "c": 1,
   "e": "Mesmo consciente, a vítima de acidente não deve receber líquidos, alimentos nem medicamentos do leigo. Explique e tranquilize."
  },
  {
   "m": "Primeiros socorros",
   "p": "Por que não se deve usar gelo diretamente em uma queimadura?",
   "a": [
    "Porque pode lesionar ainda mais a pele",
    "Porque o gelo derrete rápido demais",
    "Porque é proibido levar gelo no carro",
    "Porque o gelo faz a bolha crescer de propósito"
   ],
   "c": 0,
   "e": "O frio extremo do gelo pode agravar a lesão na pele queimada. O indicado é água corrente em temperatura ambiente."
  },
  {
   "m": "Meio ambiente",
   "p": "Descer uma serra em ponto morto ('banguela') para economizar combustível é:",
   "a": [
    "Recomendado, pois economiza muito combustível",
    "Permitido somente para caminhões e ônibus",
    "Infração de trânsito e perigoso, pois reduz o controle",
    "Obrigatório para todos os veículos em declives longos"
   ],
   "c": 2,
   "e": "Transitar desengrenado em declive é infração média (art. 231, IX). Engrenado e sem acelerar, o carro com injeção eletrônica quase não gasta e tem freio-motor."
  },
  {
   "m": "Meio ambiente",
   "p": "Manter velocidade constante e moderada na estrada:",
   "a": [
    "Aumenta a emissão de poluentes",
    "Ajuda a economizar combustível",
    "Aumenta o consumo de combustível",
    "Desgasta mais o motor"
   ],
   "c": 1,
   "e": "Variações de velocidade e velocidades muito altas aumentam o consumo. Ritmo constante e moderado é o mais econômico."
  },
  {
   "m": "Meio ambiente",
   "p": "Pneus abandonados ao ar livre representam risco à saúde porque:",
   "a": [
    "Atraem raios com facilidade durante as tempestades",
    "Liberam oxigênio em excesso e prejudicam as plantas",
    "Acumulam água e viram criadouro do mosquito da dengue",
    "Aumentam a umidade do solo e causam erosão no terreno"
   ],
   "c": 2,
   "e": "A água parada dentro dos pneus é um dos principais criadouros do Aedes aegypti, transmissor da dengue, zika e chikungunya."
  },
  {
   "m": "Mecânica básica",
   "p": "Para completar o reservatório do fluido de freio, deve-se usar:",
   "a": [
    "Fluido do tipo especificado pelo fabricante",
    "Água misturada com o aditivo do radiador",
    "Qualquer óleo hidráulico disponível no posto",
    "Óleo do motor do mesmo tipo usado no cárter"
   ],
   "c": 0,
   "e": "Use o fluido indicado no manual ou na tampa (ex.: DOT 3, DOT 4). Óleo de motor ou água danificam as borrachas e o sistema."
  },
  {
   "m": "Mecânica básica",
   "p": "Usar apenas água comum no sistema de arrefecimento, sem o aditivo recomendado, pode:",
   "a": [
    "Aumentar a potência e o torque do motor",
    "Melhorar o resfriamento e dispensar a manutenção",
    "Favorecer ferrugem interna e fervura mais fácil",
    "Diminuir o consumo de combustível na estrada"
   ],
   "c": 2,
   "e": "O aditivo protege contra corrosão e eleva o ponto de ebulição do líquido. Use a mistura de água e aditivo na proporção do manual."
  },
  {
   "m": "Mecânica básica",
   "p": "O sistema de suspensão tem como função:",
   "a": [
    "Fornecer a mistura de ar e combustível na quantidade certa ao motor",
    "Desacoplar o motor da caixa de marchas na hora de trocar a marcha",
    "Gerar a faísca que inicia a queima da mistura dentro do cilindro",
    "Absorver as irregularidades e manter os pneus no solo"
   ],
   "c": 3,
   "e": "Molas e amortecedores garantem conforto, estabilidade e aderência. Suspensão ruim compromete curvas e frenagens."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 19,
 "q": [
  {
   "m": "Legislação",
   "p": "Na sinalização horizontal, as linhas longitudinais AMARELAS servem para:",
   "a": [
    "Marcar a borda da pista",
    "Separar faixas do mesmo sentido",
    "Separar fluxos de sentidos opostos",
    "Indicar vagas de estacionamento"
   ],
   "c": 2,
   "e": "Amarelo no chão = mão dupla, separa quem vai de quem vem. Branco separa faixas de mesmo sentido e marca bordas."
  },
  {
   "m": "Legislação",
   "p": "Além da primeira habilitação, a avaliação psicológica é exigida de quem:",
   "a": [
    "Renova a CNH na categoria B, sempre",
    "Exerce atividade remunerada ao volante (EAR)",
    "Completa 40 anos de idade",
    "Troca de veículo"
   ],
   "c": 1,
   "e": "Lei 14.071/2020: a avaliação psicológica é feita na primeira habilitação e por quem exerce atividade remunerada, inclusive na renovação."
  },
  {
   "m": "Legislação",
   "p": "Quem responde pelas infrações cometidas na direção do veículo, como avançar o sinal vermelho?",
   "a": [
    "O vendedor do veículo",
    "O condutor",
    "O fabricante do veículo",
    "Sempre o proprietário"
   ],
   "c": 1,
   "e": "Art. 257: o condutor responde pelos atos praticados na direção. O proprietário responde pelas infrações de documentação, registro e licenciamento."
  },
  {
   "m": "Legislação",
   "p": "Alternar farol baixo e alto, de forma intermitente e por curto período, é permitido para:",
   "a": [
    "Indicar a intenção de ultrapassar ou advertir sobre um risco",
    "Cumprimentar outros motoristas",
    "Pedir passagem de forma contínua na cidade",
    "Iluminar as placas de sinalização"
   ],
   "c": 0,
   "e": "Art. 40, III: o 'sinal de luz' rápido serve para avisar que você vai ultrapassar ou para alertar outro condutor sobre perigo."
  },
  {
   "m": "Legislação",
   "p": "Transitar com o veículo sobre calçadas, passeios ou ciclovias é infração:",
   "a": [
    "Leve, com advertência",
    "Média, com multa simples",
    "Grave, com multa simples",
    "Gravíssima, com multa x3"
   ],
   "c": 3,
   "e": "Art. 193: transitar em calçadas, passeios, ciclovias, ciclofaixas, gramados ou jardins públicos é gravíssima com multa multiplicada por 3."
  },
  {
   "m": "Legislação",
   "p": "Quanto à gravidade, as infrações de trânsito são classificadas, da mais branda para a mais severa, em:",
   "a": [
    "Simples, média, grave e gravíssima",
    "Leve, grave, média e gravíssima",
    "Leve, média, grave e gravíssima",
    "Média, leve, grave e gravíssima"
   ],
   "c": 2,
   "e": "Art. 258 do CTB: leve, média, grave e gravíssima. Quanto mais grave, maior o valor da multa e o número de pontos."
  },
  {
   "m": "Legislação",
   "p": "Ultrapassar pela direita um ônibus parado para embarque ou desembarque de passageiros, onde não há refúgio para pedestres, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 200: gravíssima. Passageiros que descem do ônibus podem atravessar na frente dele, sem ver quem vem pela direita."
  },
  {
   "m": "Legislação",
   "p": "Cones, cavaletes e tambores colocados na pista são exemplos de:",
   "a": [
    "Sinais semafóricos",
    "Placas de regulamentação",
    "Dispositivos de uso temporário",
    "Sinalização horizontal permanente"
   ],
   "c": 2,
   "e": "São dispositivos auxiliares temporários, usados em obras, acidentes e operações de trânsito para isolar áreas e desviar o fluxo."
  },
  {
   "m": "Legislação",
   "p": "Placa circular de borda vermelha com uma bicicleta cortada por tarja significa:",
   "a": [
    "Ciclovia à frente",
    "Proibido trânsito de bicicletas",
    "Cuidado com ciclistas",
    "Ciclistas devem desmontar"
   ],
   "c": 1,
   "e": "É a R-12, proibido trânsito de bicicletas. O aviso de que pode haver ciclistas na via ('trânsito de ciclistas') é uma placa amarela de advertência."
  },
  {
   "m": "Legislação",
   "p": "A via urbana com interseções em nível, geralmente com semáforo, que permite o trânsito entre regiões da cidade, é a via:",
   "a": [
    "Local",
    "Coletora",
    "De trânsito rápido",
    "Arterial"
   ],
   "c": 3,
   "e": "Via arterial: cruzamentos em nível, normalmente controlados por semáforo, com acesso aos lotes e às vias secundárias, ligando regiões da cidade."
  },
  {
   "m": "Legislação",
   "p": "Esta placa indica:",
   "a": [
    "Fim da área de estacionamento",
    "Estacionamento exclusivo",
    "Proibido estacionar",
    "Proibido parar e estacionar"
   ],
   "c": 3,
   "e": "R-6c: letra E cortada por duas tarjas em X. Aqui não pode nem parar rapidamente, nem estacionar. Com uma tarja só seria a R-6a (proibido estacionar).",
   "placa": "proibido_parar_estacionar"
  },
  {
   "m": "Legislação",
   "p": "A ACC (Autorização para Conduzir Ciclomotor) permite conduzir:",
   "a": [
    "Ciclomotores, de até 50 cilindradas e até 50 km/h",
    "Automóveis de pequeno porte",
    "Motocicletas de qualquer cilindrada",
    "Quadriciclos de carga de até 3.500 kg"
   ],
   "c": 0,
   "e": "Art. 141: a ACC é para ciclomotores (as 'cinquentinhas'): motor de até 50 cm³ e velocidade máxima de fabricação de até 50 km/h."
  },
  {
   "m": "Direção defensiva",
   "p": "Quantos veículos é seguro ultrapassar de uma vez em pista simples?",
   "a": [
    "Um por vez, voltando à faixa entre eles",
    "Nenhum, pois ultrapassar é proibido em pista simples",
    "Quantos houver na fila, enquanto a pista estiver livre",
    "Sempre três, que é o limite permitido por lei"
   ],
   "c": 0,
   "e": "Ultrapassar uma fila exige muito espaço e tempo na contramão. Faça uma ultrapassagem por vez, retornando à sua faixa entre os veículos."
  },
  {
   "m": "Direção defensiva",
   "p": "Para prevenir condições adversas do veículo, o condutor deve principalmente:",
   "a": [
    "Fazer manutenção preventiva do veículo",
    "Usar somente combustível aditivado nos abastecimentos",
    "Trocar o carro por um modelo novo a cada ano",
    "Lavar o carro toda semana para conservar a lataria"
   ],
   "c": 0,
   "e": "A manutenção preventiva evita falhas como freio que não segura, pneu que estoura ou luz queimada justamente na hora do perigo."
  },
  {
   "m": "Direção defensiva",
   "p": "Um pedestre idoso ainda atravessa a via quando o seu semáforo fica verde. Você deve:",
   "a": [
    "Buzinar para ele apressar o passo e liberar a via",
    "Passar devagar pela frente dele, com cuidado",
    "Passar por trás dele, sem precisar parar",
    "Aguardar que ele conclua a travessia"
   ],
   "c": 3,
   "e": "Art. 70, parágrafo único, do CTB: com o verde para o veículo, deve-se dar preferência ao pedestre que não concluiu a travessia."
  },
  {
   "m": "Direção defensiva",
   "p": "Comparando um carro vazio com o mesmo carro bem carregado, na mesma velocidade, o carregado tende a:",
   "a": [
    "Parar na mesma distância, pois o freio é o mesmo",
    "Parar mais rápido apenas em descidas",
    "Parar em distância menor, por ter mais peso no chão",
    "Precisar de distância maior para parar"
   ],
   "c": 3,
   "e": "Mais peso significa mais energia para os freios dissiparem. Com o carro carregado, aumente a distância e frenagem antecipada."
  },
  {
   "m": "Direção defensiva",
   "p": "Deixar de sinalizar o veículo imobilizado na via, para alertar os outros condutores, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "O art. 225 do CTB prevê infração grave para quem não sinaliza a via quando o veículo ficar imobilizado. Use o pisca-alerta e o triângulo de segurança."
  },
  {
   "m": "Direção defensiva",
   "p": "Nas proximidades de escolas, principalmente na entrada e saída dos alunos, o condutor deve:",
   "a": [
    "Manter a velocidade, pois há guardas no local",
    "Usar a buzina para avisar que está passando",
    "Reduzir a velocidade e redobrar a atenção às crianças",
    "Parar em fila dupla para esperar"
   ],
   "c": 2,
   "e": "Crianças são pequenas, difíceis de ver entre carros e podem atravessar correndo. Perto de escolas, velocidade baixa e atenção total."
  },
  {
   "m": "Direção defensiva",
   "p": "O encosto de cabeça está bem regulado quando:",
   "a": [
    "O topo fica perto da altura do alto da cabeça",
    "Está retirado, para melhorar a visão traseira",
    "O topo fica na altura dos ombros do ocupante",
    "O topo fica na altura do pescoço do ocupante"
   ],
   "c": 0,
   "e": "O encosto deve ficar alinhado com a parte de cima da cabeça (no mínimo na altura dos olhos/orelhas) e próximo dela. Muito baixo, funciona como alavanca e piora a lesão."
  },
  {
   "m": "Direção defensiva",
   "p": "Os encostos de cabeça dos bancos traseiros:",
   "a": [
    "Podem ser retirados sempre, pois não servem para nada",
    "Só servem para crianças",
    "Também protegem os passageiros e devem estar regulados",
    "Servem apenas para prender a cadeirinha"
   ],
   "c": 2,
   "e": "Quem viaja atrás também sofre o efeito chicote em batidas. Os encostos traseiros devem ficar na altura correta para cada passageiro."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao acionar o socorro, quem faz a ligação deve:",
   "a": [
    "Ligar para vários números ao mesmo tempo",
    "Desligar se a ligação demorar mais de um minuto",
    "Desligar logo após dizer que houve um acidente",
    "Esperar o atendente encerrar a chamada"
   ],
   "c": 3,
   "e": "O atendente pode precisar de mais informações ou orientar o que fazer até o socorro chegar. Só desligue quando ele encerrar."
  },
  {
   "m": "Primeiros socorros",
   "p": "Se as roupas de uma pessoa pegarem fogo, ela deve ser orientada a:",
   "a": [
    "Parar, deitar e rolar no chão, ou ser abafada com cobertor",
    "Jogar álcool para o fogo consumir a roupa e se apagar mais rápido",
    "Ficar em pé abanando as chamas com as mãos",
    "Correr bem rápido para o vento apagar o fogo"
   ],
   "c": 0,
   "e": "Correr alimenta o fogo com oxigênio. Deitar e rolar, ou abafar com cobertor ou casaco grosso, apaga as chamas."
  },
  {
   "m": "Primeiros socorros",
   "p": "Na falta de triângulo e cones, o local do acidente pode ser sinalizado com:",
   "a": [
    "Fogueiras acesas no meio da pista para iluminar o local",
    "Pedras grandes espalhadas pela pista, sem ninguém vigiando",
    "Pneus velhos atravessados no meio das duas faixas",
    "Galhos de árvore, pisca-alerta e uma pessoa acenando com pano"
   ],
   "c": 3,
   "e": "Pode-se improvisar com galhos, pisca-alerta, lanternas e uma pessoa sinalizando em local seguro. Pedras e fogo na pista criam novos perigos."
  },
  {
   "m": "Primeiros socorros",
   "p": "Com uma vítima presa nas ferragens, sem fogo no local, o leigo deve:",
   "a": [
    "Puxá-la com força para fora do veículo",
    "Não tentar retirá-la, chamar o 193 e acalmá-la",
    "Tentar cortar a lataria com ferramentas do carro",
    "Balançar o veículo para soltá-la"
   ],
   "c": 1,
   "e": "Retirar a vítima presa exige equipamentos e técnica dos Bombeiros. O leigo deve acionar o 193, tranquilizar a vítima e vigiar seu estado."
  },
  {
   "m": "Meio ambiente",
   "p": "Retirar o abafador do escapamento para deixar o carro 'mais barulhento':",
   "a": [
    "Melhora o desempenho do motor sem nenhum prejuízo",
    "Aumenta a poluição sonora e é infração de trânsito",
    "É permitido se o carro for de modelo esportivo",
    "É proibido apenas em áreas próximas a escolas"
   ],
   "c": 1,
   "e": "Mexer no escapamento para fazer barulho gera poluição sonora e é infração (descarga livre ou silenciador inoperante, art. 230, XI)."
  },
  {
   "m": "Meio ambiente",
   "p": "Para instalar kit de GNV no veículo, o proprietário deve:",
   "a": [
    "Apenas trocar o filtro de ar e calibrar os pneus",
    "Usar instalador registrado, fazer inspeção e alterar o documento",
    "Pedir autorização somente à seguradora do veículo",
    "Instalar em qualquer oficina, sem precisar informar ninguém"
   ],
   "c": 1,
   "e": "A conversão para GNV muda as características do veículo: exige instalador registrado no Inmetro, certificado de segurança e atualização do documento no Detran."
  },
  {
   "m": "Meio ambiente",
   "p": "Atirar do veículo ou abandonar na via objetos ou substâncias é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "É infração média (art. 172 do CTB). Além de sujar a via, o objeto pode atingir outros veículos, motociclistas e pedestres."
  },
  {
   "m": "Mecânica básica",
   "p": "As revisões periódicas e os prazos de troca de peças e fluidos devem seguir:",
   "a": [
    "O prazo de validade da Carteira Nacional de Habilitação",
    "A opinião de amigos, parentes e vizinhos",
    "O plano de manutenção do manual do proprietário",
    "Apenas os barulhos diferentes que o carro faz"
   ],
   "c": 2,
   "e": "O manual traz o que verificar e trocar em cada quilometragem ou tempo. Seguir o plano dá segurança e evita gastos maiores."
  },
  {
   "m": "Mecânica básica",
   "p": "Em descidas longas, usar apenas o freio de serviço, sem freio motor, pode causar:",
   "a": [
    "Superaquecimento e perda de eficiência dos freios",
    "Melhor resfriamento das pastilhas e dos discos",
    "Aumento da pressão do óleo lubrificante",
    "Recarga excessiva da bateria pelo alternador"
   ],
   "c": 0,
   "e": "Freio aquecido demais perde atrito (fading) e o fluido pode ferver. Por isso se desce serra com marcha reduzida."
  },
  {
   "m": "Mecânica básica",
   "p": "Se a correia dentada arrebentar com o motor em funcionamento, pode ocorrer:",
   "a": [
    "Aumento momentâneo da potência do motor",
    "Apenas a queima de uma lâmpada do painel",
    "Somente a perda do funcionamento do rádio",
    "Dano grave ao motor, como válvulas empenadas"
   ],
   "c": 3,
   "e": "Em muitos motores, sem a sincronia os pistões batem nas válvulas, causando um conserto caro. Por isso a troca preventiva é essencial."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 20,
 "q": [
  {
   "m": "Legislação",
   "p": "A multa por dirigir sob a influência de álcool equivale ao valor da gravíssima multiplicado por:",
   "a": [
    "3",
    "5",
    "10",
    "20"
   ],
   "c": 2,
   "e": "Art. 165: gravíssima com multa x10, ou seja, R$ 293,47 x 10 = R$ 2.934,70, além de suspensão por 12 meses."
  },
  {
   "m": "Legislação",
   "p": "Esta placa indica:",
   "a": [
    "Curva acentuada à direita",
    "Sentido obrigatório à direita",
    "Proibido virar à direita",
    "Proibido virar à esquerda"
   ],
   "c": 2,
   "e": "R-4b: seta para a direita cortada pela tarja vermelha. Placa circular com tarja = proibição, não confunda com a placa amarela de curva.",
   "placa": "proibido_virar_dir"
  },
  {
   "m": "Legislação",
   "p": "Em uma placa de regulamentação, a tarja vermelha diagonal sobre o símbolo significa:",
   "a": [
    "Que a ação desenhada é obrigatória",
    "Que a placa está fora de uso",
    "Que a ação desenhada é proibida",
    "Que a regra vale só à noite"
   ],
   "c": 2,
   "e": "A tarja vermelha cortando o desenho indica proibição. Sem a tarja, a placa circular costuma indicar obrigação ou permissão regulamentada."
  },
  {
   "m": "Legislação",
   "p": "Estacionar afastado da guia da calçada (meio-fio) a MAIS de 1 metro é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 181, III: mais de 1 m da guia = grave, com remoção. De 50 cm a 1 m = leve. O carro muito afastado invade a pista e vira obstáculo."
  },
  {
   "m": "Legislação",
   "p": "Estão entre os equipamentos obrigatórios dos automóveis:",
   "a": [
    "Câmera de ré, sensor de estacionamento e GPS",
    "Farol de milha, rack e engate",
    "Rádio, ar-condicionado e alarme",
    "Cinto de segurança, retrovisores, buzina e velocímetro"
   ],
   "c": 3,
   "e": "Cinto, retrovisores, buzina, velocímetro, para-choques, limpador de para-brisa e lanternas são obrigatórios. Câmera, rádio e engate são opcionais."
  },
  {
   "m": "Legislação",
   "p": "Linhas longitudinais BRANCAS tracejadas entre duas faixas de rolamento indicam:",
   "a": [
    "Acostamento à direita",
    "Faixas de mesmo sentido, mudança de faixa permitida",
    "Faixas de sentidos opostos, ultrapassagem proibida",
    "Faixa exclusiva de ônibus"
   ],
   "c": 1,
   "e": "Branco = mesmo sentido. Tracejado = pode cruzar a linha com segurança, por exemplo para mudar de faixa."
  },
  {
   "m": "Legislação",
   "p": "No semáforo de veículos, a luz AMARELA (fixa) indica:",
   "a": [
    "Parada obrigatória mesmo já estando no cruzamento",
    "Acelere para passar antes do vermelho",
    "Passagem livre com prioridade",
    "Atenção: pare, salvo se isso gerar perigo"
   ],
   "c": 3,
   "e": "Amarelo não é 'acelera'. Ele avisa que o vermelho vem aí: pare, a não ser que já esteja tão perto que frear causaria risco (como uma batida traseira)."
  },
  {
   "m": "Legislação",
   "p": "No CTB, a diferença entre rodovia e estrada é que a rodovia é:",
   "a": [
    "Federal, e a estrada é estadual",
    "De pista dupla, e a estrada de pista simples",
    "Pedagiada, e a estrada é gratuita",
    "Pavimentada, e a estrada não é pavimentada"
   ],
   "c": 3,
   "e": "Anexo I do CTB: rodovia = via rural pavimentada; estrada = via rural não pavimentada. Não tem a ver com pedágio ou com quem administra."
  },
  {
   "m": "Legislação",
   "p": "De dia e com tempo bom, um automóvel SEM luz de rodagem diurna (DRL) é obrigado a usar farol baixo:",
   "a": [
    "Em rodovias de pista simples fora do perímetro urbano",
    "Em todas as rodovias, inclusive as de pista dupla",
    "Em qualquer via urbana",
    "Em nenhuma situação"
   ],
   "c": 0,
   "e": "Pegadinha: desde a Lei 14.071/2020 a exigência diurna (com tempo bom e fora de túneis) ficou só para rodovias de pista SIMPLES fora das cidades."
  },
  {
   "m": "Legislação",
   "p": "Deixar de dar preferência a pedestre idoso, criança, gestante ou pessoa com deficiência é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 214, III: não dar preferência a idosos, crianças, gestantes e pessoas com deficiência física é infração gravíssima."
  },
  {
   "m": "Legislação",
   "p": "Ao pagar a multa até a data do vencimento, o infrator tem direito a um desconto de:",
   "a": [
    "10%",
    "20%",
    "40%",
    "50%"
   ],
   "c": 1,
   "e": "Art. 284: pagamento até o vencimento = 20% de desconto. Quem adere ao Sistema de Notificação Eletrônica (SNE) e não recorre pode ter 40%."
  },
  {
   "m": "Legislação",
   "p": "Estacionar em local e horário proibidos por esta placa é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "É a R-6c (proibido parar e estacionar). Estacionar ali é grave (art. 181, XIX). Onde há só a R-6a (proibido estacionar), a infração é média.",
   "placa": "proibido_parar_estacionar"
  },
  {
   "m": "Direção defensiva",
   "p": "Em viagens longas à noite, o condutor deve estar atento principalmente a:",
   "a": [
    "Dirigir mais rápido para chegar antes da madrugada",
    "Sinais de sono, fazendo pausas regulares",
    "Ouvir música bem alta para espantar o sono",
    "Manter os vidros fechados e o carro bem quente"
   ],
   "c": 1,
   "e": "À noite o corpo pede descanso e o sono vem sem aviso. Faça pausas periódicas e, ao primeiro sinal de sono, pare em local seguro."
  },
  {
   "m": "Direção defensiva",
   "p": "Em uma derrapagem, para onde o motorista deve olhar?",
   "a": [
    "Para os pedais, para não errar o pé",
    "Para o obstáculo que quer evitar",
    "Para onde deseja levar o carro",
    "Para o painel de instrumentos"
   ],
   "c": 2,
   "e": "As mãos tendem a seguir os olhos. Olhar para o poste faz você ir em direção a ele; olhe para a saída, o espaço livre."
  },
  {
   "m": "Direção defensiva",
   "p": "Em um cruzamento entre uma via e uma linha férrea, a preferência de passagem é:",
   "a": [
    "De quem estiver vindo pela direita",
    "Do veículo que chegar primeiro ao cruzamento",
    "Do veículo maior ou mais pesado",
    "Do trem"
   ],
   "c": 3,
   "e": "Art. 212 do CTB: deixar de parar antes de transpor linha férrea é infração gravíssima. O trem sempre tem preferência, pois não tem como frear a tempo."
  },
  {
   "m": "Direção defensiva",
   "p": "O semáforo acabou de ficar amarelo e você está bem perto da faixa, sem condições de parar com segurança. Deve:",
   "a": [
    "Completar a travessia com cuidado",
    "Engatar a ré e voltar até antes da faixa de retenção",
    "Acelerar forte para passar antes de ficar vermelho",
    "Frear bruscamente, mesmo com risco de ser atingido"
   ],
   "c": 0,
   "e": "O amarelo manda parar, salvo se a parada brusca for perigosa (já muito perto). Aí complete a travessia com cuidado, sem acelerar além do normal."
  },
  {
   "m": "Direção defensiva",
   "p": "Recusar-se a fazer o teste do bafômetro, quando solicitado pela fiscalização, sujeita o condutor:",
   "a": [
    "A nenhuma penalidade, pois ninguém é obrigado a produzir prova",
    "Às mesmas penalidades de dirigir sob efeito de álcool",
    "Apenas a uma advertência por escrito",
    "A uma infração leve"
   ],
   "c": 1,
   "e": "A recusa é infração autônoma (art. 165-A) com as mesmas penalidades do art. 165: gravíssima com multa multiplicada por 10 e suspensão do direito de dirigir por 12 meses."
  },
  {
   "m": "Direção defensiva",
   "p": "Uma regra prática sobre os pontos cegos dos caminhões é:",
   "a": [
    "Basta buzinar para o motorista saber onde você está",
    "O ponto cego do caminhão fica só na frente dele",
    "Se você não vê os espelhos dele, ele não vê você",
    "Os caminhões modernos não têm nenhum ponto cego"
   ],
   "c": 2,
   "e": "Os caminhões têm pontos cegos grandes atrás, nas laterais e logo à frente. Se você não vê os espelhos dele, está fora da visão do motorista: não permaneça nessa posição."
  },
  {
   "m": "Direção defensiva",
   "p": "Em rodovia com acostamento e sem local apropriado para retornar ou entrar à esquerda, o condutor deve:",
   "a": [
    "Fazer o retorno em qualquer ponto, com cuidado",
    "Parar na faixa da esquerda e aguardar a vez",
    "Dar ré pelo acostamento até encontrar um retorno",
    "Aguardar no acostamento à direita e cruzar com segurança"
   ],
   "c": 3,
   "e": "O art. 37 do CTB determina que, em vias com acostamento, o condutor que vai entrar à esquerda ou retornar aguarde no acostamento à direita e só cruze com segurança."
  },
  {
   "m": "Direção defensiva",
   "p": "Para usar o GPS do celular com segurança ao dirigir, o condutor deve:",
   "a": [
    "Programar antes de sair e usar um suporte",
    "Digitar o endereço com o carro em movimento lento",
    "Apoiar o celular no colo para olhar de vez em quando",
    "Segurar o aparelho na mão para enxergar melhor o mapa"
   ],
   "c": 0,
   "e": "O endereço deve ser digitado com o carro parado, e o aparelho deve ficar preso em suporte, sem precisar ser segurado. Manusear o celular dirigindo é gravíssima."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em uma via com velocidade máxima de 40 km/h e neblina, a sinalização deve começar a cerca de:",
   "a": [
    "20 passos longos",
    "40 passos longos",
    "80 passos longos",
    "160 passos longos"
   ],
   "c": 2,
   "e": "Regra prática: passos longos = velocidade máxima (40). Com neblina, chuva ou à noite, dobra-se: 80 passos longos."
  },
  {
   "m": "Primeiros socorros",
   "p": "Para pedir ajuda em um incêndio de veículo ou resgate de vítima presa nas ferragens, deve-se ligar para:",
   "a": [
    "190",
    "192",
    "193",
    "199"
   ],
   "c": 2,
   "e": "193 é o Corpo de Bombeiros, responsável por incêndios e resgates, como vítimas presas nas ferragens."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma vítima consciente diz que está bem e quer se levantar logo após uma batida forte. O socorrista deve:",
   "a": [
    "Deixá-la ir embora, já que está consciente",
    "Ajudá-la a levantar e caminhar para testar as pernas",
    "Orientá-la a permanecer parada até a chegada do socorro",
    "Dar água para ela se acalmar e liberar"
   ],
   "c": 2,
   "e": "Após uma batida forte, pode haver lesão de coluna ou hemorragia interna sem dor imediata. A vítima deve ficar imóvel até o socorro avaliar."
  },
  {
   "m": "Primeiros socorros",
   "p": "O estado de choque é uma condição em que:",
   "a": [
    "Falta sangue suficiente chegando aos órgãos",
    "A pressão sobe muito e o rosto fica vermelho",
    "A vítima leva um choque elétrico da bateria",
    "A vítima fica apenas assustada com o acidente"
   ],
   "c": 0,
   "e": "Pegadinha: choque não é susto nem choque elétrico. É a falta de circulação adequada, muitas vezes por hemorragia, e pode levar à morte."
  },
  {
   "m": "Meio ambiente",
   "p": "Retirar o catalisador do veículo tem como consequência:",
   "a": [
    "Maior proteção ao meio ambiente",
    "Redução da emissão de poluentes",
    "Aumento da emissão de gases tóxicos",
    "Aumento da vida útil dos pneus"
   ],
   "c": 2,
   "e": "Sem catalisador, CO, hidrocarbonetos e NOx saem direto para o ar. O veículo passa a poluir muito acima do permitido."
  },
  {
   "m": "Meio ambiente",
   "p": "O Proconve é um programa nacional que tem como objetivo:",
   "a": [
    "Controlar os preços dos combustíveis nos postos",
    "Reduzir a emissão de poluentes dos veículos",
    "Emitir a CNH dos novos condutores do país",
    "Fiscalizar o excesso de velocidade nas rodovias"
   ],
   "c": 1,
   "e": "Proconve é o Programa de Controle da Poluição do Ar por Veículos Automotores, criado pelo Conama em 1986. Ele fixa limites de emissão cada vez mais rígidos."
  },
  {
   "m": "Meio ambiente",
   "p": "A etiqueta do Inmetro (Programa Brasileiro de Etiquetagem Veicular) colada nos carros novos informa:",
   "a": [
    "A data do próximo licenciamento do veículo",
    "A quantidade de multas registradas no veículo",
    "O nome e o endereço do proprietário anterior",
    "O consumo de combustível e a eficiência do modelo"
   ],
   "c": 3,
   "e": "A etiqueta mostra o consumo na cidade e na estrada e classifica a eficiência do modelo. Ajuda a escolher carros que gastam e poluem menos."
  },
  {
   "m": "Mecânica básica",
   "p": "O filtro de combustível serve para:",
   "a": [
    "Reduzir a fumaça que sai pelo escapamento",
    "Reter impurezas antes que cheguem ao motor",
    "Resfriar o combustível antes de chegar ao motor",
    "Aumentar a octanagem da gasolina no tanque"
   ],
   "c": 1,
   "e": "Ele segura sujeira e partículas do combustível, protegendo a bomba e os bicos injetores. Deve ser trocado conforme o manual."
  },
  {
   "m": "Mecânica básica",
   "p": "O fluido de freio precisa ser trocado periodicamente porque:",
   "a": [
    "Absorve umidade com o tempo e perde eficiência",
    "Evapora completamente em poucas semanas de uso",
    "Fica mais grosso com o frio e trava as rodas",
    "Mistura-se com o óleo do motor pelo cárter"
   ],
   "c": 0,
   "e": "O fluido é higroscópico: puxa água do ar. Com umidade, ferve mais fácil em frenagens fortes e o pedal pode ir ao fundo."
  },
  {
   "m": "Mecânica básica",
   "p": "A principal função da bateria do veículo é:",
   "a": [
    "Resfriar os cabos e fusíveis do sistema elétrico",
    "Dar a partida e alimentar os equipamentos com o motor parado",
    "Gerar energia elétrica enquanto o motor está funcionando",
    "Aumentar a potência do motor nas subidas mais fortes"
   ],
   "c": 1,
   "e": "A bateria armazena energia: dá a partida e alimenta luzes e rádio com o motor parado. Quem gera energia rodando é o alternador."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 21,
 "q": [
  {
   "m": "Legislação",
   "p": "Conduzir motocicleta sem usar capacete de segurança é infração:",
   "a": [
    "Leve, com advertência por escrito",
    "Média, com multa simples",
    "Grave, com retenção do veículo",
    "Gravíssima, com suspensão do direito de dirigir"
   ],
   "c": 3,
   "e": "Art. 244, I: gravíssima, multa e suspensão do direito de dirigir, com recolhimento do documento de habilitação."
  },
  {
   "m": "Legislação",
   "p": "Esta placa indica:",
   "a": [
    "Proibido virar à esquerda",
    "Proibido retornar à esquerda",
    "Siga em frente ou à esquerda",
    "Proibido virar à direita"
   ],
   "c": 0,
   "e": "R-4a: seta virando para a esquerda com a tarja vermelha por cima. Não confunda com a R-5a, em que a seta faz um 'U' (retorno).",
   "placa": "proibido_virar_esq"
  },
  {
   "m": "Legislação",
   "p": "Setas pintadas no asfalto de uma faixa de rolamento servem para:",
   "a": [
    "Indicar a velocidade recomendada",
    "Indicar os movimentos permitidos ou obrigatórios naquela faixa",
    "Marcar o local de parada de ônibus",
    "Mostrar o caminho para o estacionamento mais próximo"
   ],
   "c": 1,
   "e": "As setas no pavimento mostram para onde se pode seguir a partir daquela faixa (em frente, à direita, à esquerda). Posicione-se na faixa certa com antecedência."
  },
  {
   "m": "Legislação",
   "p": "Deixar de transferir o registro do veículo comprado no prazo de 30 dias é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 233: não efetuar o registro do veículo no prazo de 30 dias, nas hipóteses do art. 123 (como a compra), é infração grave."
  },
  {
   "m": "Legislação",
   "p": "Dirigir veículo sem possuir CNH, Permissão para Dirigir ou ACC é infração gravíssima com multa multiplicada por:",
   "a": [
    "2",
    "3",
    "5",
    "10"
   ],
   "c": 1,
   "e": "Art. 162, I: gravíssima, multa x3 (R$ 880,41) e retenção do veículo até a apresentação de condutor habilitado."
  },
  {
   "m": "Legislação",
   "p": "Segundo o CTB, a ordem do agente de trânsito prevalece sobre:",
   "a": [
    "Apenas a sinalização horizontal",
    "Nada: o semáforo sempre vale mais",
    "As normas de circulação e todos os outros sinais",
    "Apenas as placas de advertência e educativas"
   ],
   "c": 2,
   "e": "Art. 89 do CTB: as ordens do agente valem mais que as normas de circulação e todos os outros sinais. Depois vem o semáforo, e depois os demais sinais."
  },
  {
   "m": "Legislação",
   "p": "De acordo com o CTB, os sinais sonoros de apito do agente de trânsito devem ser usados:",
   "a": [
    "Em conjunto com os gestos do agente",
    "Apenas à noite",
    "Somente em rodovias",
    "Sozinhos, sem gestos, para não confundir"
   ],
   "c": 0,
   "e": "O Anexo II diz que os sinais de apito só devem ser usados junto com os gestos dos agentes, reforçando a ordem dada com o corpo."
  },
  {
   "m": "Legislação",
   "p": "Uma infração de natureza GRAVE acrescenta ao prontuário do condutor:",
   "a": [
    "3 pontos",
    "4 pontos",
    "5 pontos",
    "7 pontos"
   ],
   "c": 2,
   "e": "Art. 259 do CTB: leve = 3, média = 4, grave = 5 e gravíssima = 7 pontos. Macete: 3-4-5-7 (o 6 não existe)."
  },
  {
   "m": "Legislação",
   "p": "Em via rural sem acostamento, o pedestre que precisar andar pela pista deve fazê-lo:",
   "a": [
    "Pelo bordo, em fila única, em sentido contrário ao dos veículos",
    "Em grupo, lado a lado",
    "Pelo centro da pista",
    "Pelo bordo, no mesmo sentido dos veículos"
   ],
   "c": 0,
   "e": "Art. 68, § 3º: na via rural, o pedestre anda pelo bordo, em fila única e de frente para os veículos, para ver quem se aproxima."
  },
  {
   "m": "Legislação",
   "p": "Ambulâncias, viaturas policiais e de bombeiros têm prioridade de trânsito quando:",
   "a": [
    "Estiverem voltando para a base",
    "Em serviço de urgência, com sirene e luz vermelha intermitente ligadas",
    "Forem dirigidos por agente fardado",
    "Estiverem circulando, mesmo sem sirene"
   ],
   "c": 1,
   "e": "Art. 29, VII: a prioridade e a livre circulação existem quando estão em serviço de urgência e identificados pelo alarme sonoro e pela luz vermelha intermitente."
  },
  {
   "m": "Legislação",
   "p": "Mesmo sem placa proibindo, é proibido fazer retorno:",
   "a": [
    "Em curvas, pontes, viadutos e túneis",
    "Em alças de retorno de rodovias",
    "Em rotatórias",
    "Em locais sinalizados para retorno"
   ],
   "c": 0,
   "e": "Art. 206, II: o retorno é proibido em curvas, aclives, declives, pontes, viadutos e túneis, onde falta visibilidade e espaço. É gravíssima."
  },
  {
   "m": "Legislação",
   "p": "O valor da multa de uma infração gravíssima, sem fator multiplicador, é:",
   "a": [
    "R$ 88,38",
    "R$ 130,16",
    "R$ 195,23",
    "R$ 293,47"
   ],
   "c": 3,
   "e": "Valores atuais: leve R$ 88,38; média R$ 130,16; grave R$ 195,23; gravíssima R$ 293,47. Os multiplicadores (x3, x5, x10) incidem sobre o valor da gravíssima."
  },
  {
   "m": "Direção defensiva",
   "p": "Sobre o freio ABS, é correto afirmar:",
   "a": [
    "Ele faz o carro parar instantaneamente",
    "Ele permite andar mais rápido na chuva sem risco",
    "Não dispensa distância e velocidade seguras",
    "Ele só funciona em pista seca e limpa"
   ],
   "c": 2,
   "e": "O ABS ajuda a manter o controle, mas não faz milagre: não substitui distância de seguimento nem velocidade adequada."
  },
  {
   "m": "Direção defensiva",
   "p": "Ponto cego é:",
   "a": [
    "Um defeito no farol que deixa parte da pista escura",
    "A área que o motorista não vê pelos espelhos",
    "Uma placa de trânsito apagada ou coberta por árvores",
    "O trecho da via onde é proibido estacionar"
   ],
   "c": 1,
   "e": "São zonas, principalmente nas laterais traseiras, que os retrovisores não cobrem. Uma moto ou um carro inteiro pode estar ali."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao ver uma bola rolar para a rua entre carros estacionados, o condutor defensivo deve:",
   "a": [
    "Buzinar e acelerar para passar antes de alguém aparecer",
    "Passar por cima da bola, já que ela não causa danos",
    "Desviar da bola e seguir na mesma velocidade",
    "Reduzir e se preparar para parar"
   ],
   "c": 3,
   "e": "É o exemplo clássico de previsão: onde há bola, pode haver criança correndo atrás. Reduza e fique pronto para frear."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao se aproximar de um cruzamento sem sinalização, o condutor deve:",
   "a": [
    "Acelerar para cruzar antes dos que vêm pelos lados",
    "Reduzir e dar preferência a quem vem pela esquerda",
    "Reduzir e dar preferência a quem vem pela direita",
    "Buzinar e seguir, pois quem avisa primeiro tem prioridade"
   ],
   "c": 2,
   "e": "Art. 29, III, c do CTB: em cruzamento não sinalizado, a preferência é de quem vem pela direita. Reduzir é sempre a atitude defensiva."
  },
  {
   "m": "Direção defensiva",
   "p": "O motociclista que circula entre carros parados ou lentos deve, para sua segurança:",
   "a": [
    "Acelerar para passar logo pelo meio dos carros",
    "Apagar o farol para não ofuscar os retrovisores",
    "Andar devagar e atento a portas e mudanças de faixa",
    "Buzinar sem parar para abrir espaço entre os carros"
   ],
   "c": 2,
   "e": "Entre os carros o espaço é mínimo e os motoristas podem abrir a porta ou mudar de faixa sem ver a moto. Velocidade baixa dá tempo de reagir."
  },
  {
   "m": "Direção defensiva",
   "p": "Depois de beber, o único jeito eficaz de o organismo eliminar o álcool é:",
   "a": [
    "Tomar café forte",
    "Esperar o tempo necessário",
    "Tomar um banho gelado",
    "Comer bastante antes de dirigir"
   ],
   "c": 1,
   "e": "Café, banho frio ou comida não tiram o álcool do sangue; podem até disfarçar o sono, mas o reflexo continua prejudicado. Só o tempo, com o fígado metabolizando o álcool, resolve."
  },
  {
   "m": "Direção defensiva",
   "p": "Tranquilizantes e calmantes podem afetar o condutor causando:",
   "a": [
    "Aumento da atenção e da visão",
    "Nenhum efeito se tomados à noite",
    "Melhora da coordenação motora",
    "Sonolência e diminuição da atenção"
   ],
   "c": 3,
   "e": "Calmantes reduzem a atividade do sistema nervoso: dão sono, deixam a atenção dispersa e o reflexo lento. O efeito pode durar até o dia seguinte."
  },
  {
   "m": "Direção defensiva",
   "p": "O horário em que o risco de dormir ao volante costuma ser MAIOR é:",
   "a": [
    "No fim da tarde, com sol",
    "De madrugada e logo após o almoço",
    "No meio da manhã",
    "Logo depois de acordar bem descansado"
   ],
   "c": 1,
   "e": "O relógio biológico favorece o sono na madrugada e no início da tarde, principalmente após uma refeição. Nesses horários a atenção deve ser redobrada."
  },
  {
   "m": "Primeiros socorros",
   "p": "Quando for realmente necessário mover uma vítima, o socorrista deve:",
   "a": [
    "Dobrar o corpo dela ao meio para facilitar o transporte no carro",
    "Puxá-la pelos braços o mais rápido possível",
    "Manter cabeça, pescoço e tronco alinhados, movendo em bloco",
    "Levantá-la segurando apenas pelas pernas e pés"
   ],
   "c": 2,
   "e": "Movimentar em bloco, com cabeça, pescoço e tronco alinhados, reduz o risco de lesão na medula. Se possível, peça ajuda de outras pessoas."
  },
  {
   "m": "Primeiros socorros",
   "p": "Na fratura exposta, quando o osso aparece pela pele, o leigo deve:",
   "a": [
    "Deixar o ferimento descoberto para secar",
    "Cobrir o ferimento com pano limpo e não empurrar o osso",
    "Lavar o osso com álcool ou água sanitária",
    "Empurrar o osso de volta para dentro com cuidado e enfaixar"
   ],
   "c": 1,
   "e": "Empurrar o osso causa mais lesão e infecção. Cubra com pano limpo, controle o sangramento sem pressionar o osso e imobilize como está."
  },
  {
   "m": "Primeiros socorros",
   "p": "Sobre puxar a língua de uma pessoa em convulsão, é correto afirmar que:",
   "a": [
    "É obrigatório, para ela não engolir a língua",
    "Deve ser feito com os dedos logo no início da crise",
    "Não deve ser feito, pois pode ferir os dois",
    "Deve ser feito com uma colher de metal ou caneta"
   ],
   "c": 2,
   "e": "É mito que a pessoa engole a língua. Colocar a mão ou objetos na boca pode quebrar dentes, ferir a vítima e causar mordidas no socorrista."
  },
  {
   "m": "Primeiros socorros",
   "p": "Para o socorrista leigo, sem treinamento, a orientação atual de RCP em adulto é:",
   "a": [
    "Fazer apenas compressões torácicas contínuas",
    "Alternar 2 compressões rápidas e 30 ventilações boca a boca",
    "Dar tapas nas costas até a vítima reagir",
    "Fazer apenas respiração boca a boca"
   ],
   "c": 0,
   "e": "Para leigos, a recomendação é RCP só com as mãos: compressões contínuas no centro do peito até o socorro chegar."
  },
  {
   "m": "Meio ambiente",
   "p": "Usar o transporte coletivo em vez do carro particular contribui para:",
   "a": [
    "Reduzir congestionamentos e a poluição por pessoa",
    "Diminuir a segurança dos pedestres nas calçadas",
    "Aumentar o consumo de combustível na cidade",
    "Aumentar os congestionamentos nas vias centrais"
   ],
   "c": 0,
   "e": "Um ônibus leva dezenas de pessoas que ocupariam muitos carros. Menos veículos na rua significa menos trânsito, menos combustível e menos poluição."
  },
  {
   "m": "Meio ambiente",
   "p": "Outro motorista fecha seu carro e faz gestos ofensivos. A atitude correta é:",
   "a": [
    "Fechá-lo de volta no próximo cruzamento",
    "Manter a calma, não revidar e seguir com segurança",
    "Revidar com buzina prolongada e farol alto",
    "Segui-lo até o próximo semáforo para tirar satisfação"
   ],
   "c": 1,
   "e": "Revidar transforma um incidente em briga ou acidente. O condutor cidadão controla as emoções e não entra no jogo da agressividade."
  },
  {
   "m": "Meio ambiente",
   "p": "Passar com o veículo sobre uma poça para molhar de propósito os pedestres é:",
   "a": [
    "Infração de trânsito",
    "Permitido em dias de chuva",
    "Permitido em baixa velocidade",
    "Responsabilidade do pedestre"
   ],
   "c": 0,
   "e": "Usar o veículo para arremessar água ou detritos sobre pedestres ou veículos é infração média (art. 171 do CTB)."
  },
  {
   "m": "Mecânica básica",
   "p": "Em geral, luzes-espia vermelhas no painel indicam:",
   "a": [
    "Problema grave, que exige parar ou agir logo",
    "Que o farol baixo ou a lanterna estão acesos",
    "Que todos os sistemas funcionam normalmente",
    "Apenas informação, sem nenhum tipo de risco"
   ],
   "c": 0,
   "e": "Vermelho costuma indicar perigo (óleo, temperatura, freio, bateria). Amarelo pede atenção e verificação breve. Verde e azul só informam."
  },
  {
   "m": "Mecânica básica",
   "p": "Ao ligar a chave, várias luzes do painel acendem e se apagam logo após a partida. Isso é:",
   "a": [
    "Indicação de óleo vencido",
    "Sinal de bateria descarregada",
    "Defeito grave no sistema elétrico",
    "Um autoteste normal dos sistemas"
   ],
   "c": 3,
   "e": "O carro testa as lâmpadas e sensores ao ligar. Preocupe-se se alguma luz de alerta continuar acesa com o motor funcionando."
  },
  {
   "m": "Mecânica básica",
   "p": "Dos quatro tempos do motor, o único que produz força para movimentar o veículo é o de:",
   "a": [
    "Compressão da mistura",
    "Escape dos gases queimados",
    "Admissão (entrada da mistura)",
    "Explosão (combustão)"
   ],
   "c": 3,
   "e": "Na explosão a queima da mistura empurra o pistão para baixo. Os outros três tempos apenas preparam ou limpam o cilindro."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 22,
 "q": [
  {
   "m": "Legislação",
   "p": "Esta placa indica:",
   "a": [
    "Fiscalização eletrônica",
    "Semáforo à frente",
    "Proibido avançar o sinal",
    "Cruzamento com preferência"
   ],
   "c": 1,
   "e": "Losango amarelo com um semáforo desenhado: é advertência de que há um semáforo adiante. Prepare-se para reduzir e, se preciso, parar.",
   "placa": "semaforo_frente"
  },
  {
   "m": "Legislação",
   "p": "Em caso de reincidência, dentro de 12 meses, na infração de dirigir alcoolizado, a multa passa a ser de:",
   "a": [
    "R$ 2.934,70",
    "R$ 4.402,05",
    "R$ 5.869,40",
    "R$ 8.804,10"
   ],
   "c": 2,
   "e": "Art. 165, parágrafo único: na reincidência em 12 meses a multa é aplicada em dobro: R$ 2.934,70 x 2 = R$ 5.869,40. Além disso, a CNH é cassada."
  },
  {
   "m": "Legislação",
   "p": "O semáforo de veículos com a luz AMARELA piscando (intermitente) indica:",
   "a": [
    "Proibido seguir em frente",
    "Atenção: reduza a velocidade e cruze com cuidado",
    "Parada obrigatória, como no vermelho",
    "Via preferencial liberada para acelerar"
   ],
   "c": 1,
   "e": "O amarelo intermitente é uma advertência: reduza, observe e passe com cautela, respeitando as regras de preferência do cruzamento."
  },
  {
   "m": "Legislação",
   "p": "Deixar de indicar com antecedência, usando a seta, a intenção de mudar de faixa ou de direção é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 196: grave (5 pontos). A seta avisa os outros condutores e pedestres e evita colisões."
  },
  {
   "m": "Legislação",
   "p": "A ultrapassagem de outro veículo em movimento deve ser feita, como regra:",
   "a": [
    "Por qualquer lado que estiver livre",
    "Pelo acostamento",
    "Pela esquerda",
    "Pela direita"
   ],
   "c": 2,
   "e": "Art. 29, IX: a ultrapassagem é feita pela esquerda, obedecida a sinalização. Pela direita só em caso excepcional; pelo acostamento, nunca."
  },
  {
   "m": "Legislação",
   "p": "A categoria E é exigida para combinações de veículos cuja unidade acoplada (reboque, semirreboque, trailer) tenha:",
   "a": [
    "Até 750 kg de PBT",
    "Mais de 3.500 kg de PBT, apenas",
    "6.000 kg ou mais de PBT, ou lotação acima de 8 lugares",
    "Qualquer peso, mesmo um reboque pequeno"
   ],
   "c": 2,
   "e": "Art. 143, V: categoria E = unidade tratora da B, C ou D puxando unidade acoplada com 6.000 kg ou mais de PBT, ou com mais de 8 lugares."
  },
  {
   "m": "Legislação",
   "p": "A linha branca contínua pintada na lateral direita da pista, separando-a do acostamento, chama-se:",
   "a": [
    "Linha de bordo",
    "Linha de divisão de fluxos opostos",
    "Linha de retenção",
    "Linha de canalização"
   ],
   "c": 0,
   "e": "Linha de bordo marca o limite da pista de rolamento. Ajuda muito à noite e na neblina para manter o carro na pista."
  },
  {
   "m": "Legislação",
   "p": "Para se habilitar na categoria D, o condutor precisa, entre outros requisitos:",
   "a": [
    "Ter mais de 21 anos e ser habilitado há 2 anos na B ou 1 ano na C",
    "Ter 25 anos, com qualquer tempo de habilitação",
    "Ter 18 anos e ser habilitado há 6 meses na B",
    "Ter 21 anos e ser habilitado há 5 anos na B"
   ],
   "c": 0,
   "e": "Art. 145: para a D, é preciso ser maior de 21 anos e estar habilitado há pelo menos 2 anos na B ou 1 ano na C, entre outros requisitos."
  },
  {
   "m": "Legislação",
   "p": "A medida administrativa de RETENÇÃO do veículo significa que ele:",
   "a": [
    "É levado ao depósito do órgão de trânsito",
    "Perde o licenciamento por um ano",
    "É leiloado após 30 dias",
    "Fica parado no local até a irregularidade ser resolvida"
   ],
   "c": 3,
   "e": "Retenção = o veículo fica no local da fiscalização até a falha ser sanada (ex.: colocar o cinto). Levar ao depósito é REMOÇÃO."
  },
  {
   "m": "Legislação",
   "p": "A sinalização horizontal é formada por:",
   "a": [
    "Placas fixadas em postes e pórticos",
    "Luzes de semáforo",
    "Marcas, símbolos e legendas no pavimento",
    "Cones e cavaletes"
   ],
   "c": 2,
   "e": "Horizontal = o que está no chão: faixas, setas, legendas, zebrados. Placas são sinalização vertical; luzes são semafórica; cones são dispositivos auxiliares."
  },
  {
   "m": "Legislação",
   "p": "O pisca-alerta deve ser usado:",
   "a": [
    "Com o veículo em movimento sob chuva forte",
    "Ao parar em fila dupla rapidamente",
    "Para agradecer a passagem de outro motorista",
    "Em imobilizações ou emergências, ou quando a sinalização da via determinar"
   ],
   "c": 3,
   "e": "Art. 40, V: pisca-alerta é para veículo imobilizado ou em emergência, ou quando a regulamentação da via mandar. Em movimento na chuva, não."
  },
  {
   "m": "Legislação",
   "p": "Dirigir veículo de categoria diferente da que consta na sua CNH (ex.: habilitado na B conduzindo moto) é infração gravíssima com multa:",
   "a": [
    "Sem multiplicador",
    "Multiplicada por 10",
    "Multiplicada por 5",
    "Multiplicada por 2"
   ],
   "c": 3,
   "e": "Art. 162, III: gravíssima, multa x2 (R$ 586,94) e retenção do veículo até a apresentação de condutor habilitado. Cuidado: SEM CNH é x3."
  },
  {
   "m": "Direção defensiva",
   "p": "Escolher, entre as opções possíveis, a ação mais segura diante de um risco é o elemento da direção defensiva chamado:",
   "a": [
    "Habilidade",
    "Conhecimento",
    "Decisão",
    "Atenção"
   ],
   "c": 2,
   "e": "Decisão é escolher rápido e certo o que fazer (frear, desviar, esperar). Ela depende de conhecimento, atenção e previsão bem feitos."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao cruzar uma linha férrea com trânsito lento à frente, o condutor deve:",
   "a": [
    "Usar o acostamento para passar a fila e cruzar antes",
    "Entrar nos trilhos e esperar a fila andar ali mesmo",
    "Buzinar para a fila andar e liberar a passagem",
    "Só entrar se houver espaço para sair dos trilhos"
   ],
   "c": 3,
   "e": "Nunca pare sobre os trilhos. Espere antes da passagem até ter espaço para atravessar toda a linha férrea de uma vez."
  },
  {
   "m": "Direção defensiva",
   "p": "Sobre a direção defensiva, é correto afirmar:",
   "a": [
    "Vale apenas para motoristas profissionais e de caminhão",
    "Inclui prever também os erros dos outros",
    "Significa dirigir sempre abaixo de 20 km/h em qualquer via",
    "Dispensa o cinto de segurança se o motorista for cuidadoso"
   ],
   "c": 1,
   "e": "O defensivo não confia que todos vão acertar: supõe que alguém pode furar o sinal ou mudar de faixa sem sinalizar e já se prepara."
  },
  {
   "m": "Direção defensiva",
   "p": "À noite, os pedestres são mais difíceis de ver principalmente quando:",
   "a": [
    "Usam roupas escuras em via mal iluminada",
    "Atravessam na faixa, com semáforo funcionando",
    "Estão na calçada, em local com boa iluminação",
    "Usam roupas claras ou com faixas refletivas"
   ],
   "c": 0,
   "e": "Roupa escura em via escura praticamente some na frente do farol. Por isso, à noite, reduza a velocidade e fique atento às margens."
  },
  {
   "m": "Direção defensiva",
   "p": "Um condutor idoso que percebe que está enxergando mal à noite deve, como atitude defensiva:",
   "a": [
    "Seguir colado no carro da frente para se guiar",
    "Evitar dirigir à noite e procurar um oftalmologista",
    "Ignorar, pois a CNH ainda está válida",
    "Dirigir à noite com farol alto o tempo todo"
   ],
   "c": 1,
   "e": "Reconhecer as próprias limitações é direção defensiva. Evitar o período mais difícil e procurar avaliação médica protege o condutor e os outros. Farol alto ofusca quem vem no sentido contrário."
  },
  {
   "m": "Direção defensiva",
   "p": "O passageiro de motocicleta, pelo CTB, deve ter:",
   "a": [
    "Mais de 5 anos, se sentado à frente do piloto",
    "Pelo menos 10 anos e condições de se cuidar",
    "Qualquer idade, se estiver usando capacete",
    "Mais de 18 anos, em qualquer situação"
   ],
   "c": 1,
   "e": "Transportar na moto criança menor de 10 anos, ou que não tenha condições de cuidar da própria segurança, é infração gravíssima (art. 244, V)."
  },
  {
   "m": "Direção defensiva",
   "p": "Amortecedores gastos prejudicam a segurança porque:",
   "a": [
    "Tiram a estabilidade e aumentam a distância de frenagem",
    "Apenas deixam o carro mais barulhento",
    "Melhoram a aderência dos pneus em curvas",
    "Aumentam o consumo de água do radiador do motor"
   ],
   "c": 0,
   "e": "Amortecedor ruim deixa a roda 'saltar', perdendo contato com o asfalto. O carro fica instável em curvas e demora mais para parar."
  },
  {
   "m": "Direção defensiva",
   "p": "A visão periférica (lateral) ajuda o condutor a:",
   "a": [
    "Enxergar no escuro sem precisar de farol ligado",
    "Ler as placas que estão muito distantes, lá na frente",
    "Calcular a velocidade do próprio carro sem o painel",
    "Perceber o que se aproxima pelos lados"
   ],
   "c": 3,
   "e": "Mesmo olhando para a frente, a visão lateral capta movimentos nos lados, como uma criança saindo entre carros. Álcool, cansaço e velocidade alta reduzem esse campo de visão."
  },
  {
   "m": "Primeiros socorros",
   "p": "Um motociclista acidentado está consciente e respirando normalmente, com o capacete. O leigo deve:",
   "a": [
    "Manter o capacete e deixar a cabeça imóvel",
    "Pedir que ele mesmo tire o capacete",
    "Retirar o capacete para ele ficar mais confortável",
    "Girar o capacete para ver se há ferimento"
   ],
   "c": 0,
   "e": "Se ele respira, não há motivo para retirar o capacete. A retirada sem técnica pode lesionar a coluna cervical."
  },
  {
   "m": "Primeiros socorros",
   "p": "Além de desligar a ignição, outra medida útil para evitar novos riscos no veículo acidentado é:",
   "a": [
    "Abrir o tanque de combustível para aliviar a pressão",
    "Acionar o freio de mão para que o carro não se mova",
    "Retirar a bateria com o motor ainda funcionando",
    "Deixar o carro engrenado e o motor ligado"
   ],
   "c": 1,
   "e": "Puxar o freio de estacionamento evita que o veículo deslize e atinja vítimas ou socorristas."
  },
  {
   "m": "Primeiros socorros",
   "p": "Para reduzir o risco de incêndio em um veículo acidentado, o socorrista deve:",
   "a": [
    "Desligar a ignição do veículo",
    "Ligar o motor para ventilar o carro",
    "Jogar água no motor quente",
    "Acender a luz interna para enxergar melhor"
   ],
   "c": 0,
   "e": "Desligar a ignição corta a parte elétrica e o funcionamento do motor, diminuindo o risco de faíscas e de fogo."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao pedir socorro, o comunicante deve falar:",
   "a": [
    "Apenas que houve um acidente grave, sem outros detalhes",
    "O mais rápido possível e desligar em seguida",
    "Só depois de retirar todas as vítimas dos veículos",
    "Com calma e clareza, respondendo às perguntas do atendente"
   ],
   "c": 3,
   "e": "Falar com calma evita erros no endereço e nas informações. O atendente faz perguntas para enviar o socorro certo."
  },
  {
   "m": "Meio ambiente",
   "p": "Pneus velhos que não servem mais devem ser:",
   "a": [
    "Entregues na revenda ou em ponto de coleta",
    "Queimados em terreno baldio, longe das casas",
    "Guardados no quintal para servir de enfeite",
    "Jogados em rios ou córregos, longe da cidade"
   ],
   "c": 0,
   "e": "Fabricantes e revendedores devem receber os pneus usados para dar destinação correta (reciclagem ou reaproveitamento). Abandonar ou queimar é proibido."
  },
  {
   "m": "Meio ambiente",
   "p": "O etanol é considerado um combustível renovável porque:",
   "a": [
    "Não libera nenhum gás quando é queimado",
    "É extraído do petróleo, em refinarias",
    "É produzido a partir de plantas, como a cana",
    "É fabricado a partir do gás natural"
   ],
   "c": 2,
   "e": "O etanol vem da cana, que pode ser plantada de novo a cada safra. O petróleo, de onde vêm gasolina e diesel, é fonte que se esgota."
  },
  {
   "m": "Meio ambiente",
   "p": "Uma vantagem ambiental do etanol em relação à gasolina é que:",
   "a": [
    "Pode ser derramado no solo sem nenhum prejuízo",
    "Não emite nenhum tipo de poluente quando é queimado",
    "Parte do CO2 emitido é reabsorvida pela cana ao crescer",
    "Dispensa o uso de catalisador em qualquer veículo"
   ],
   "c": 2,
   "e": "A cana retira CO2 do ar durante o crescimento, compensando parte do que é emitido. Mas o etanol também polui ao queimar e o carro precisa de catalisador."
  },
  {
   "m": "Mecânica básica",
   "p": "A luz-espia vermelha com um ponto de exclamação dentro de um círculo pode indicar:",
   "a": [
    "Combustível no nível da reserva do tanque",
    "Freio de mão puxado ou fluido de freio baixo",
    "Óleo do motor vencido, precisando de troca",
    "Porta-malas aberto ou mal fechado"
   ],
   "c": 1,
   "e": "Se ela continua acesa com o freio de mão solto, o nível do fluido pode estar baixo. Não rode sem verificar."
  },
  {
   "m": "Mecânica básica",
   "p": "A marcha a ré deve ser engatada:",
   "a": [
    "Em qualquer velocidade, desde que se pise na embreagem",
    "Somente com o motor desligado",
    "Com o veículo completamente parado",
    "Com o veículo ainda andando para frente devagar"
   ],
   "c": 2,
   "e": "Engatar a ré com o carro em movimento danifica as engrenagens do câmbio. Pare totalmente antes."
  },
  {
   "m": "Mecânica básica",
   "p": "O pedal do freio está 'esponjoso' (mole) e afundando mais que o normal. A causa provável é:",
   "a": [
    "Pneus calibrados acima da pressão indicada",
    "Óleo do motor recém-trocado e no nível",
    "Filtro de ar entupido e mistura muito rica",
    "Ar no sistema ou falta de fluido de freio"
   ],
   "c": 3,
   "e": "Ar se comprime, ao contrário do fluido; por isso o pedal fica mole. Vazamento ou fluido baixo também causam. Leve à oficina antes de rodar."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 23,
 "q": [
  {
   "m": "Legislação",
   "p": "Na sinalização semafórica para pedestres, a luz VERDE (bonequinho andando) indica:",
   "a": [
    "Que só ciclistas podem passar",
    "Que o pedestre deve esperar",
    "Que o tempo está acabando",
    "Que a travessia é permitida"
   ],
   "c": 3,
   "e": "Verde para o pedestre = pode atravessar. Vermelho fixo = não atravesse. Vermelho piscando = não comece; quem já está na faixa termina."
  },
  {
   "m": "Legislação",
   "p": "Conduzir bicicleta em calçada onde isso não é permitido, ou de forma agressiva, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "Art. 255: é infração média, com remoção da bicicleta, mediante recibo. Ciclista também está sujeito às regras do CTB."
  },
  {
   "m": "Legislação",
   "p": "A velocidade mínima permitida em uma via é:",
   "a": [
    "20 km/h abaixo da máxima",
    "Sempre 30 km/h",
    "Um terço da velocidade máxima",
    "A metade da velocidade máxima da via"
   ],
   "c": 3,
   "e": "Art. 62: a velocidade mínima não pode ser inferior à metade da máxima estabelecida, respeitadas as condições do trânsito e da via."
  },
  {
   "m": "Legislação",
   "p": "A suspensão do direito de dirigir aplicada por atingir o limite de pontos tem duração de:",
   "a": [
    "1 a 5 anos",
    "2 a 8 meses",
    "6 meses a 1 ano",
    "30 a 90 dias"
   ],
   "c": 2,
   "e": "Art. 261, § 1º: suspensão por pontos = 6 meses a 1 ano. Se houver reincidência em 12 meses, de 8 meses a 2 anos."
  },
  {
   "m": "Legislação",
   "p": "Durante a noite, com o veículo em movimento, o condutor deve manter aceso:",
   "a": [
    "O pisca-alerta",
    "Nenhuma luz, se a via for iluminada",
    "Apenas a luz de posição (lanterna)",
    "O farol baixo"
   ],
   "c": 3,
   "e": "Art. 40, I: à noite o farol baixo deve estar aceso, mesmo em via iluminada. Só a lanterna (luz de posição) não basta para circular."
  },
  {
   "m": "Legislação",
   "p": "Esta placa indica:",
   "a": [
    "Pista irregular",
    "Saliência ou lombada",
    "Ponte estreita",
    "Depressão na pista"
   ],
   "c": 1,
   "e": "Losango amarelo com uma elevação desenhada sobre a pista: lombada (saliência) à frente. Reduza a velocidade antes de chegar a ela.",
   "placa": "lombada"
  },
  {
   "m": "Legislação",
   "p": "A placa circular de borda vermelha com a inscrição '10 t' indica:",
   "a": [
    "Distância de 10 km até o pedágio",
    "Proibido parar por mais de 10 minutos",
    "Peso bruto total máximo de 10 toneladas",
    "Velocidade máxima de 10 km/h"
   ],
   "c": 2,
   "e": "O 't' significa toneladas. É a placa de peso bruto total máximo (R-14). Veículos mais pesados que isso não podem passar."
  },
  {
   "m": "Legislação",
   "p": "A pena para o crime de lesão corporal culposa na direção de veículo automotor (art. 303), sem agravantes, é:",
   "a": [
    "Detenção de 6 meses a 2 anos e suspensão ou proibição de dirigir",
    "Detenção de 2 a 4 anos",
    "Apenas multa e advertência por escrito",
    "Reclusão de 5 a 8 anos"
   ],
   "c": 0,
   "e": "Art. 303: detenção de 6 meses a 2 anos e suspensão ou proibição de obter a permissão ou a habilitação para dirigir."
  },
  {
   "m": "Legislação",
   "p": "O valor da multa por dirigir sob a influência de álcool é:",
   "a": [
    "R$ 293,47",
    "R$ 880,41",
    "R$ 1.467,35",
    "R$ 2.934,70"
   ],
   "c": 3,
   "e": "É a multa gravíssima (R$ 293,47) multiplicada por 10. Na reincidência em 12 meses, ela dobra: R$ 5.869,40."
  },
  {
   "m": "Legislação",
   "p": "É circunstância que AGRAVA as penas dos crimes de trânsito (art. 298):",
   "a": [
    "Ter feito revisão recente no veículo",
    "Dirigir veículo de cor escura",
    "Usar veículo sem placas ou com placas falsas",
    "Estar com o tanque de combustível cheio"
   ],
   "c": 2,
   "e": "Art. 298: agravam a pena, entre outras: placas falsas ou ausentes, não ter CNH, CNH de outra categoria, cometer o crime sobre faixa de pedestres e dano potencial a duas ou mais pessoas."
  },
  {
   "m": "Legislação",
   "p": "Em uma ESTRADA (via rural não pavimentada) sem placa, a velocidade máxima é:",
   "a": [
    "30 km/h",
    "40 km/h",
    "60 km/h",
    "80 km/h"
   ],
   "c": 2,
   "e": "Art. 61: nas estradas (vias rurais de terra, não pavimentadas), o limite sem sinalização é 60 km/h para qualquer veículo."
  },
  {
   "m": "Legislação",
   "p": "A linha de retenção é uma faixa branca TRANSVERSAL à pista que indica:",
   "a": [
    "O ponto limite onde o veículo deve parar",
    "O fim de uma faixa exclusiva",
    "O local de ultrapassagem permitida",
    "O início de uma área de estacionamento rotativo"
   ],
   "c": 0,
   "e": "É a linha que atravessa a faixa de rolamento e mostra até onde o veículo pode avançar quando precisa parar. Parar depois dela pode bloquear pedestres."
  },
  {
   "m": "Direção defensiva",
   "p": "Mesmo com o semáforo verde para você, ao chegar a um cruzamento o condutor defensivo:",
   "a": [
    "Olha se ninguém está furando o sinal antes de cruzar",
    "Acelera, pois com o verde a preferência é totalmente sua",
    "Para e espera o próximo verde, por precaução",
    "Buzina continuamente para avisar que vai atravessar"
   ],
   "c": 0,
   "e": "Ter a preferência não protege contra quem fura o sinal vermelho. Olhar para os lados antes de cruzar evita a batida lateral."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao virar à esquerda num cruzamento, um erro comum que causa colisão com motos é:",
   "a": [
    "Usar a seta com antecedência antes de virar",
    "Julgar mal a velocidade da moto que vem de frente",
    "Olhar os retrovisores antes de entrar na outra via",
    "Reduzir a velocidade antes de iniciar a conversão"
   ],
   "c": 1,
   "e": "A moto parece mais distante e lenta do que realmente está, por ser estreita. Na dúvida, espere ela passar."
  },
  {
   "m": "Direção defensiva",
   "p": "Um veículo vem colado na sua traseira na rodovia. A atitude defensiva é:",
   "a": [
    "Dar uma freada rápida para assustá-lo e fazê-lo recuar",
    "Acelerar acima do limite para se afastar dele",
    "Ir para a esquerda e reduzir bastante para ele desistir",
    "Ficar à direita, com mais espaço à frente, e deixá-lo passar"
   ],
   "c": 3,
   "e": "Mais espaço à frente permite frear com suavidade, sem ser atingido. Facilitar a passagem livra você do motorista apressado."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao se aproximar de uma curva, o condutor deve reduzir a velocidade:",
   "a": [
    "Antes de entrar na curva",
    "No meio da curva, quando enxergar a saída",
    "Só na saída da curva, para retomar",
    "Somente se a curva tiver placa de advertência"
   ],
   "c": 0,
   "e": "Freie e reduza na reta, antes da curva. Dentro dela, frear desequilibra o carro e pode causar derrapagem."
  },
  {
   "m": "Direção defensiva",
   "p": "Dirigir sob influência de maconha, cocaína ou outra substância psicoativa que cause dependência é:",
   "a": [
    "Permitido, desde que a pessoa se sinta bem e alerta",
    "Infração gravíssima, como no caso do álcool",
    "Infração leve, por ser uma situação menos comum",
    "Infração apenas se o condutor causar um acidente"
   ],
   "c": 1,
   "e": "O art. 165 do CTB vale para álcool e para 'qualquer outra substância psicoativa que determine dependência'. As penalidades são as mesmas: gravíssima x10 e suspensão por 12 meses."
  },
  {
   "m": "Direção defensiva",
   "p": "Uma boa forma de evitar dirigir com pressa é:",
   "a": [
    "Planejar o trajeto e sair com tempo de sobra",
    "Usar o acostamento quando o trânsito estiver parado",
    "Andar colado no carro da frente",
    "Escolher sempre a faixa da esquerda"
   ],
   "c": 0,
   "e": "Planejar o caminho e sair com antecedência tira a pressão do relógio. Andar pelo acostamento ou colado no outro carro é infração e aumenta o risco."
  },
  {
   "m": "Direção defensiva",
   "p": "São equipamentos obrigatórios para o automóvel, que devem ser conferidos antes de viajar:",
   "a": [
    "Extintor de incêndio, cones e lanterna",
    "Kit de primeiros socorros e corrente para neve",
    "Triângulo de segurança, macaco, chave de roda e estepe",
    "Rádio, GPS e carregador de celular"
   ],
   "c": 2,
   "e": "Para automóveis, o Contran exige, entre outros, triângulo, macaco, chave de roda e estepe. O extintor deixou de ser obrigatório para carros de passeio em 2015."
  },
  {
   "m": "Direção defensiva",
   "p": "O condutor que bebeu costuma sentir-se confiante e corajoso. Na direção, isso é perigoso porque:",
   "a": [
    "Ele passa a olhar mais vezes pelos retrovisores",
    "Ele fica mais atento aos sinais e aos pedestres",
    "Ele dirige devagar demais e atrapalha o trânsito",
    "Ele passa a correr e arriscar mais"
   ],
   "c": 3,
   "e": "O álcool reduz a autocrítica: a pessoa se acha capaz enquanto os reflexos estão piores. Essa falsa segurança leva a excesso de velocidade e manobras arriscadas."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em regra, a vítima de acidente de trânsito só deve ser removida do local pelo leigo quando:",
   "a": [
    "Ela estiver reclamando de muita dor no corpo",
    "Ela mesma pedir para ser levada para casa",
    "Houver risco iminente, como fogo ou explosão",
    "O trânsito estiver lento por causa do acidente"
   ],
   "c": 2,
   "e": "Mover a vítima pode agravar lesões, especialmente na coluna. Só se remove quando ficar no local for mais perigoso, como fogo ou risco de explosão."
  },
  {
   "m": "Primeiros socorros",
   "p": "Entre uma compressão e outra, durante a RCP, o socorrista deve:",
   "a": [
    "Deixar o peito voltar totalmente à posição normal",
    "Verificar o pulso depois de cada compressão",
    "Manter o peito afundado o tempo todo",
    "Retirar as mãos e bater palmas para marcar o ritmo"
   ],
   "c": 0,
   "e": "O retorno completo do tórax permite que o coração se encha de sangue de novo. Não se apoie no peito entre as compressões."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em um adulto, cada compressão torácica deve afundar o peito cerca de:",
   "a": [
    "1 centímetro",
    "5 centímetros",
    "15 centímetros",
    "Meio centímetro"
   ],
   "c": 1,
   "e": "A profundidade recomendada no adulto é de pelo menos 5 cm (sem passar de 6 cm). Compressão fraca demais não faz o sangue circular."
  },
  {
   "m": "Primeiros socorros",
   "p": "Na RCP feita por leigo em adulto, as compressões devem ser feitas no ritmo de:",
   "a": [
    "30 a 40 compressões por minuto",
    "60 a 80 compressões por minuto",
    "100 a 120 compressões por minuto",
    "180 a 200 compressões por minuto"
   ],
   "c": 2,
   "e": "O ritmo recomendado é de 100 a 120 compressões por minuto, forte e rápido. Macete: o ritmo da música \"Stayin' Alive\"."
  },
  {
   "m": "Meio ambiente",
   "p": "O óleo diesel S10 recebe esse nome porque:",
   "a": [
    "Só pode ser usado em veículos com até 10 anos",
    "Tem 10% de etanol misturado ao diesel comum",
    "Tem baixo teor de enxofre, o que reduz a poluição",
    "É exclusivo para motores com 10 cilindros"
   ],
   "c": 2,
   "e": "S10 significa no máximo 10 partes por milhão (mg/kg) de enxofre. Menos enxofre significa menos fuligem e menos gases que formam chuva ácida."
  },
  {
   "m": "Meio ambiente",
   "p": "Os limites de emissão do Proconve devem ser atendidos principalmente:",
   "a": [
    "Apenas pelos postos que vendem combustível",
    "Pelos fabricantes, nos veículos novos",
    "Pelos pedestres que circulam nas calçadas",
    "Somente pelos donos de motos antigas"
   ],
   "c": 1,
   "e": "O Proconve exige que os modelos novos, nacionais ou importados, saiam de fábrica dentro dos limites de emissão. Por isso os carros atuais poluem bem menos."
  },
  {
   "m": "Meio ambiente",
   "p": "A fumaça preta expelida por veículos movidos a diesel é formada principalmente por:",
   "a": [
    "Material particulado (fuligem)",
    "Gás oxigênio que sobrou da queima",
    "Vapor de água vindo do radiador",
    "Gás nitrogênio puro e inofensivo"
   ],
   "c": 0,
   "e": "A fumaça preta é fuligem (material particulado) da queima incompleta. Essas partículas finas entram nos pulmões e causam doenças respiratórias."
  },
  {
   "m": "Mecânica básica",
   "p": "A troca da correia dentada deve ser feita:",
   "a": [
    "Somente quando ela arrebentar ou fizer barulho",
    "Quando a luz da bateria acender no painel",
    "A cada troca de óleo, junto com o filtro de ar",
    "No prazo ou quilometragem indicados pelo fabricante"
   ],
   "c": 3,
   "e": "Ela não dá sinais claros de desgaste. Esperar arrebentar é perigoso e caro; siga o manual do proprietário."
  },
  {
   "m": "Mecânica básica",
   "p": "O rodízio dos pneus tem como objetivo:",
   "a": [
    "Uniformizar o desgaste entre os pneus",
    "Dispensar o alinhamento e o balanceamento",
    "Reduzir o ruído do motor em alta rotação",
    "Aumentar a pressão de todos os pneus"
   ],
   "c": 0,
   "e": "Pneus dianteiros e traseiros gastam de forma diferente. Trocá-los de posição na periodicidade do manual equilibra o desgaste."
  },
  {
   "m": "Mecânica básica",
   "p": "No sistema de arrefecimento, a válvula termostática serve para:",
   "a": [
    "Medir o nível de óleo do motor e avisar no painel",
    "Liberar o líquido para o radiador conforme a temperatura",
    "Aumentar a pressão do líquido quando o motor está frio",
    "Ligar a ventoinha sempre que o carro passar de 80 km/h"
   ],
   "c": 1,
   "e": "Com o motor frio ela fica fechada para ele aquecer rápido; quando esquenta, abre e manda o líquido ao radiador. Se travar fechada, o motor superaquece."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 24,
 "q": [
  {
   "m": "Legislação",
   "p": "Veículos de utilidade pública (ex.: conserto da rede elétrica), quando em atendimento na via, usam luz intermitente na cor:",
   "a": [
    "Azul",
    "Verde",
    "Amarelo-âmbar",
    "Vermelha"
   ],
   "c": 2,
   "e": "Art. 29, VIII: veículos de utilidade pública usam luz amarelo-âmbar intermitente e têm livre parada e estacionamento no local do serviço."
  },
  {
   "m": "Legislação",
   "p": "A ordem correta de prevalência da sinalização, da mais forte para a mais fraca, é:",
   "a": [
    "Placas, semáforo, agente, normas gerais",
    "Semáforo, agente, placas, normas gerais",
    "Normas gerais, placas, semáforo, agente",
    "Agente, semáforo, demais sinais, normas gerais"
   ],
   "c": 3,
   "e": "Art. 89 do CTB: ordens do agente > semáforo > demais sinais (placas e marcas) > regras gerais de circulação."
  },
  {
   "m": "Legislação",
   "p": "Transitar em velocidade superior à máxima permitida em MAIS de 50% é infração:",
   "a": [
    "Média, multa x5 e advertência",
    "Grave, multa x2 e retenção do veículo",
    "Gravíssima, multa x3 e suspensão do direito de dirigir",
    "Gravíssima, multa simples e remoção"
   ],
   "c": 2,
   "e": "Art. 218, III: gravíssima, multa x3 (R$ 880,41), suspensão do direito de dirigir e recolhimento do documento de habilitação."
  },
  {
   "m": "Legislação",
   "p": "Na primeira habilitação, a Permissão para Dirigir pode ser obtida nas categorias:",
   "a": [
    "A e/ou B",
    "Apenas D",
    "C, D e E",
    "Qualquer uma, inclusive a E"
   ],
   "c": 0,
   "e": "A primeira habilitação é sempre na A, na B ou em ambas. As categorias C, D e E exigem tempo prévio de habilitação em categoria anterior."
  },
  {
   "m": "Legislação",
   "p": "Conduzir motocicleta fazendo malabarismo ou equilibrando-se apenas em uma roda é infração:",
   "a": [
    "Leve, com advertência",
    "Média, com multa simples",
    "Grave, com retenção do veículo",
    "Gravíssima, com suspensão do direito de dirigir"
   ],
   "c": 3,
   "e": "Art. 244, III: o famoso 'grau' na moto é gravíssima, com suspensão do direito de dirigir."
  },
  {
   "m": "Legislação",
   "p": "Para entrar à direita, o condutor deve:",
   "a": [
    "Posicionar-se no centro da pista",
    "Aproximar-se do bordo esquerdo",
    "Aproximar-se o máximo possível do bordo direito da pista",
    "Abrir a curva invadindo a contramão"
   ],
   "c": 2,
   "e": "Art. 38, I: para virar à direita, encoste o máximo possível no bordo direito e faça a curva no menor espaço possível."
  },
  {
   "m": "Legislação",
   "p": "No centro da pista há uma linha amarela dupla: contínua do seu lado e tracejada do lado oposto. Você:",
   "a": [
    "Não pode ultrapassar e o outro sentido também não",
    "Pode ultrapassar só durante o dia",
    "Pode ultrapassar, pois um dos lados é tracejado",
    "Não pode ultrapassar; quem vem no sentido oposto pode"
   ],
   "c": 3,
   "e": "Na linha dupla mista vale a linha mais próxima de você. Do seu lado é contínua: proibido ultrapassar. Do lado de quem vem, tracejada: a ultrapassagem é permitida para eles."
  },
  {
   "m": "Legislação",
   "p": "Para o condutor que exerce atividade remunerada (EAR na CNH), a suspensão por pontos ocorre ao atingir, em 12 meses:",
   "a": [
    "20 pontos, com ou sem gravíssimas",
    "30 pontos, se tiver uma gravíssima",
    "40 pontos, com ou sem gravíssimas",
    "60 pontos, com ou sem gravíssimas"
   ],
   "c": 2,
   "e": "Lei 14.071/2020: para o motorista profissional (EAR) o limite é sempre 40 pontos. Ao chegar a 30 pontos ele pode fazer um curso preventivo de reciclagem."
  },
  {
   "m": "Legislação",
   "p": "O veículo retido porque o motorista estava alcoolizado pode ser liberado:",
   "a": [
    "A qualquer passageiro maior de 18 anos",
    "Somente após 30 dias no pátio",
    "Ao próprio motorista após 1 hora",
    "A outro condutor habilitado que esteja em condições de dirigir"
   ],
   "c": 3,
   "e": "Art. 270, § 4º: o veículo é entregue a condutor habilitado e apto. Se não houver, ele é removido ao depósito."
  },
  {
   "m": "Legislação",
   "p": "Após concluir a ultrapassagem, o condutor deve:",
   "a": [
    "Voltar imediatamente, mesmo fechando o outro veículo",
    "Frear para obrigar o outro a reduzir",
    "Sinalizar e voltar à faixa de origem sem atrapalhar quem foi ultrapassado",
    "Permanecer na faixa da esquerda até o próximo retorno"
   ],
   "c": 2,
   "e": "Art. 29, XI, c: depois de ultrapassar, ligue a seta, retome a faixa de origem e tome cuidado para não pôr em perigo nem obstruir quem ficou para trás."
  },
  {
   "m": "Legislação",
   "p": "Ao ver esta placa, a atitude mais correta do condutor é:",
   "a": [
    "Acelerar para passar antes de o sinal fechar",
    "Ligar o pisca-alerta até passar pelo semáforo",
    "Redobrar a atenção e preparar-se para parar",
    "Parar imediatamente, mesmo sem ver o semáforo"
   ],
   "c": 2,
   "e": "Placa de advertência avisa sobre uma situação à frente. Aqui, o semáforo pode estar fechado ou mudando: reduza e fique pronto para parar.",
   "placa": "semaforo_frente"
  },
  {
   "m": "Legislação",
   "p": "Faixa de rolamento com a inscrição 'ÔNIBUS' pintada no pavimento indica:",
   "a": [
    "Faixa exclusiva para ônibus",
    "Faixa onde os ônibus devem reduzir",
    "Local de estacionamento de ônibus",
    "Ponto final de ônibus"
   ],
   "c": 0,
   "e": "A inscrição indica faixa exclusiva (ou preferencial) do transporte coletivo. Carros comuns não devem circular nela, salvo nas situações sinalizadas, como para virar."
  },
  {
   "m": "Direção defensiva",
   "p": "Se a velocidade do veículo dobra, a distância de frenagem:",
   "a": [
    "Também dobra, na mesma proporção da velocidade",
    "Fica cerca de quatro vezes maior",
    "Continua igual, pois depende só dos freios",
    "Cai pela metade, já que o motor ajuda a frear"
   ],
   "c": 1,
   "e": "A distância de frenagem cresce com o quadrado da velocidade: o dobro da velocidade dá cerca de quatro vezes mais distância para parar. Pegadinha comum: não é só o dobro."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao abrir a porta do carro estacionado na rua, para evitar acidente com ciclistas e motociclistas, você deve:",
   "a": [
    "Abrir só um pouco a porta e sair espremido pela fresta",
    "Olhar espelho e por cima do ombro antes de abrir",
    "Abrir de uma vez, para sair rápido e não atrapalhar",
    "Buzinar antes de abrir, para avisar quem vem atrás"
   ],
   "c": 1,
   "e": "Porta aberta sem olhar é causa comum de queda de ciclistas. O CTB (art. 49) manda abrir a porta só com segurança, sempre olhando antes."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao dirigir em estrada de serra com curvas sinuosas, o condutor deve:",
   "a": [
    "Descer em ponto morto para poupar o motor",
    "Ficar na sua faixa e reduzir antes das curvas",
    "Usar o centro da pista para ter mais espaço",
    "Ultrapassar nas curvas quando estiver com pressa"
   ],
   "c": 1,
   "e": "Serra combina curvas sem visibilidade, veículos pesados e descidas. Fique na sua faixa, reduza antes das curvas e use o freio motor."
  },
  {
   "m": "Direção defensiva",
   "p": "À noite, em via sem iluminação e sem outros veículos por perto, o condutor:",
   "a": [
    "Deve usar o farol alto, baixando ao cruzar ou seguir alguém",
    "Deve manter o pisca-alerta ligado o tempo todo",
    "Deve usar apenas as luzes de posição (lanternas)",
    "Deve apagar os faróis para não atrair insetos"
   ],
   "c": 0,
   "e": "Art. 40, II do CTB: luz alta só em vias não iluminadas e nunca ao cruzar ou seguir outro veículo, para não ofuscar."
  },
  {
   "m": "Direção defensiva",
   "p": "O pisca-alerta deve ser usado:",
   "a": [
    "Em imobilizações ou situações de emergência",
    "Durante a chuva forte, em movimento, sempre",
    "Para estacionar em fila dupla",
    "Para agradecer a outro motorista"
   ],
   "c": 0,
   "e": "O CTB (art. 40, V) só permite o pisca-alerta em imobilizações ou situações de emergência, além de casos regulamentados. Usá-lo à toa confunde os outros motoristas."
  },
  {
   "m": "Direção defensiva",
   "p": "Para ser mais facilmente visto pelos outros motoristas, o motociclista deve:",
   "a": [
    "Usar farol aceso e roupas claras",
    "Usar roupas escuras à noite para não refletir luz",
    "Andar sempre no ponto cego dos carros, protegido",
    "Desligar o farol durante o dia para não ofuscar"
   ],
   "c": 0,
   "e": "A moto é pequena e some no trânsito. O farol aceso (obrigatório para motos de dia e de noite) e roupas claras ou refletivas ajudam os outros a percebê-la."
  },
  {
   "m": "Direção defensiva",
   "p": "A manutenção preventiva faz parte da direção defensiva porque:",
   "a": [
    "Substitui a atenção do motorista ao volante",
    "Dispensa o uso do cinto de segurança na cidade",
    "Permite andar um pouco acima da velocidade",
    "Reduz o risco de falhas que causam acidentes"
   ],
   "c": 3,
   "e": "Freio gasto, pneu careca ou luz queimada podem causar acidente mesmo com um motorista atento. Um veículo bem cuidado é uma das condições para dirigir com segurança."
  },
  {
   "m": "Direção defensiva",
   "p": "O álcool, mesmo em pequena quantidade, age no organismo do condutor como:",
   "a": [
    "Substância sem efeito em quem está acostumado a beber",
    "Estimulante, que deixa o motorista mais atento e rápido",
    "Depressor do sistema nervoso, que deixa os reflexos lentos",
    "Calmante leve que melhora a concentração na via"
   ],
   "c": 2,
   "e": "O álcool é depressor do sistema nervoso central: deixa reflexos e decisões mais lentos, mesmo que a pessoa se sinta 'animada'. Quem está acostumado a beber sente menos, mas o efeito no reflexo existe do mesmo jeito."
  },
  {
   "m": "Primeiros socorros",
   "p": "Para saber se uma vítima inconsciente está respirando, o leigo deve:",
   "a": [
    "Apertar o nariz dela com força para ver se reage",
    "Observar se o peito sobe e desce por alguns segundos",
    "Levantá-la e colocá-la sentada encostada no carro",
    "Colocar um espelho na frente dos olhos dela"
   ],
   "c": 1,
   "e": "Olhe o tórax: se ele sobe e desce, há respiração. A observação deve durar no máximo cerca de 10 segundos."
  },
  {
   "m": "Primeiros socorros",
   "p": "Por que não se deve dar água ou alimentos a uma vítima de acidente?",
   "a": [
    "Ela pode vomitar e se engasgar, ou precisar de cirurgia",
    "Porque só a polícia pode autorizar",
    "Porque a vítima deve sentir sede para ficar acordada",
    "Porque a água pode estar contaminada"
   ],
   "c": 0,
   "e": "Vítima de trauma pode ter lesões internas e precisar de cirurgia com estômago vazio. Além disso, pode vomitar e aspirar para os pulmões."
  },
  {
   "m": "Primeiros socorros",
   "p": "O torniquete, em primeiros socorros feitos por leigos, deve ser:",
   "a": [
    "A primeira medida em qualquer sangramento de braço ou perna",
    "Evitado, sendo usado só em último caso por quem sabe aplicar",
    "Feito com arame ou fio fino bem apertado sobre a pele",
    "Afrouxado e apertado de novo a cada minuto, sem parar"
   ],
   "c": 1,
   "e": "Para o leigo, a primeira medida é a compressão direta. O torniquete fica reservado ao sangramento grave de braço ou perna que não para com a compressão, aplicado por quem sabe usar."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma vítima está deitada de costas, consciente, respirando, sem riscos no local. O socorrista deve:",
   "a": [
    "Virá-la de bruços para ela respirar melhor",
    "Colocar um travesseiro alto sob a cabeça dela para ficar confortável",
    "Sentá-la no chão encostada no próprio carro",
    "Mantê-la na posição em que está até o socorro chegar"
   ],
   "c": 3,
   "e": "Sem risco no local e com a vítima respirando, o melhor é não mexer. Elevar a cabeça ou virar o corpo pode agravar lesões na coluna."
  },
  {
   "m": "Meio ambiente",
   "p": "Estacionar em vaga reservada a idosos ou pessoas com deficiência sem a devida credencial é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "É gravíssima, com remoção do veículo (art. 181, XX). Essas vagas ficam mais perto dos acessos porque essas pessoas têm mais dificuldade de locomoção."
  },
  {
   "m": "Meio ambiente",
   "p": "As baterias automotivas são perigosas ao meio ambiente porque contêm:",
   "a": [
    "Apenas plástico reciclável",
    "Borracha natural",
    "Chumbo e ácido",
    "Água destilada pura"
   ],
   "c": 2,
   "e": "O chumbo é um metal pesado tóxico e o ácido sulfúrico é corrosivo. Descartados de forma errada, contaminam solo e água."
  },
  {
   "m": "Meio ambiente",
   "p": "Os óxidos de nitrogênio (NOx) lançados pelos veículos contribuem para:",
   "a": [
    "O aumento da potência e do torque do motor",
    "A chuva ácida e problemas respiratórios",
    "A conservação da borracha dos pneus",
    "A purificação do ar nas grandes cidades"
   ],
   "c": 1,
   "e": "Os NOx irritam as vias respiratórias e, misturados à umidade do ar, ajudam a formar a chuva ácida."
  },
  {
   "m": "Mecânica básica",
   "p": "Após trocar ou consertar um pneu, é recomendável fazer:",
   "a": [
    "A troca do óleo do motor",
    "O balanceamento da roda",
    "A troca das velas",
    "A sangria dos freios"
   ],
   "c": 1,
   "e": "Mexer no pneu altera a distribuição de peso da roda. O balanceamento evita vibrações e desgaste irregular."
  },
  {
   "m": "Mecânica básica",
   "p": "A ventoinha (eletroventilador) do radiador é mais importante quando o veículo está:",
   "a": [
    "Parado no trânsito ou em baixa velocidade",
    "Descendo uma serra longa em marcha reduzida",
    "Em alta velocidade, com muito vento na estrada",
    "Com o motor desligado e completamente frio"
   ],
   "c": 0,
   "e": "Em velocidade o vento passa pelo radiador e resfria. Parado no trânsito não há vento, e a ventoinha força o ar a passar."
  },
  {
   "m": "Mecânica básica",
   "p": "Pode causar superaquecimento do motor:",
   "a": [
    "Ventoinha do radiador que não liga",
    "Bateria nova instalada",
    "Pneus com pressão acima da indicada",
    "Filtro de ar recém-trocado"
   ],
   "c": 0,
   "e": "Sem a ventoinha, o radiador não troca calor no trânsito parado. Falta de líquido, válvula termostática travada e correia da bomba d'água rompida também causam."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 25,
 "q": [
  {
   "m": "Legislação",
   "p": "O agente estende os braços horizontalmente, com a palma da mão para a frente. Esse gesto é ordem de parada para:",
   "a": [
    "Os que seguem na direção apontada pelos braços",
    "Os que vêm de direções que cortam a dos braços",
    "Somente pedestres",
    "Somente motocicletas"
   ],
   "c": 1,
   "e": "Com os braços abertos na horizontal, param os veículos que cruzam a linha formada por eles (que vêm de frente ou de costas para o agente). Quem anda na direção dos braços pode seguir."
  },
  {
   "m": "Legislação",
   "p": "Em um cruzamento sem semáforo, a regra geral manda dar preferência a quem vem da direita, mas há uma placa de PARE para quem vem da direita. Nesse caso:",
   "a": [
    "A regra geral prevalece: quem vem da direita passa primeiro",
    "Passa primeiro quem chegar antes",
    "A placa prevalece: quem tem o PARE deve parar e ceder a vez",
    "Ambos devem parar e esperar"
   ],
   "c": 2,
   "e": "A sinalização prevalece sobre as normas gerais de circulação (art. 89). A regra da direita só vale em cruzamento não sinalizado."
  },
  {
   "m": "Legislação",
   "p": "Em um trecho com esta placa, um motorista para só para um passageiro descer. Ele:",
   "a": [
    "Só cometeu infração se desligou o motor",
    "Agiu corretamente, pois não estacionou",
    "Agiu corretamente se ligou o pisca-alerta",
    "Cometeu infração, pois ali é proibido até parar"
   ],
   "c": 3,
   "e": "A R-6c proíbe parar e estacionar. Nem a parada rápida para embarque ou desembarque é permitida. O pisca-alerta não libera a parada.",
   "placa": "proibido_parar_estacionar"
  },
  {
   "m": "Legislação",
   "p": "Ao substituir a prisão por pena restritiva de direitos em crimes de trânsito, o juiz pode determinar:",
   "a": [
    "Mudança obrigatória de cidade",
    "Pagamento antecipado de pedágios",
    "Doação do veículo ao Estado",
    "Trabalho em equipes de resgate, bombeiros ou pronto-socorro"
   ],
   "c": 3,
   "e": "Art. 312-A: a prestação de serviços à comunidade será, por exemplo, em equipes de resgate, corpo de bombeiros, pronto-socorros ou clínicas de recuperação de acidentados."
  },
  {
   "m": "Legislação",
   "p": "Em via urbana sem ciclovia, ciclofaixa ou acostamento, a bicicleta deve circular:",
   "a": [
    "Nos bordos da pista, no mesmo sentido dos veículos",
    "Na contramão, para ver os carros",
    "No centro da faixa da esquerda",
    "Na calçada, sempre"
   ],
   "c": 0,
   "e": "Art. 58: sem ciclovia, ciclofaixa ou acostamento, a bicicleta circula nos bordos da pista, no mesmo sentido dos veículos e com preferência sobre os automotores."
  },
  {
   "m": "Legislação",
   "p": "A ordem correta das etapas de defesa contra uma multa é:",
   "a": [
    "Recurso ao Cetran, recurso à JARI, defesa prévia",
    "Defesa prévia, recurso à JARI, recurso ao Cetran",
    "Recurso à JARI, recurso ao Cetran, defesa prévia",
    "Recurso ao Cetran, defesa prévia, recurso à JARI"
   ],
   "c": 1,
   "e": "Primeiro a defesa prévia (da autuação). Aplicada a multa, recurso em 1ª instância à JARI. Se negado, recurso em 2ª instância, em regra ao Cetran (no DF, Contrandife)."
  },
  {
   "m": "Legislação",
   "p": "A penalidade de advertência por escrito deve ser aplicada no lugar da multa quando a infração for:",
   "a": [
    "Grave, se for a primeira do condutor",
    "De qualquer natureza, a pedido do condutor",
    "Leve ou média, sem outra infração nos últimos 12 meses",
    "Gravíssima, se não houver acidente"
   ],
   "c": 2,
   "e": "Art. 267 (Lei 14.071/2020): infração leve ou média, passível só de multa, e sem nenhuma outra infração nos últimos 12 meses, recebe advertência por escrito."
  },
  {
   "m": "Legislação",
   "p": "A circulação de bicicletas na calçada é permitida:",
   "a": [
    "Somente onde for autorizada e sinalizada pelo órgão de trânsito",
    "Sempre que a rua estiver movimentada",
    "Em nenhuma hipótese",
    "Livremente, desde que em baixa velocidade"
   ],
   "c": 0,
   "e": "Art. 59: desde que autorizado e devidamente sinalizado pelo órgão com circunscrição sobre a via, a bicicleta pode circular nos passeios."
  },
  {
   "m": "Legislação",
   "p": "Nas vias urbanas, a operação de retorno deve ser feita:",
   "a": [
    "Em locais sinalizados ou apropriados, que ofereçam segurança",
    "Somente em rotatórias",
    "Somente em cruzamentos com semáforo",
    "Em qualquer ponto, desde que sinalize"
   ],
   "c": 0,
   "e": "Art. 39: o retorno deve ser feito nos locais determinados pela sinalização, em locais apropriados ou onde houver condições de segurança e fluidez."
  },
  {
   "m": "Legislação",
   "p": "Afixar publicidade, cartazes ou propaganda sobre placas ou semáforos é:",
   "a": [
    "Permitido com autorização da prefeitura para qualquer placa",
    "Proibido, pois prejudica a visibilidade e a função da sinalização",
    "Permitido, se a propaganda for pequena",
    "Permitido em vias locais"
   ],
   "c": 1,
   "e": "O art. 82 do CTB proíbe afixar sobre a sinalização qualquer legenda ou símbolo que não se relacione com sua mensagem. A placa precisa ser vista com clareza."
  },
  {
   "m": "Legislação",
   "p": "Ao se aproximar de um ônibus parado embarcando passageiros, o condutor que vai ultrapassá-lo deve:",
   "a": [
    "Reduzir a velocidade e ter atenção redobrada com pedestres",
    "Buzinar e passar rapidamente",
    "Acelerar para passar antes de ele sair",
    "Ultrapassar pela direita"
   ],
   "c": 0,
   "e": "Art. 31: ao ultrapassar coletivo parado para embarque ou desembarque, reduza a velocidade e redobre a atenção, pois pedestres podem surgir na frente dele."
  },
  {
   "m": "Legislação",
   "p": "A pena prevista para o crime de conduzir veículo com capacidade psicomotora alterada por álcool (art. 306) é:",
   "a": [
    "Detenção de 1 a 3 meses, sem multa",
    "Detenção de 6 meses a 3 anos, multa e suspensão",
    "Apenas advertência por escrito",
    "Reclusão de 10 a 20 anos"
   ],
   "c": 1,
   "e": "Art. 306: detenção de 6 meses a 3 anos, multa e suspensão ou proibição de obter a permissão ou a habilitação para dirigir."
  },
  {
   "m": "Direção defensiva",
   "p": "Os retrovisores externos estão bem regulados quando:",
   "a": [
    "Mostram a faixa ao lado e só uma ponta do carro",
    "Mostram o céu e a pista bem ao fundo",
    "Ficam recolhidos para não bater em outros veículos",
    "Mostram principalmente a lateral do próprio carro"
   ],
   "c": 0,
   "e": "Uma pontinha da lateral do carro serve de referência; o resto do espelho deve mostrar a faixa ao lado, reduzindo o ponto cego."
  },
  {
   "m": "Direção defensiva",
   "p": "Se o carro morrer em cima dos trilhos e um trem estiver chegando, o condutor deve:",
   "a": [
    "Ficar dentro do carro com o cinto bem afivelado",
    "Tentar dar partida várias vezes até o carro pegar",
    "Sair com todos do carro e se afastar dos trilhos",
    "Empurrar o carro para fora com os passageiros dentro"
   ],
   "c": 2,
   "e": "A vida vem antes do carro. Retire todos e afaste-se. Com o trem longe, tente empurrar ou peça ajuda; nunca fique dentro."
  },
  {
   "m": "Direção defensiva",
   "p": "O condutor defensivo sabe que, entre os usuários da via, os mais vulneráveis são:",
   "a": [
    "Motoristas de ônibus e de vans",
    "Pedestres, ciclistas e motociclistas",
    "Passageiros de carros grandes",
    "Motoristas de caminhão e de carreta"
   ],
   "c": 1,
   "e": "O CTB (art. 29, §2º) diz que os veículos maiores são responsáveis pela segurança dos menores e todos pela dos pedestres."
  },
  {
   "m": "Direção defensiva",
   "p": "É proibido ultrapassar:",
   "a": [
    "Em reta com faixa tracejada e boa visibilidade",
    "Um ciclista, guardando 1,5 m de distância lateral",
    "Em curvas e aclives sem visibilidade suficiente",
    "Em rodovia de pista dupla, pela faixa da esquerda"
   ],
   "c": 2,
   "e": "Art. 32 do CTB: não se ultrapassa em curvas, aclives sem visibilidade, passagens de nível, pontes, viadutos e travessias de pedestres, salvo sinalização permitindo."
  },
  {
   "m": "Direção defensiva",
   "p": "Para proteger de verdade, o capacete do motociclista deve estar:",
   "a": [
    "Preso no braço, para usar só em rodovias",
    "Bem afivelado, com a cinta presa sob o queixo",
    "Na cabeça, sem viseira ou óculos",
    "Na cabeça, com a jugular (cinta do queixo) solta"
   ],
   "c": 1,
   "e": "Capacete sem a cinta afivelada sai da cabeça no impacto. Ele deve estar ajustado, com a jugular presa, e usado com viseira ou óculos de proteção."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao sair de casa muito nervoso após uma discussão, o condutor deve:",
   "a": [
    "Dirigir mais rápido para descarregar a raiva",
    "Seguir normalmente, pois emoção não interfere",
    "Usar a buzina com frequência para aliviar a tensão",
    "Esperar se acalmar antes de dirigir"
   ],
   "c": 3,
   "e": "Raiva e nervosismo tiram a atenção do trânsito e levam a decisões impulsivas. O ideal é esperar se acalmar antes de assumir o volante."
  },
  {
   "m": "Direção defensiva",
   "p": "Em relação ao cinto de segurança, o airbag:",
   "a": [
    "Complementa o cinto, mas não o substitui",
    "Funciona melhor quando o ocupante está sem cinto",
    "Dispensa o uso do cinto nos bancos da frente",
    "Só funciona se o cinto estiver solto"
   ],
   "c": 0,
   "e": "O airbag é um sistema suplementar: foi feito para funcionar junto com o cinto. Sem cinto, o ocupante pode bater no airbag ainda inflando e se ferir gravemente."
  },
  {
   "m": "Direção defensiva",
   "p": "Em uma estrada sem calçada nem acostamento adequado, o pedestre deve caminhar:",
   "a": [
    "No bordo, em fila única, contra o sentido dos carros",
    "No meio da pista, para ser visto pelos motoristas",
    "Em grupo, lado a lado, para chamar mais atenção",
    "No bordo direito, no mesmo sentido dos carros"
   ],
   "c": 0,
   "e": "Andando de frente para os carros (art. 68, §3º), o pedestre vê o veículo que se aproxima e consegue sair do caminho. Em fila única ocupa menos espaço da pista."
  },
  {
   "m": "Primeiros socorros",
   "p": "Para verificar se a vítima está consciente, o socorrista leigo deve:",
   "a": [
    "Chamá-la em voz alta e tocar levemente em seus ombros",
    "Sacudi-la com força, segurando firme pela cabeça e pelo pescoço",
    "Jogar água fria no rosto dela para ver se reage",
    "Dar tapas no rosto dela até que acorde"
   ],
   "c": 0,
   "e": "O correto é chamar alto e tocar os ombros com cuidado. Sacudir ou mexer a cabeça pode agravar uma lesão na coluna."
  },
  {
   "m": "Primeiros socorros",
   "p": "Quando o veículo enguiça ou se acidenta na via, o triângulo de sinalização deve ser colocado a, no mínimo:",
   "a": [
    "1 metro ao lado do veículo",
    "5 metros atrás do veículo",
    "10 metros à frente do veículo",
    "30 metros atrás do veículo"
   ],
   "c": 3,
   "e": "A norma do Contran prevê o triângulo a pelo menos 30 metros atrás do veículo. Em vias rápidas, use a regra dos passos para afastá-lo ainda mais."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em um acidente em rodovia federal, o número da Polícia Rodoviária Federal é:",
   "a": [
    "190",
    "191",
    "193",
    "199"
   ],
   "c": 1,
   "e": "191 = Polícia Rodoviária Federal. Macete: 190 é a PM (cidade), 191 é a PRF (rodovias federais)."
  },
  {
   "m": "Primeiros socorros",
   "p": "Dor no pescoço, formigamento ou falta de movimento nos braços e pernas após um acidente podem indicar:",
   "a": [
    "Cansaço comum após o susto",
    "Fome por estar há horas sem comer",
    "Lesão na coluna",
    "Apenas uma câimbra"
   ],
   "c": 2,
   "e": "Esses sinais sugerem lesão na coluna. A vítima não deve ser movimentada e o socorro deve ser avisado sobre isso."
  },
  {
   "m": "Meio ambiente",
   "p": "Conduzir o veículo com descarga livre ou silenciador do motor defeituoso, deficiente ou inoperante é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "É infração grave, com retenção do veículo para regularização (art. 230, XI, do CTB). Escapamento aberto causa poluição sonora."
  },
  {
   "m": "Meio ambiente",
   "p": "Arrancar bruscamente ou 'cantar pneu' para se exibir na via pública é:",
   "a": [
    "Infração leve",
    "Infração apenas se houver acidente",
    "Permitido fora do horário comercial",
    "Infração gravíssima, com multa multiplicada"
   ],
   "c": 3,
   "e": "Exibir manobra perigosa, arrancada brusca ou derrapagem é gravíssima com multa multiplicada por 10 (art. 175). Além do risco, gera ruído e desperdício."
  },
  {
   "m": "Meio ambiente",
   "p": "Parar o veículo sobre a faixa de pedestres na mudança do sinal luminoso é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "É infração média (art. 183 do CTB). O carro sobre a faixa obriga o pedestre a desviar pelo meio dos veículos."
  },
  {
   "m": "Mecânica básica",
   "p": "Se a correia que aciona o alternador arrebentar, normalmente acende no painel a luz:",
   "a": [
    "Do airbag",
    "Da bateria",
    "Do farol alto",
    "Do ABS"
   ],
   "c": 1,
   "e": "Sem correia o alternador para de gerar energia e a luz da bateria acende. Em muitos carros essa correia também move a bomba d'água."
  },
  {
   "m": "Mecânica básica",
   "p": "A luz-espia em forma de bateria acendeu com o motor ligado. Isso indica, principalmente:",
   "a": [
    "Óleo do motor vencido e precisando de troca",
    "Pneus com pressão abaixo da recomendada",
    "Bateria carregada demais pelo alternador",
    "Falha no sistema de carga (alternador ou correia)"
   ],
   "c": 3,
   "e": "Com o motor ligado, essa luz avisa que a bateria não está recebendo carga. O carro roda até a bateria esgotar e então apaga."
  },
  {
   "m": "Mecânica básica",
   "p": "No sistema de freio hidráulico, o fluido de freio tem a função de:",
   "a": [
    "Resfriar o radiador e a bomba d'água",
    "Limpar as pastilhas e os discos de freio",
    "Transmitir a força do pedal até as rodas",
    "Lubrificar as peças internas do motor"
   ],
   "c": 2,
   "e": "Ao pisar no pedal, o cilindro mestre empurra o fluido pelas tubulações até as pinças e cilindros de roda, que acionam o freio."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 26,
 "q": [
  {
   "m": "Legislação",
   "p": "Transitar na contramão em via sinalizada como de sentido único é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 186, II: gravíssima. Já na contramão de via de mão dupla (por exemplo, invadindo a outra faixa) a infração é grave (art. 186, I)."
  },
  {
   "m": "Legislação",
   "p": "Ao trafegar e ver no pavimento um triângulo branco com a ponta voltada para você, antes de um cruzamento, ele indica:",
   "a": [
    "Pare obrigatório",
    "Início de faixa exclusiva",
    "Lombada à frente",
    "Dê a preferência"
   ],
   "c": 3,
   "e": "O triângulo pintado no chão é o símbolo 'Dê a preferência', que reforça a placa R-2. Quem vem pela outra via tem prioridade."
  },
  {
   "m": "Legislação",
   "p": "Dois silvos breves do apito do agente de trânsito indicam:",
   "a": [
    "Encoste à direita para fiscalização",
    "Siga",
    "Pare",
    "Diminua a marcha"
   ],
   "c": 2,
   "e": "Dois toques curtos = parada obrigatória. Macete: 1 breve siga, 2 breves pare, 1 longo diminua."
  },
  {
   "m": "Legislação",
   "p": "São obrigatórios para conduzir motocicleta:",
   "a": [
    "Capacete para condutor e passageiro, retrovisores e farol",
    "Colete refletivo e luvas",
    "Baú e para-brisa",
    "Protetor de motor e farol de milha"
   ],
   "c": 0,
   "e": "Capacete (condutor e passageiro), espelhos retrovisores dos dois lados, farol, lanterna, setas e buzina são obrigatórios. Baú e colete não, para uso particular."
  },
  {
   "m": "Legislação",
   "p": "Um condutor sopra o bafômetro e o resultado considerado é 0,4 mg/L de ar alveolar. Ele responde:",
   "a": [
    "Apenas pelo crime, sem multa",
    "Por nada, já que não houve acidente",
    "Apenas pela infração administrativa",
    "Pela infração administrativa e pelo crime de embriaguez"
   ],
   "c": 3,
   "e": "0,4 mg/L passa do limite do crime (0,3 mg/L, art. 306). Infração e crime são independentes: ele leva a multa e a suspensão e ainda responde criminalmente."
  },
  {
   "m": "Legislação",
   "p": "Em um cruzamento SEM sinalização entre duas vias urbanas comuns, tem preferência o veículo que:",
   "a": [
    "For de maior porte",
    "Estiver em maior velocidade",
    "Vier pela direita do condutor",
    "Vier pela esquerda do condutor"
   ],
   "c": 2,
   "e": "Art. 29, III, c: em cruzamento não sinalizado, a preferência é de quem vem pela direita. Tamanho e velocidade do veículo não dão preferência."
  },
  {
   "m": "Legislação",
   "p": "Ultrapassar outro veículo pelo acostamento é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 202: ultrapassar pelo acostamento é gravíssima, com multa multiplicada por 5. O acostamento é para paradas de emergência, não para ultrapassar."
  },
  {
   "m": "Legislação",
   "p": "Logo após receber a notificação da AUTUAÇÃO, antes de a penalidade ser aplicada, o proprietário ou condutor pode apresentar:",
   "a": [
    "Defesa prévia (defesa da autuação)",
    "Pedido de cassação da multa ao juiz",
    "Recurso diretamente ao Cetran",
    "Recurso à JARI de outro estado"
   ],
   "c": 0,
   "e": "A defesa prévia é a primeira etapa: questiona o próprio auto (erros, falhas formais). Depois vem a notificação da penalidade, com recurso à JARI e, depois, ao Cetran."
  },
  {
   "m": "Legislação",
   "p": "Esta placa indica:",
   "a": [
    "Proibido virar à direita",
    "Sentido obrigatório à direita",
    "Pista sinuosa à direita",
    "Curva acentuada à direita"
   ],
   "c": 3,
   "e": "Losango amarelo com seta que dobra fortemente para a direita: curva acentuada à direita. Pista sinuosa tem uma seta em zigue-zague.",
   "placa": "curva_dir"
  },
  {
   "m": "Legislação",
   "p": "Um silvo LONGO do apito do agente de trânsito indica:",
   "a": [
    "Trânsito liberado em todas as direções",
    "Diminua a marcha",
    "Siga em frente",
    "Pare imediatamente"
   ],
   "c": 1,
   "e": "O silvo longo pede redução de velocidade. Tom 'esticado' combina com 'devagar'."
  },
  {
   "m": "Legislação",
   "p": "O exame toxicológico periódico é exigido dos condutores das categorias:",
   "a": [
    "A e B",
    "C, D e E",
    "Apenas A",
    "ACC"
   ],
   "c": 1,
   "e": "Os condutores das categorias C, D e E (motoristas de caminhão, ônibus e carretas) devem fazer o exame toxicológico periodicamente."
  },
  {
   "m": "Legislação",
   "p": "Disputar corrida (racha) em via pública é infração gravíssima com multa multiplicada por:",
   "a": [
    "2",
    "3",
    "5",
    "10"
   ],
   "c": 3,
   "e": "Art. 173: gravíssima, multa x10, suspensão do direito de dirigir, recolhimento da CNH e remoção do veículo. Na reincidência em 12 meses, a multa dobra."
  },
  {
   "m": "Direção defensiva",
   "p": "Perto de escolas, no horário de entrada e saída de alunos, o condutor defensivo deve:",
   "a": [
    "Reduzir e redobrar a atenção às crianças",
    "Passar rápido pelo trecho para não atrapalhar o fluxo",
    "Manter a velocidade e confiar que os pais vigiam as crianças",
    "Buzinar para as crianças saírem logo da pista"
   ],
   "c": 0,
   "e": "Crianças são imprevisíveis e pequenas, podendo surgir entre carros parados. Velocidade baixa dá tempo de parar."
  },
  {
   "m": "Direção defensiva",
   "p": "Durante o dia, dirigindo de frente para o sol baixo, o condutor deve:",
   "a": [
    "Usar o quebra-sol, óculos escuros e reduzir",
    "Acelerar para sair logo do trecho com sol de frente",
    "Fechar um olho para diminuir o ofuscamento",
    "Seguir colado no carro da frente para fazer sombra"
   ],
   "c": 0,
   "e": "O sol de frente pode 'cegar' por instantes. Quebra-sol, óculos escuros e velocidade menor ajudam. Para-brisa limpo também diminui o ofuscamento."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao sair de um túnel escuro para um local de sol forte, é recomendado:",
   "a": [
    "Desligar os faróis antes de sair do túnel",
    "Fechar os olhos por um instante ao sair",
    "Reduzir, pois a visão demora a se adaptar",
    "Acelerar ao sair, para não segurar o fluxo"
   ],
   "c": 2,
   "e": "Na mudança brusca de luz os olhos demoram a se adaptar e o motorista fica ofuscado por alguns segundos. Reduza antes de sair."
  },
  {
   "m": "Direção defensiva",
   "p": "Uma placa de advertência com a figura de uma vaca indica que:",
   "a": [
    "É proibido o trânsito de animais",
    "Há abatedouro próximo",
    "Há fazenda à venda adiante",
    "Pode haver animais na pista adiante"
   ],
   "c": 3,
   "e": "As placas amarelas de advertência com animais avisam que eles podem cruzar a via naquele trecho. Reduza e redobre a atenção."
  },
  {
   "m": "Direção defensiva",
   "p": "Outro motorista fez uma manobra errada e xingou você. A atitude de direção defensiva é:",
   "a": [
    "Piscar o farol alto e buzinar até ele parar",
    "Fechar o veículo dele para dar uma lição",
    "Não revidar, manter distância e seguir com calma",
    "Ir atrás dele para tirar satisfação"
   ],
   "c": 2,
   "e": "Responder a provocações gera brigas e acidentes. O motorista defensivo não entra em disputa: deixa o outro seguir e mantém a calma."
  },
  {
   "m": "Direção defensiva",
   "p": "Num congestionamento, o motorista defensivo deve:",
   "a": [
    "Trocar de faixa o tempo todo para ganhar espaço",
    "Usar o acostamento para adiantar",
    "Manter a calma e a distância do veículo da frente",
    "Buzinar para o trânsito andar"
   ],
   "c": 2,
   "e": "Ficar mudando de faixa no congestionamento quase não adianta e aumenta o risco de batidas. Paciência e distância segura são as atitudes corretas; acostamento não é faixa de trânsito."
  },
  {
   "m": "Direção defensiva",
   "p": "Quanto MAIOR a velocidade do veículo, o campo de visão do motorista:",
   "a": [
    "Não se altera, qualquer que seja a velocidade",
    "Melhora, mas apenas quando se dirige à noite",
    "Fica mais estreito",
    "Aumenta, e ele passa a enxergar mais dos lados"
   ],
   "c": 2,
   "e": "Em alta velocidade, o olhar se concentra lá na frente e a percepção lateral diminui (efeito túnel). Por isso, em áreas com pedestres, a velocidade deve ser baixa."
  },
  {
   "m": "Direção defensiva",
   "p": "O semáforo abriu para você, mas um idoso ainda está terminando de atravessar na faixa. Você deve:",
   "a": [
    "Aguardar que ele conclua a travessia",
    "Buzinar para ele andar mais rápido",
    "Avançar, pois o sinal está verde",
    "Passar devagar por trás dele"
   ],
   "c": 0,
   "e": "O pedestre que não terminou a travessia quando o sinal mudou tem preferência. Não esperar é infração gravíssima (art. 214, II). Idosos precisam de mais tempo para atravessar."
  },
  {
   "m": "Primeiros socorros",
   "p": "Durante as compressões torácicas, o socorrista deve manter:",
   "a": [
    "As mãos sobre a barriga da vítima",
    "Os braços esticados e usar o peso do corpo",
    "Uma das mãos no peito e a outra no pescoço",
    "Os cotovelos dobrados e usar só a força dos dedos"
   ],
   "c": 1,
   "e": "Braços esticados, mãos sobrepostas e ombros alinhados sobre o peito da vítima: assim o peso do corpo faz a força e o socorrista cansa menos."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma vítima de acidente está consciente, com fratura na perna e sem estar presa. O serviço mais indicado para atendimento médico é:",
   "a": [
    "Defesa Civil, pelo 199",
    "SAMU, pelo 192",
    "Polícia Rodoviária Federal, pelo 191",
    "Polícia Militar, pelo 190"
   ],
   "c": 1,
   "e": "O SAMU (192) é o serviço de atendimento médico de urgência. Os Bombeiros (193) também socorrem vítimas, mas a Defesa Civil e as polícias não fazem atendimento médico."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao ligar para o 192, o atendente pede um número de telefone. Você deve:",
   "a": [
    "Recusar, pois a ligação já foi feita e isso basta",
    "Dar o número de um parente seu que mora em outra cidade",
    "Informar um número para contato, caso precisem retornar",
    "Informar apenas o número da placa do seu veículo"
   ],
   "c": 2,
   "e": "O telefone de contato permite que a central ligue de volta para confirmar o local ou dar orientações."
  },
  {
   "m": "Primeiros socorros",
   "p": "O condutor envolvido em acidente com vítima que deixa de prestar ou providenciar socorro, podendo fazê-lo, comete:",
   "a": [
    "Infração gravíssima e também crime de trânsito",
    "Apenas infração leve",
    "Nenhuma infração, se não teve culpa",
    "Apenas infração média, sem outras consequências"
   ],
   "c": 0,
   "e": "Pelo CTB, é infração gravíssima (art. 176) e crime (art. 304). Ter ou não culpa no acidente não afasta o dever de socorrer."
  },
  {
   "m": "Meio ambiente",
   "p": "O semáforo abriu para os veículos, mas um idoso ainda não terminou a travessia. Deixar de dar preferência a ele é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "É gravíssima (art. 214 do CTB): o pedestre que não concluiu a travessia, mesmo com o verde para os carros, tem preferência, ainda mais idosos e PcD."
  },
  {
   "m": "Meio ambiente",
   "p": "Ao esperar alguém por vários minutos com o carro parado, a atitude mais econômica e menos poluente é:",
   "a": [
    "Desligar o motor",
    "Manter o motor ligado e acelerar de vez em quando",
    "Deixar o motor ligado com o ar no máximo",
    "Ligar e desligar o motor a cada 10 segundos"
   ],
   "c": 0,
   "e": "Motor ligado parado consome combustível sem andar nada. Em esperas longas, desligue o motor."
  },
  {
   "m": "Meio ambiente",
   "p": "Estacionar o veículo sobre a calçada, obrigando o pedestre a andar pela rua, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "É infração grave (art. 181, VIII). Tirar o espaço do pedestre o expõe ao risco de atropelamento, principalmente idosos, cadeirantes e pessoas com carrinho de bebê."
  },
  {
   "m": "Mecânica básica",
   "p": "Após passar por uma lombada, o veículo continua balançando várias vezes. A causa provável é:",
   "a": [
    "Óleo do motor vencido",
    "Amortecedores gastos",
    "Velas de ignição novas",
    "Filtro de combustível sujo"
   ],
   "c": 1,
   "e": "Amortecedor bom estabiliza o carro em uma ou duas oscilações. Balanço prolongado indica que ele perdeu eficiência."
  },
  {
   "m": "Mecânica básica",
   "p": "O diferencial permite que, nas curvas:",
   "a": [
    "Os freios traseiros sejam acionados sozinhos na curva",
    "A direção fique mais pesada para dar mais segurança",
    "O motor reduza a rotação e desligue automaticamente",
    "As rodas de um mesmo eixo girem em velocidades diferentes"
   ],
   "c": 3,
   "e": "Na curva a roda de fora percorre um caminho maior que a de dentro. O diferencial compensa isso sem arrastar os pneus."
  },
  {
   "m": "Mecânica básica",
   "p": "Ao trocar um fusível queimado, deve-se colocar outro:",
   "a": [
    "De amperagem maior, para não queimar de novo",
    "De mesma amperagem do original",
    "De qualquer cor disponível",
    "Substituído por um pedaço de fio"
   ],
   "c": 1,
   "e": "O fusível protege o circuito. Um de amperagem maior ou um fio deixam passar corrente demais e podem causar incêndio."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 27,
 "q": [
  {
   "m": "Legislação",
   "p": "Placa circular de borda vermelha com setas curvas formando um círculo indica:",
   "a": [
    "Sentido circular obrigatório",
    "Duplo sentido de circulação",
    "Proibido retornar",
    "Pista escorregadia"
   ],
   "c": 0,
   "e": "É a R-33, sentido circular obrigatório, usada em rotatórias. O condutor deve circular no sentido indicado pelas setas."
  },
  {
   "m": "Legislação",
   "p": "As penalidades do art. 165 (lei seca) também se aplicam a quem dirige sob a influência de:",
   "a": [
    "Apenas cerveja e vinho",
    "Apenas remédios comprados sem receita",
    "Somente bebidas destiladas",
    "Qualquer substância psicoativa que determine dependência"
   ],
   "c": 3,
   "e": "Art. 165: dirigir sob influência de álcool OU de qualquer outra substância psicoativa que determine dependência. Drogas também entram na lei seca."
  },
  {
   "m": "Legislação",
   "p": "A cassação do documento de habilitação ocorre quando o condutor:",
   "a": [
    "Dirige estando com o direito de dirigir suspenso",
    "Deixa a CNH vencer por 10 dias",
    "Atinge 20 pontos no prontuário",
    "Comete uma única infração grave"
   ],
   "c": 0,
   "e": "Art. 263, I: dirigir durante a suspensão gera cassação. Atingir o limite de pontos gera suspensão, não cassação."
  },
  {
   "m": "Legislação",
   "p": "Qual destas infrações gera suspensão do direito de dirigir DIRETAMENTE, sem depender da soma de pontos?",
   "a": [
    "Estacionar em fila dupla",
    "Avançar o sinal vermelho",
    "Pilotar motocicleta sem capacete",
    "Deixar de usar o cinto de segurança"
   ],
   "c": 2,
   "e": "Art. 244, I: moto sem capacete é gravíssima com suspensão direta. As outras opções geram multa e pontos, mas não suspensão automática."
  },
  {
   "m": "Legislação",
   "p": "Um condutor cometeu, em 12 meses, duas infrações gravíssimas e uma média. Quantos pontos ele tem?",
   "a": [
    "14 pontos",
    "18 pontos",
    "21 pontos",
    "25 pontos"
   ],
   "c": 1,
   "e": "Cada gravíssima vale 7 pontos e a média vale 4: 7 + 7 + 4 = 18. Como tem 2 gravíssimas, o limite dele para suspensão é 20 pontos, então ainda não foi suspenso."
  },
  {
   "m": "Legislação",
   "p": "As placas de orientação de destino em rodovias normalmente têm fundo:",
   "a": [
    "Vermelho, com letras brancas",
    "Amarelo, com letras pretas",
    "Verde, com letras brancas",
    "Laranja, com letras pretas"
   ],
   "c": 2,
   "e": "Nas rodovias, a orientação de destino usa fundo verde e letras brancas. Em vias urbanas é comum o fundo azul."
  },
  {
   "m": "Legislação",
   "p": "Faixas transversais em relevo no pavimento, que fazem barulho e trepidação quando o veículo passa (sonorizadores), servem para:",
   "a": [
    "Marcar a faixa de pedestres",
    "Indicar vaga de estacionamento",
    "Indicar fim de rodovia pedagiada",
    "Alertar para reduzir a velocidade"
   ],
   "c": 3,
   "e": "Os sonorizadores 'acordam' o condutor com ruído e vibração, avisando que há algo à frente, como praça de pedágio, cruzamento ou redutor de velocidade."
  },
  {
   "m": "Legislação",
   "p": "Para se habilitar na categoria E, é preciso ter mais de 21 anos e estar habilitado:",
   "a": [
    "Há pelo menos 1 ano na categoria B",
    "Há pelo menos 6 meses na categoria A",
    "Há pelo menos 5 anos na categoria D",
    "Há pelo menos 1 ano na categoria C"
   ],
   "c": 3,
   "e": "Art. 145: para a categoria E, exige-se ser maior de 21 anos e ter no mínimo 1 ano de habilitação na categoria C."
  },
  {
   "m": "Legislação",
   "p": "Esta placa indica:",
   "a": [
    "Fim de via",
    "Parada obrigatória",
    "Sentido proibido",
    "Proibido trânsito de veículos"
   ],
   "c": 2,
   "e": "R-3: círculo vermelho com uma faixa branca horizontal. Proíbe entrar naquela via no sentido em que você está, pois ela é mão contrária.",
   "placa": "sentido_proibido"
  },
  {
   "m": "Legislação",
   "p": "O pedestre deve atravessar pela faixa ou passarela quando ela existir a uma distância de até:",
   "a": [
    "20 metros",
    "50 metros",
    "100 metros",
    "200 metros"
   ],
   "c": 1,
   "e": "Art. 69: havendo faixa ou passagem a até 50 metros, o pedestre deve usá-la. Fora disso, atravessa perpendicularmente, com cuidado."
  },
  {
   "m": "Legislação",
   "p": "Para entrar à esquerda em uma via de mão dupla, o condutor deve aproximar-se:",
   "a": [
    "Da linha divisória central da pista",
    "Do bordo direito da pista",
    "Do acostamento",
    "Do bordo esquerdo, pela contramão"
   ],
   "c": 0,
   "e": "Art. 38, II: em via de dois sentidos, para virar à esquerda, encoste no eixo (linha central), sem invadir a contramão."
  },
  {
   "m": "Legislação",
   "p": "O veículo deve ser registrado no órgão executivo de trânsito do:",
   "a": [
    "Estado onde foi comprado, sempre",
    "Município de domicílio ou residência do proprietário",
    "Local onde foi fabricado",
    "Município da concessionária que o vendeu"
   ],
   "c": 1,
   "e": "Art. 120: todo veículo automotor, elétrico, articulado, reboque ou semirreboque deve ser registrado no Detran do domicílio ou residência do proprietário."
  },
  {
   "m": "Direção defensiva",
   "p": "Conhecer as leis de trânsito, a sinalização e o funcionamento do veículo corresponde ao elemento:",
   "a": [
    "Atenção",
    "Habilidade",
    "Conhecimento",
    "Previsão"
   ],
   "c": 2,
   "e": "Conhecimento é a base: leis, sinais, técnicas de direção e noções do próprio veículo. Sem ele não dá para prever nem decidir bem."
  },
  {
   "m": "Direção defensiva",
   "p": "Ultrapassar pelo acostamento é:",
   "a": [
    "Permitido à noite, quando o movimento é menor",
    "Permitido quando o trânsito está lento ou parado",
    "Proibido, sendo infração gravíssima",
    "Permitido para carros pequenos, que cabem no espaço"
   ],
   "c": 2,
   "e": "Art. 202 do CTB: ultrapassar pelo acostamento é infração gravíssima, com multa multiplicada por cinco."
  },
  {
   "m": "Direção defensiva",
   "p": "Dentro de uma curva, o comportamento mais seguro é:",
   "a": [
    "Cortar a curva pela contramão para deixá-la mais aberta",
    "Pisar na embreagem e deixar o carro solto na curva",
    "Manter velocidade estável e acelerar suave na saída",
    "Frear forte no meio da curva para reduzir a velocidade"
   ],
   "c": 2,
   "e": "Com a velocidade já reduzida antes, mantenha o carro estável na curva e acelere com suavidade na saída. Carro 'solto' (embreagem pisada) perde estabilidade."
  },
  {
   "m": "Direção defensiva",
   "p": "Pela regra geral do CTB, a ultrapassagem de outro veículo em movimento deve ser feita:",
   "a": [
    "Pela esquerda",
    "Pelo acostamento, se livre",
    "Por qualquer lado livre",
    "Pela direita"
   ],
   "c": 0,
   "e": "Art. 29, IX: a ultrapassagem é feita pela esquerda, sinalizando. Pela direita só em casos específicos, como quando o da frente sinalizou que vai virar à esquerda."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao se aproximar por trás de um ciclista em uma via estreita, sem espaço lateral seguro para ultrapassar, o motorista deve:",
   "a": [
    "Reduzir e aguardar atrás até haver espaço seguro",
    "Ficar colado atrás para pressioná-lo",
    "Passar raspando, já que o ciclista anda devagar",
    "Buzinar para que ele suba na calçada"
   ],
   "c": 0,
   "e": "Se não dá para ultrapassar mantendo distância segura, a única opção é esperar. Buzinar ou pressionar pode assustar o ciclista e causar queda."
  },
  {
   "m": "Direção defensiva",
   "p": "Em descidas longas e íngremes na serra, o motorista defensivo deve:",
   "a": [
    "Usar marcha reduzida (freio-motor)",
    "Desligar o motor e descer só no embalo",
    "Descer em ponto morto (banguela) para economizar",
    "Usar só o freio, pisando o tempo todo na descida"
   ],
   "c": 0,
   "e": "A marcha reduzida faz o motor ajudar a frear. Usar só o freio por muito tempo superaquece o sistema e ele pode perder eficiência. Banguela tira o controle do motorista."
  },
  {
   "m": "Direção defensiva",
   "p": "A escolha do dispositivo de retenção (bebê-conforto, cadeirinha ou assento de elevação) deve levar em conta principalmente:",
   "a": [
    "A cor e o tecido mais confortável do dispositivo",
    "O peso e a altura da criança",
    "A distância e a duração da viagem que será feita",
    "O tamanho do porta-malas e do banco traseiro"
   ],
   "c": 1,
   "e": "Cada dispositivo é feito para uma faixa de peso e altura indicada pelo fabricante. A criança muda de equipamento à medida que cresce."
  },
  {
   "m": "Direção defensiva",
   "p": "Sobre a regulagem do banco, o motorista está na posição correta quando:",
   "a": [
    "Fica com os braços totalmente esticados até o volante",
    "Deixa o encosto bem inclinado para trás, relaxado",
    "Pisa a embreagem até o fim com o joelho dobrado",
    "Senta bem na ponta do banco, perto do para-brisa"
   ],
   "c": 2,
   "e": "Com o joelho levemente dobrado ao pisar o pedal até o fundo, o motorista tem força e controle. Pernas esticadas ou banco muito reclinado reduzem o controle e a proteção do cinto."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em uma via de 60 km/h, à noite e com chuva, a distância para iniciar a sinalização deve ser de aproximadamente:",
   "a": [
    "30 passos longos",
    "60 passos longos",
    "90 passos longos",
    "120 passos longos"
   ],
   "c": 3,
   "e": "Com chuva, neblina ou à noite, a regra prática manda dobrar a distância: 60 km/h vira 120 passos longos, pois os motoristas demoram mais para ver e parar."
  },
  {
   "m": "Primeiros socorros",
   "p": "O DEA (desfibrilador externo automático), encontrado em locais públicos:",
   "a": [
    "Deve ser usado apenas em vítimas que estão conscientes",
    "Pode ser usado por leigos, guiados pela voz do aparelho",
    "Só pode ser usado por médicos, dentro do hospital",
    "Substitui a necessidade de chamar o socorro pelo 192"
   ],
   "c": 1,
   "e": "O DEA foi feito para leigos: ele analisa o ritmo do coração e orienta por voz. Use-o assim que chegar, sem deixar de chamar o 192."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao prestar socorro, o leigo deve evitar contato direto com sangue da vítima porque:",
   "a": [
    "O sangue pode manchar a roupa e atrapalhar o atendimento",
    "A vítima pode se assustar ao ver o próprio sangue nas mãos",
    "É proibido por lei tocar em vítimas de acidente de trânsito",
    "Pode transmitir doenças; use luvas ou sacos plásticos"
   ],
   "c": 3,
   "e": "Sangue e outras secreções podem transmitir doenças. Use luvas ou improvise com sacos plásticos para proteger as mãos."
  },
  {
   "m": "Primeiros socorros",
   "p": "Pela regra prática, em uma via com velocidade máxima de 80 km/h, a sinalização deve começar a cerca de:",
   "a": [
    "8 passos longos antes do acidente",
    "40 passos longos antes do acidente",
    "80 passos longos antes do acidente",
    "160 passos longos antes do acidente"
   ],
   "c": 2,
   "e": "Regra prática: conte em passos longos o mesmo número da velocidade máxima da via. Via de 80 km/h = 80 passos longos (cerca de 80 metros)."
  },
  {
   "m": "Meio ambiente",
   "p": "No relacionamento interpessoal no trânsito, colocar-se no lugar do outro usuário da via chama-se:",
   "a": [
    "Imprudência",
    "Negligência",
    "Imperícia",
    "Empatia"
   ],
   "c": 3,
   "e": "Empatia é entender a situação do outro, como o idoso que atravessa devagar ou o motorista iniciante. Imprudência, negligência e imperícia são falhas do condutor."
  },
  {
   "m": "Meio ambiente",
   "p": "Mesmo quando é um passageiro quem joga lixo pela janela do veículo, a atitude:",
   "a": [
    "É permitida, pois não foi o condutor quem jogou o lixo",
    "Configura infração de trânsito e prejudica o meio ambiente",
    "É proibida somente em rodovias federais, não nas cidades",
    "É aceitável quando o lixo é orgânico, como casca de fruta"
   ],
   "c": 1,
   "e": "O CTB proíbe atirar objetos do veículo, não importa quem jogou. Resto de fruta também é lixo: atrai animais para a pista e suja a via."
  },
  {
   "m": "Meio ambiente",
   "p": "Abastecer com combustível adulterado pode:",
   "a": [
    "Diminuir o consumo de combustível do veículo",
    "Danificar o motor e aumentar a poluição",
    "Reduzir a emissão de fumaça pelo escapamento",
    "Melhorar o rendimento do catalisador"
   ],
   "c": 1,
   "e": "Combustível adulterado queima mal: estraga peças do motor e o catalisador, aumenta o consumo e a emissão de poluentes."
  },
  {
   "m": "Mecânica básica",
   "p": "Fazem parte do sistema de arrefecimento:",
   "a": [
    "Bateria, alternador e motor de partida",
    "Radiador, bomba d'água e ventoinha",
    "Embreagem, câmbio e diferencial",
    "Bobina, velas e distribuidor"
   ],
   "c": 1,
   "e": "O líquido circula pelo motor (bomba d'água), esfria no radiador com ajuda da ventoinha e volta ao motor."
  },
  {
   "m": "Mecânica básica",
   "p": "Em um veículo com direção hidráulica, a direção ficou pesada de repente. Pode ser:",
   "a": [
    "Velas de ignição novas ainda em adaptação",
    "Falta de fluido ou problema na bomba da direção",
    "Pneus traseiros novos e recém-calibrados",
    "Excesso de combustível no tanque do veículo"
   ],
   "c": 1,
   "e": "A assistência depende de fluido e de uma bomba (geralmente movida por correia). Verifique nível, vazamentos e a correia."
  },
  {
   "m": "Mecânica básica",
   "p": "Fumaça azulada saindo constantemente do escapamento indica que o motor está:",
   "a": [
    "Com os pneus mal calibrados",
    "Com o filtro de ar novo",
    "Funcionando perfeitamente",
    "Queimando óleo lubrificante"
   ],
   "c": 3,
   "e": "Fumaça azulada é sinal de óleo entrando na câmara de combustão, por desgaste de anéis, guias ou retentores de válvula."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 28,
 "q": [
  {
   "m": "Legislação",
   "p": "Parar o veículo sobre a faixa de pedestres na mudança de sinal luminoso é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "Art. 183 do CTB: infração média (4 pontos). Pegadinha comum: não confundir com deixar de dar preferência ao pedestre na faixa, que é gravíssima."
  },
  {
   "m": "Legislação",
   "p": "Ao sair de uma garagem ou estacionamento para entrar na via, o condutor deve:",
   "a": [
    "Exigir passagem de quem vem pela direita",
    "Dar preferência aos veículos e pedestres que já transitam por ela",
    "Buzinar e entrar, pois tem preferência",
    "Entrar rápido para não atrapalhar ninguém"
   ],
   "c": 1,
   "e": "Art. 36: quem entra na via vindo de um lote (garagem, posto, estacionamento) deve dar preferência a veículos e pedestres que já estão circulando."
  },
  {
   "m": "Legislação",
   "p": "Transportar pessoas nas partes externas do veículo (por exemplo, penduradas ou sobre o para-choque) é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 235: conduzir pessoas, animais ou carga nas partes externas do veículo, salvo casos autorizados, é grave, com retenção para transbordo."
  },
  {
   "m": "Legislação",
   "p": "Estacionar nas esquinas, a menos de 5 metros do bordo do alinhamento da via transversal, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "Art. 181, I: média, com remoção. Carro parado na esquina tira a visibilidade de quem vai cruzar ou converter."
  },
  {
   "m": "Legislação",
   "p": "Dirigir com a CNH vencida há MAIS de 30 dias é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 162, V: CNH vencida há mais de 30 dias é gravíssima, com recolhimento do documento e retenção do veículo até chegar condutor habilitado."
  },
  {
   "m": "Legislação",
   "p": "O CRLV é o documento que comprova:",
   "a": [
    "O pagamento de todas as multas do condutor",
    "O registro e o licenciamento do veículo",
    "A revisão mecânica do veículo",
    "A habilitação do condutor"
   ],
   "c": 1,
   "e": "CRLV = Certificado de Registro e Licenciamento de Veículo. Ele é do VEÍCULO; a CNH é do CONDUTOR."
  },
  {
   "m": "Legislação",
   "p": "Losango amarelo mostrando a pista se estreitando dos dois lados indica:",
   "a": [
    "Estreitamento de pista",
    "Pista em obras",
    "Ponte móvel",
    "Fim de pista dupla"
   ],
   "c": 0,
   "e": "Avisa que a pista vai ficar mais estreita à frente. Reduza e fique atento aos veículos ao lado e em sentido contrário."
  },
  {
   "m": "Legislação",
   "p": "Em uma rodovia onde o limite pelo CTB seria 110 km/h para automóveis, existe esta placa. O motorista de carro deve respeitar:",
   "a": [
    "60 km/h apenas à noite",
    "60 km/h, pois a placa prevalece sobre o limite geral",
    "90 km/h, a média entre os dois",
    "110 km/h, pois a lei vale mais que a placa"
   ],
   "c": 1,
   "e": "Os sinais de trânsito prevalecem sobre as regras gerais de circulação (art. 89 do CTB). O limite do art. 61 só vale onde não há placa.",
   "placa": "vel_max_60"
  },
  {
   "m": "Legislação",
   "p": "Além do bafômetro, a alteração da capacidade psicomotora do condutor pode ser comprovada por:",
   "a": [
    "Somente exame de sangue em hospital",
    "Somente a confissão do próprio condutor",
    "Sinais observados pelo agente, vídeos ou testemunhas",
    "Apenas a reclamação de outro motorista"
   ],
   "c": 2,
   "e": "Art. 277, § 2º: a infração pode ser caracterizada por imagem, vídeo, constatação de sinais de alteração ou outras provas admitidas em direito."
  },
  {
   "m": "Legislação",
   "p": "Afastar-se do local do acidente para fugir da responsabilidade penal ou civil é:",
   "a": [
    "Apenas infração leve",
    "Permitido se o veículo tiver seguro",
    "Permitido se não houver testemunhas",
    "Crime, com detenção de 6 meses a 1 ano, ou multa"
   ],
   "c": 3,
   "e": "Art. 305: fuga do local do acidente é crime. O condutor deve permanecer, socorrer e se identificar à autoridade."
  },
  {
   "m": "Legislação",
   "p": "Esta placa, instalada numa via urbana coletora, indica que:",
   "a": [
    "A velocidade máxima ali é de 60 km/h",
    "A velocidade mínima ali é de 60 km/h",
    "Continua valendo o limite padrão de 40 km/h",
    "A velocidade recomendada é de 60 km/h"
   ],
   "c": 0,
   "e": "É a R-19. Quando há placa, vale o limite da placa, mesmo que seja diferente do limite padrão do CTB para aquele tipo de via.",
   "placa": "vel_max_60"
  },
  {
   "m": "Legislação",
   "p": "Semáforo com uma seta verde acesa apontando para a esquerda indica:",
   "a": [
    "Proibido virar à esquerda",
    "Atenção: pedestres atravessando à esquerda",
    "Siga em qualquer direção",
    "Permitido seguir somente no sentido da seta"
   ],
   "c": 3,
   "e": "Luz em forma de seta vale só para o movimento indicado. Seta verde à esquerda libera a conversão à esquerda; os outros movimentos seguem seu próprio foco."
  },
  {
   "m": "Direção defensiva",
   "p": "Durante a ultrapassagem, para concluí-la mais rápido e com segurança, recomenda-se:",
   "a": [
    "Estar numa marcha que dê boa aceleração",
    "Desligar o farol para não ofuscar quem vem de frente",
    "Engatar a marcha mais alta para economizar combustível",
    "Andar emparelhado na mesma velocidade do outro veículo"
   ],
   "c": 0,
   "e": "Marcha adequada dá força para acelerar e ficar menos tempo na contramão. Ficar emparelhado com o outro é o pior momento."
  },
  {
   "m": "Direção defensiva",
   "p": "Em uma rodovia, a linha amarela CONTÍNUA no centro da pista do seu lado indica que:",
   "a": [
    "Há acostamento à esquerda, que pode ser usado",
    "Quem está do lado contínuo não pode ultrapassar",
    "A ultrapassagem é permitida, desde que com cuidado",
    "A pista é de mão única a partir daquele ponto"
   ],
   "c": 1,
   "e": "Linha contínua não pode ser cruzada. Se do seu lado ela é tracejada, a ultrapassagem é permitida (com segurança); se contínua, é proibida."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao trafegar ao lado de um caminhão em rodovia, é recomendado:",
   "a": [
    "Buzinar sem parar enquanto estiver ao lado dele",
    "Andar colado na traseira dele para pegar o vácuo",
    "Não ficar no ponto cego dele: passe logo ou fique atrás",
    "Permanecer ao lado dele o maior tempo possível"
   ],
   "c": 2,
   "e": "Caminhões têm pontos cegos enormes nas laterais. Se você não vê os retrovisores dele, ele provavelmente não vê você."
  },
  {
   "m": "Direção defensiva",
   "p": "A principal função do freio ABS é:",
   "a": [
    "Fazer o carro acelerar mais rápido nas retomadas",
    "Evitar que as rodas travem, mantendo a direção",
    "Frear o carro sozinho sempre que houver obstáculo",
    "Dispensar a manutenção periódica dos freios"
   ],
   "c": 1,
   "e": "O ABS evita que as rodas travem. Assim o carro continua respondendo ao volante durante uma freada forte."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao seguir atrás de um caminhão, o motociclista deve evitar ficar muito próximo porque:",
   "a": [
    "A moto passa a gastar muito mais combustível",
    "O vento do caminhão puxa a moto para debaixo dele",
    "O caminhão sempre anda devagar e trava o trânsito",
    "Ele some da visão do motorista e não vê a via"
   ],
   "c": 3,
   "e": "Colado atrás de um veículo grande, o motociclista fica fora da visão do motorista e sem enxergar buracos, freadas e o trânsito à frente. Distância maior dá visão e tempo de frear."
  },
  {
   "m": "Direção defensiva",
   "p": "Manutenção preventiva é aquela feita:",
   "a": [
    "Antes dos defeitos, conforme o manual",
    "Apenas quando o carro vai ser vendido ou trocado",
    "Só quando aparece algum barulho estranho no carro",
    "Somente depois que o veículo quebra na estrada"
   ],
   "c": 0,
   "e": "A preventiva segue prazos e quilometragens do manual (troca de óleo, freios, correias etc.) para evitar falhas no trânsito. A corretiva é feita depois que o problema aparece."
  },
  {
   "m": "Direção defensiva",
   "p": "À noite, pedestres com roupas escuras em locais mal iluminados:",
   "a": [
    "São difíceis de ver, então é preciso reduzir",
    "Não precisam de atenção especial do motorista",
    "Têm preferência sobre todos os veículos, em qualquer lugar",
    "São vistos facilmente mesmo com farol baixo"
   ],
   "c": 0,
   "e": "Uma pessoa de roupa escura só aparece no farol quando já está bem perto. Em locais escuros e com movimento de pedestres, reduzir a velocidade dá tempo de reação."
  },
  {
   "m": "Direção defensiva",
   "p": "O assento de elevação (booster) serve para:",
   "a": [
    "Transportar recém-nascidos deitados no banco",
    "Permitir que a criança vá no banco da frente",
    "Fazer o cinto passar no lugar certo do corpo",
    "Substituir o cinto de segurança do veículo"
   ],
   "c": 2,
   "e": "O assento de elevação é para crianças maiores que ainda não têm altura para o cinto do carro. Ele as eleva para que a faixa passe no ombro e no quadril, e não no pescoço e na barriga."
  },
  {
   "m": "Primeiros socorros",
   "p": "O condutor envolvido no acidente deixa de socorrer a vítima porque outra pessoa já a socorreu. Pelo CTB, ele:",
   "a": [
    "Fica livre de qualquer responsabilidade",
    "Responde pelo crime de omissão de socorro",
    "Responde apenas por uma infração leve",
    "Só responde se a vítima vier a morrer"
   ],
   "c": 1,
   "e": "O art. 304 do CTB prevê a punição mesmo que a omissão seja suprida por terceiros. O condutor envolvido não pode simplesmente ir embora."
  },
  {
   "m": "Primeiros socorros",
   "p": "Elevar as pernas da vítima em estado de choque NÃO é indicado quando há:",
   "a": [
    "Pele fria, pálida e úmida, com suor frio",
    "Pulso rápido e fraco, com respiração curta e acelerada",
    "Muita sede, tontura e sensação de fraqueza",
    "Suspeita de fratura nas pernas, bacia ou coluna"
   ],
   "c": 3,
   "e": "Elevar as pernas pode agravar fraturas nas pernas, bacia ou coluna. As outras opções são justamente sinais de choque."
  },
  {
   "m": "Primeiros socorros",
   "p": "Qual é o serviço responsável por retirar vítimas presas nas ferragens?",
   "a": [
    "Defesa Civil, pelo 199",
    "Guincho particular do seguro",
    "Corpo de Bombeiros, pelo 193",
    "Polícia Militar, pelo 190"
   ],
   "c": 2,
   "e": "O Corpo de Bombeiros (193) tem equipamentos de desencarceramento para soltar vítimas das ferragens com segurança."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma pessoa desmaiou e não recuperou a consciência depois de alguns minutos. O socorrista deve:",
   "a": [
    "Colocá-la sentada e dar um copo de água",
    "Chamar o 192 e ver se ela respira",
    "Esperar mais uma hora antes de fazer algo",
    "Levá-la para casa para que descanse"
   ],
   "c": 1,
   "e": "Desmaio comum passa em pouco tempo. Se a pessoa não acorda, pode haver algo grave: chame o 192 e observe a respiração."
  },
  {
   "m": "Meio ambiente",
   "p": "Transitar com carro particular na faixa exclusiva do transporte coletivo, fora dos casos permitidos, é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Transitar na faixa ou via exclusiva de ônibus é gravíssima, com remoção do veículo (art. 184, III, do CTB)."
  },
  {
   "m": "Meio ambiente",
   "p": "Um veículo com motor desregulado, ao passar por inspeção de emissões, tende a:",
   "a": [
    "Ser aprovado com facilidade, pois consome mais",
    "Ganhar desconto no seguro por ter motor forte",
    "Ser reprovado por emitir gases acima do limite",
    "Receber selo de economia de combustível"
   ],
   "c": 2,
   "e": "Motor desregulado queima mal o combustível e emite mais CO, HC e fumaça, ficando acima dos limites. A solução é a manutenção."
  },
  {
   "m": "Meio ambiente",
   "p": "Gasolina e óleo diesel são combustíveis:",
   "a": [
    "Produzidos a partir de energia solar",
    "Fósseis, derivados do petróleo",
    "Renováveis, feitos de cana-de-açúcar",
    "Feitos de óleo de cozinha usado"
   ],
   "c": 1,
   "e": "Gasolina e diesel vêm do refino do petróleo, um recurso fóssil e não renovável. O etanol é que vem da cana."
  },
  {
   "m": "Mecânica básica",
   "p": "Manutenção preventiva é aquela feita:",
   "a": [
    "Antes do defeito, seguindo os prazos do fabricante",
    "Uma única vez, na compra do veículo zero-quilômetro",
    "Apenas quando o veículo vai ser vendido ou trocado",
    "Somente depois que o veículo quebra na rua"
   ],
   "c": 0,
   "e": "Ela evita panes e acidentes trocando peças e fluidos no tempo certo. Consertar depois que quebra é manutenção corretiva."
  },
  {
   "m": "Mecânica básica",
   "p": "O estepe do tipo temporário, mais fino que os outros pneus, deve ser usado:",
   "a": [
    "Somente em viagens longas e em alta velocidade",
    "Normalmente, como qualquer pneu comum",
    "Só de forma provisória e em velocidade reduzida",
    "Sempre no lugar de um pneu dianteiro, por mais tempo"
   ],
   "c": 2,
   "e": "É um pneu de emergência, com limite de velocidade e de distância informado pelo fabricante. Conserte o pneu original logo."
  },
  {
   "m": "Mecânica básica",
   "p": "A função do sistema de arrefecimento é:",
   "a": [
    "Lubrificar as peças móveis e reduzir o desgaste",
    "Manter o motor na temperatura ideal de funcionamento",
    "Resfriar os discos de freio nas descidas de serra",
    "Aquecer o combustível antes da queima no cilindro"
   ],
   "c": 1,
   "e": "Ele retira o excesso de calor do motor, evitando superaquecimento, mas também ajuda o motor a chegar logo à temperatura certa."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 29,
 "q": [
  {
   "m": "Legislação",
   "p": "Ao se aproximar desta placa, o condutor:",
   "a": [
    "Pode seguir sem reduzir, pois é apenas um aviso",
    "Tem preferência sobre quem vem pela outra via",
    "Deve ceder passagem, parando só se for necessário",
    "Deve sempre parar totalmente o veículo"
   ],
   "c": 2,
   "e": "Na R-2 (Dê a preferência), quem vem pela outra via passa primeiro. Se ela estiver livre, não é obrigatório parar. Parada sempre obrigatória é a do PARE.",
   "placa": "de_preferencia"
  },
  {
   "m": "Legislação",
   "p": "Participar de racha em via pública, gerando situação de risco, é crime (art. 308). Se dele resultar MORTE, a pena é de:",
   "a": [
    "Reclusão de 5 a 10 anos",
    "Detenção de 2 a 4 anos",
    "Detenção de 6 meses a 1 ano",
    "Apenas multa x10"
   ],
   "c": 0,
   "e": "Art. 308: racha simples = detenção de 6 meses a 3 anos; com lesão grave = reclusão de 3 a 6 anos; com morte = reclusão de 5 a 10 anos."
  },
  {
   "m": "Legislação",
   "p": "Mesmo com o semáforo verde, o condutor não deve entrar no cruzamento quando:",
   "a": [
    "Estiver acima de 30 km/h",
    "For horário de pico",
    "Houver risco de ficar parado sobre ele",
    "Houver um veículo logo atrás buzinando"
   ],
   "c": 2,
   "e": "Art. 45 do CTB: com sinal favorável, não se entra no cruzamento se houver possibilidade de ficar parado nele, atrapalhando a circulação transversal."
  },
  {
   "m": "Legislação",
   "p": "Numa rodovia com limite de 80 km/h, um carro foi flagrado com velocidade considerada de 125 km/h. A infração é:",
   "a": [
    "Média, sem suspensão",
    "Grave, sem suspensão",
    "Gravíssima, sem suspensão",
    "Gravíssima, com suspensão do direito de dirigir"
   ],
   "c": 3,
   "e": "125 km/h é 56% acima de 80 (45/80). Passou de 50%: gravíssima, multa x3 e suspensão do direito de dirigir (art. 218, III)."
  },
  {
   "m": "Legislação",
   "p": "Transitar em velocidade inferior à metade da máxima permitida, atrapalhando o trânsito, sem motivo (como chuva ou trânsito intenso), é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "Art. 219: média. A exceção é quando há condições adversas ou quando o veículo trafega na faixa da direita. Andar muito devagar também atrapalha e causa acidentes."
  },
  {
   "m": "Legislação",
   "p": "Numa pista de mão dupla com linha amarela dupla: tracejada do seu lado e contínua do lado oposto. Você:",
   "a": [
    "Só pode ultrapassar à noite",
    "Pode ultrapassar, se houver segurança",
    "Só pode ultrapassar buzinando",
    "Nunca pode ultrapassar ali"
   ],
   "c": 1,
   "e": "Vale a linha do lado de quem vai ultrapassar: tracejada do seu lado permite (com segurança). A contínua do outro lado proíbe só quem vem no sentido contrário."
  },
  {
   "m": "Legislação",
   "p": "Tachas e tachões são dispositivos auxiliares que:",
   "a": [
    "Medem e registram a velocidade dos veículos",
    "Substituem a placa de PARE",
    "Servem apenas para enfeitar canteiros",
    "Delimitam faixas e refletem a luz dos faróis"
   ],
   "c": 3,
   "e": "São peças fixadas no pavimento, geralmente com elementos refletivos ('olho de gato'). Reforçam as linhas e ajudam muito à noite e na chuva."
  },
  {
   "m": "Legislação",
   "p": "Segundo o CTB, os veículos de maior porte são responsáveis pela segurança:",
   "a": [
    "Somente dos veículos do mesmo porte",
    "Apenas dos seus próprios passageiros",
    "Dos pedestres apenas nas rodovias",
    "Dos menores; os motorizados, pelos não motorizados; e todos, pelos pedestres"
   ],
   "c": 3,
   "e": "Art. 29, § 2º: o maior protege o menor, o motorizado protege o não motorizado (bicicleta, carroça) e todos protegem o pedestre."
  },
  {
   "m": "Legislação",
   "p": "Os automóveis devem ter placas de identificação:",
   "a": [
    "Dianteira e traseira",
    "Apenas nas laterais",
    "Apenas traseira",
    "Apenas dianteira"
   ],
   "c": 0,
   "e": "Art. 115: o veículo é identificado externamente por placas dianteira e traseira. Motos, motonetas e ciclomotores usam só a traseira."
  },
  {
   "m": "Legislação",
   "p": "O coordenador do Sistema Nacional de Trânsito e seu órgão máximo normativo e consultivo é o:",
   "a": [
    "Cetran",
    "Contran",
    "Jari",
    "Detran"
   ],
   "c": 1,
   "e": "Contran = Conselho Nacional de Trânsito. Ele cria as normas (resoluções) que complementam o CTB e coordena todo o sistema."
  },
  {
   "m": "Legislação",
   "p": "Placa circular, fundo branco e borda vermelha, com uma seta preta apontando para a direita, sem tarja. Ela indica:",
   "a": [
    "Pista sinuosa à direita",
    "Curva acentuada à direita",
    "Proibido virar à direita",
    "Vire à direita (obrigatório)"
   ],
   "c": 3,
   "e": "Sem tarja, a seta na placa circular é uma obrigação: o condutor deve virar à direita. Com tarja seria proibição. Curvas são avisadas em placas amarelas."
  },
  {
   "m": "Legislação",
   "p": "No homicídio culposo na direção, se o condutor estava sob a influência de álcool, a pena passa a ser de:",
   "a": [
    "Detenção de 2 a 4 anos",
    "Reclusão de 1 a 2 anos",
    "Reclusão de 5 a 8 anos",
    "Detenção de 6 meses a 1 ano"
   ],
   "c": 2,
   "e": "Art. 302, § 3º (Lei 13.546/2017): reclusão de 5 a 8 anos, além da suspensão ou proibição de dirigir."
  },
  {
   "m": "Direção defensiva",
   "p": "Antes de mudar de faixa, o condutor deve:",
   "a": [
    "Apenas buzinar para avisar que vai entrar na faixa",
    "Mudar rápido de faixa para não atrapalhar os outros",
    "Sinalizar, checar espelhos e ponto cego e mudar suavemente",
    "Reduzir bruscamente para os outros passarem primeiro"
   ],
   "c": 2,
   "e": "Seta avisa a intenção, retrovisores e olhada rápida por cima do ombro mostram quem está ao lado, e a mudança suave dá tempo a todos."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao passar ao lado de um ônibus parado no ponto, o condutor deve redobrar a atenção porque:",
   "a": [
    "Pedestres podem surgir pela frente dele, escondidos",
    "O motorista do ônibus tem sempre preferência ao sair",
    "É proibido passar ao lado de ônibus parado no ponto",
    "O ônibus pode dar ré de repente ao sair do ponto"
   ],
   "c": 0,
   "e": "O ônibus parado esconde quem atravessa pela frente dele. Reduza e passe preparado para frear."
  },
  {
   "m": "Direção defensiva",
   "p": "Em descidas longas de serra, o condutor deve usar principalmente:",
   "a": [
    "Apenas o pedal do freio, pressionado o tempo todo",
    "O freio motor, com marcha reduzida",
    "O ponto morto, para economizar combustível na descida",
    "Somente o freio de mão, aplicado aos poucos"
   ],
   "c": 1,
   "e": "O freio motor segura o carro e poupa os freios. O pedal deve ser usado para complementar, sem ficar pisado o tempo todo."
  },
  {
   "m": "Direção defensiva",
   "p": "Antes de iniciar uma ultrapassagem, a primeira verificação do condutor deve ser:",
   "a": [
    "Se há espaço e visão e se ninguém já o ultrapassa",
    "Se o rádio está desligado para ouvir o motor",
    "Se o veículo da frente é de outro estado ou cidade",
    "Se o seu carro é mais potente que o veículo da frente"
   ],
   "c": 0,
   "e": "Art. 29, X do CTB: antes de ultrapassar, verifique se ninguém atrás já começou a ultrapassá-lo e se a faixa contrária está livre por distância suficiente."
  },
  {
   "m": "Direção defensiva",
   "p": "Uma ideia ERRADA, muito comum, sobre o cinto de segurança é:",
   "a": [
    "Que ele reduz o risco de ferimentos graves e mortes",
    "Que ele deve ficar bem ajustado e esticado no corpo",
    "Que deve ser usado também pelos passageiros de trás",
    "Que é dispensável em trajetos curtos"
   ],
   "c": 3,
   "e": "Grande parte dos acidentes acontece perto de casa e em velocidades moderadas. Mesmo a 40 km/h, um corpo sem cinto pode sofrer lesões graves."
  },
  {
   "m": "Direção defensiva",
   "p": "A principal função do encosto de cabeça é:",
   "a": [
    "Substituir o cinto de segurança em batidas traseiras",
    "Proteger o pescoço do 'efeito chicote'",
    "Dar mais conforto ao motorista em viagens longas",
    "Servir de apoio para o passageiro poder dormir"
   ],
   "c": 1,
   "e": "Numa batida por trás, o corpo vai para a frente e a cabeça é jogada para trás. O encosto segura a cabeça e evita lesões na coluna cervical."
  },
  {
   "m": "Direção defensiva",
   "p": "Olhar o celular por 2 segundos dirigindo a 60 km/h significa que o carro percorre, sem atenção do motorista, cerca de:",
   "a": [
    "3 metros",
    "5 metros",
    "33 metros",
    "100 metros"
   ],
   "c": 2,
   "e": "60 km/h equivalem a cerca de 16,7 metros por segundo. Em 2 segundos, são uns 33 metros 'às cegas', espaço suficiente para atropelar alguém ou bater no carro da frente."
  },
  {
   "m": "Direção defensiva",
   "p": "Uma lâmpada de freio queimada é perigosa porque:",
   "a": [
    "Quem vem atrás pode não perceber a freada",
    "Desliga o pisca-alerta e as setas do carro",
    "Faz o sistema de freio parar de funcionar",
    "Aumenta o consumo de combustível do motor"
   ],
   "c": 0,
   "e": "A luz de freio avisa quem vem atrás que você está reduzindo. Sem ela, aumenta o risco de batida na traseira. Confira as luzes regularmente."
  },
  {
   "m": "Primeiros socorros",
   "p": "Se a roupa da vítima queimada estiver grudada na pele, o leigo deve:",
   "a": [
    "Molhar a roupa com álcool para soltar",
    "Cortar a pele junto com a roupa",
    "Não puxar a roupa e aguardar o socorro",
    "Arrancar a roupa de uma vez"
   ],
   "c": 2,
   "e": "Arrancar a roupa grudada leva junto a pele e piora a lesão. Retire só o que estiver solto e chame o socorro."
  },
  {
   "m": "Primeiros socorros",
   "p": "Uma vítima consciente, que responde ao ser chamada e fala normalmente, indica que:",
   "a": [
    "Ela está respirando e com o coração batendo",
    "Ela já pode se levantar e andar sozinha",
    "Ela não precisa de nenhum tipo de socorro",
    "Ela não tem nenhuma lesão interna grave"
   ],
   "c": 0,
   "e": "Se a vítima fala, ela respira e tem circulação. Mesmo assim pode ter lesões internas ou na coluna e deve ser mantida imóvel até o socorro."
  },
  {
   "m": "Primeiros socorros",
   "p": "Durante uma crise convulsiva, o socorrista leigo deve:",
   "a": [
    "Afastar objetos e proteger a cabeça da vítima",
    "Segurar os braços e pernas com força",
    "Colocar um pano ou colher dentro da boca",
    "Jogar água no rosto para interromper a crise"
   ],
   "c": 0,
   "e": "Proteja a pessoa de se machucar: afaste objetos e apoie a cabeça em algo macio. Não segure os movimentos nem coloque nada na boca."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ligar para os números de emergência como 192 e 193 a partir de um celular:",
   "a": [
    "É cobrado como ligação interurbana",
    "É gratuito, mesmo sem créditos",
    "Só é possível com créditos no celular",
    "Só funciona a partir de telefone fixo"
   ],
   "c": 1,
   "e": "As ligações para os serviços de emergência são gratuitas e podem ser feitas de qualquer telefone, inclusive celular sem crédito."
  },
  {
   "m": "Meio ambiente",
   "p": "O Arla 32, usado em caminhões e ônibus a diesel mais modernos, serve para:",
   "a": [
    "Substituir o óleo lubrificante do motor a diesel",
    "Reduzir a emissão de óxidos de nitrogênio (NOx)",
    "Limpar o para-brisa em dias de chuva forte",
    "Aumentar a força de frenagem em descidas longas"
   ],
   "c": 1,
   "e": "O Arla 32 é uma solução de ureia injetada no escapamento que transforma os NOx em nitrogênio e água. Não é aditivo de combustível nem de óleo."
  },
  {
   "m": "Meio ambiente",
   "p": "Rodar com os pneus abaixo da calibragem recomendada provoca:",
   "a": [
    "Melhor aderência, sem nenhum efeito negativo",
    "Menor consumo de combustível",
    "Maior consumo de combustível e desgaste dos pneus",
    "Redução da emissão de poluentes"
   ],
   "c": 2,
   "e": "Pneu murcho aumenta o atrito com o solo: o motor faz mais força, gasta mais combustível e o pneu se desgasta mais rápido."
  },
  {
   "m": "Meio ambiente",
   "p": "No catalisador, o monóxido de carbono (CO) é transformado principalmente em:",
   "a": [
    "Hidrocarbonetos",
    "Gás carbônico (CO2)",
    "Óleo lubrificante",
    "Gasolina"
   ],
   "c": 1,
   "e": "O catalisador oxida o CO (tóxico) e o transforma em CO2. Os hidrocarbonetos também são convertidos em CO2 e água."
  },
  {
   "m": "Mecânica básica",
   "p": "Com o motor em funcionamento, a peça que gera energia elétrica e recarrega a bateria é o:",
   "a": [
    "Alternador",
    "Radiador",
    "Distribuidor de combustível",
    "Motor de partida"
   ],
   "c": 0,
   "e": "O alternador é girado pelo motor através de uma correia e produz a eletricidade do carro, mantendo a bateria carregada."
  },
  {
   "m": "Mecânica básica",
   "p": "Uma folga excessiva no volante, que gira um pouco sem as rodas responderem, indica:",
   "a": [
    "Excesso de fluido no reservatório de freio",
    "Funcionamento normal de todo carro novo",
    "Pneus bem calibrados e alinhamento recente",
    "Desgaste em peças da direção, que precisa de revisão"
   ],
   "c": 3,
   "e": "Terminais, barras ou caixa de direção gastos causam folga e tornam o carro impreciso e perigoso. Leve à oficina."
  },
  {
   "m": "Mecânica básica",
   "p": "O nível do fluido de freio baixando aos poucos pode indicar:",
   "a": [
    "Bateria descarregada ou alternador com defeito",
    "Desgaste das pastilhas ou vazamento no sistema",
    "Pneus calibrados com pressão acima da indicada",
    "Excesso de combustível na câmara de combustão"
   ],
   "c": 1,
   "e": "Conforme as pastilhas gastam, o fluido ocupa mais espaço nas pinças e o nível cai. Queda rápida sugere vazamento: procure oficina."
  }
 ]
});

// Gerado por montar.py — não editar à mão (edite o pool e rode de novo)
window.SIMULADOS = window.SIMULADOS || [];
SIMULADOS.push({
 "n": 30,
 "q": [
  {
   "m": "Legislação",
   "p": "O condutor que REINCIDE, em 12 meses, na infração de ultrapassar pela contramão em local proibido terá:",
   "a": [
    "A multa aplicada em dobro",
    "Somente a retenção do veículo",
    "A multa reduzida pela metade",
    "Apenas uma advertência por escrito"
   ],
   "c": 0,
   "e": "Art. 203, parágrafo único: a multa (que já é x5) é aplicada em dobro na reincidência no período de até 12 meses."
  },
  {
   "m": "Legislação",
   "p": "Avançar o sinal vermelho do semáforo é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 3,
   "e": "Art. 208 do CTB: avançar o sinal vermelho é gravíssima (7 pontos). A exceção é a livre conversão à direita, quando houver sinalização permitindo."
  },
  {
   "m": "Legislação",
   "p": "Em rodovia de pista SIMPLES sem placa, a velocidade máxima para automóveis, camionetas e motocicletas é:",
   "a": [
    "80 km/h",
    "90 km/h",
    "100 km/h",
    "110 km/h"
   ],
   "c": 2,
   "e": "Art. 61: rodovia de pista simples = 100 km/h para automóveis, camionetas e motos; 90 km/h para os demais veículos."
  },
  {
   "m": "Legislação",
   "p": "Ao ser aprovado em todos os exames, o candidato de primeira habilitação recebe:",
   "a": [
    "Uma CNH provisória de 6 meses",
    "A ACC, válida por 2 anos",
    "A CNH definitiva, válida por 10 anos",
    "A Permissão para Dirigir, válida por 1 ano"
   ],
   "c": 3,
   "e": "Art. 148: o aprovado recebe primeiro a PPD, válida por 1 ano. A CNH definitiva só vem se ele não cometer as infrações que impedem."
  },
  {
   "m": "Legislação",
   "p": "Em uma via de sentido ÚNICO, para virar à esquerda, o condutor deve posicionar-se:",
   "a": [
    "No centro da pista",
    "Junto ao bordo esquerdo da pista",
    "No acostamento",
    "Junto ao bordo direito da pista"
   ],
   "c": 1,
   "e": "Art. 38, II: em via de mão única, quem vai virar à esquerda deve encostar no bordo esquerdo, pois não há fluxo contrário."
  },
  {
   "m": "Legislação",
   "p": "Transitar em velocidade superior à máxima permitida em ATÉ 20% é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 1,
   "e": "Art. 218, I: até 20% acima = média (4 pontos). Mais de 20% até 50% = grave. Mais de 50% = gravíssima x3 com suspensão."
  },
  {
   "m": "Legislação",
   "p": "Esta placa, em forma de losango amarelo, tem a função de:",
   "a": [
    "Alertar sobre um perigo à frente",
    "Indicar um serviço auxiliar próximo",
    "Proibir o trânsito de caminhões",
    "Regulamentar a velocidade máxima"
   ],
   "c": 0,
   "e": "Placas amarelas em losango são de advertência: avisam o condutor sobre perigos ou mudanças na via, como esta lombada.",
   "placa": "lombada"
  },
  {
   "m": "Legislação",
   "p": "Um silvo BREVE de apito do agente de trânsito significa:",
   "a": [
    "Pare",
    "Acenda os faróis",
    "Siga",
    "Diminua a marcha"
   ],
   "c": 2,
   "e": "Pelo Anexo II do CTB: um silvo breve = SIGA; dois silvos breves = PARE; um silvo longo = DIMINUA A MARCHA."
  },
  {
   "m": "Legislação",
   "p": "O agente faz o gesto de braço levantado (parada para todos) quando seu veículo já está no meio do cruzamento. Você deve:",
   "a": [
    "Parar imediatamente onde está",
    "Concluir a travessia do cruzamento",
    "Ligar o pisca-alerta e aguardar",
    "Dar ré para sair do cruzamento"
   ],
   "c": 1,
   "e": "Pelo Anexo II do CTB, quando esse gesto é feito em interseções, os veículos que já estão nela não são obrigados a parar. Parar no meio bloquearia o cruzamento."
  },
  {
   "m": "Legislação",
   "p": "Deixar de guardar distância de segurança lateral e frontal em relação aos outros veículos é infração:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "Art. 192: não manter a distância de segurança lateral e frontal é infração grave (5 pontos). A distância deve considerar velocidade, clima e condições da via."
  },
  {
   "m": "Legislação",
   "p": "A contagem de pontos para a suspensão do direito de dirigir considera as infrações cometidas no período de:",
   "a": [
    "12 meses",
    "5 anos",
    "Toda a vida do condutor",
    "24 meses"
   ],
   "c": 0,
   "e": "Art. 261, I: os limites de 20, 30 ou 40 pontos são verificados dentro de um período de 12 meses."
  },
  {
   "m": "Legislação",
   "p": "Em uma via com esta placa, um carro é flagrado com velocidade considerada (já descontada a tolerância) de 80 km/h. A infração é:",
   "a": [
    "Leve",
    "Média",
    "Grave",
    "Gravíssima"
   ],
   "c": 2,
   "e": "A placa limita a 60 km/h. 80 km/h é 33% acima (20/60). Como fica entre 20% e 50%, a infração é grave (art. 218, II).",
   "placa": "vel_max_60"
  },
  {
   "m": "Direção defensiva",
   "p": "Um motorista olhando o painel do som por 2 segundos a 72 km/h (20 m/s) percorre, sem olhar a via, cerca de:",
   "a": [
    "4 metros",
    "10 metros",
    "40 metros",
    "100 metros"
   ],
   "c": 2,
   "e": "20 metros por segundo vezes 2 segundos = 40 metros. Basta um olhar desviado para percorrer quase meio quarteirão sem ver nada."
  },
  {
   "m": "Direção defensiva",
   "p": "O momento correto de ajustar banco e retrovisores é:",
   "a": [
    "Antes de colocar o veículo em movimento",
    "Sempre que parar no semáforo vermelho",
    "Somente na hora de estacionar ou fazer baliza",
    "Com o carro em movimento, na primeira reta do trajeto"
   ],
   "c": 0,
   "e": "Ajustes com o carro andando tiram a atenção da via. Regule banco, volante e espelhos antes de sair."
  },
  {
   "m": "Direção defensiva",
   "p": "Congestionamento e horário de pico com grande movimento de veículos são condições adversas de:",
   "a": [
    "Trânsito",
    "Veículo",
    "Tempo",
    "Via"
   ],
   "c": 0,
   "e": "Condição adversa de trânsito é o volume e o comportamento do fluxo: engarrafamentos, horários de pico, saída de escolas e eventos."
  },
  {
   "m": "Direção defensiva",
   "p": "O horário do amanhecer e do entardecer é perigoso para dirigir principalmente porque:",
   "a": [
    "O asfalto fica sempre molhado de orvalho nesse horário",
    "A penumbra dificulta enxergar e ser visto",
    "Os semáforos são desligados nesse horário em muitas cidades",
    "É proibido acender o farol antes de escurecer totalmente"
   ],
   "c": 1,
   "e": "Na penumbra os olhos têm dificuldade de se adaptar e veículos, pedestres e ciclistas ficam pouco visíveis. Acenda os faróis e redobre a atenção."
  },
  {
   "m": "Direção defensiva",
   "p": "O passageiro do banco traseiro sem cinto, numa colisão frontal:",
   "a": [
    "Não corre risco, pois está longe do para-brisa",
    "Fica protegido pelo encosto do banco da frente",
    "Pode ser arremessado contra quem está na frente",
    "Fica protegido pelo airbag do banco dianteiro"
   ],
   "c": 2,
   "e": "Numa batida, o corpo continua em movimento na velocidade do carro. Sem cinto, o passageiro de trás vira um 'projétil' e pode ferir gravemente quem está na frente."
  },
  {
   "m": "Direção defensiva",
   "p": "Ao sair de um túnel escuro para um local muito claro, é normal que o motorista:",
   "a": [
    "Precise ligar o farol alto para enxergar a pista",
    "Enxergue melhor imediatamente, sem nenhum ajuste",
    "Fique ofuscado até os olhos se adaptarem",
    "Não sinta diferença nenhuma na sua visão"
   ],
   "c": 2,
   "e": "Os olhos levam um tempo para se adaptar às mudanças bruscas de luz. Ao entrar e sair de túneis, reduza a velocidade e mantenha distância até a visão se ajustar."
  },
  {
   "m": "Direção defensiva",
   "p": "Dirigir com o encosto do banco muito reclinado é perigoso porque:",
   "a": [
    "Deixa o motorista mais alerta e descansado",
    "O corpo pode escorregar por baixo do cinto",
    "Melhora a visão pelos retrovisores laterais",
    "Faz o airbag abrir mais rápido numa batida"
   ],
   "c": 1,
   "e": "Com o encosto muito deitado, o cinto não segura o corpo corretamente (o corpo 'mergulha' por baixo dele) e os braços ficam esticados demais para controlar o volante."
  },
  {
   "m": "Direção defensiva",
   "p": "Em pista molhada, o motociclista deve:",
   "a": [
    "Reduzir a velocidade, aumentar a distância e frear com suavidade",
    "Usar só o freio dianteiro, com força",
    "Inclinar mais a moto nas curvas",
    "Andar colado no veículo da frente para seguir seu rastro"
   ],
   "c": 0,
   "e": "A aderência do pneu cai muito na chuva. Freadas bruscas ou inclinação exagerada podem derrubar a moto. Velocidade menor e freio usado de forma progressiva são a regra."
  },
  {
   "m": "Primeiros socorros",
   "p": "Sangue saindo pelo ouvido ou pelo nariz após uma batida forte na cabeça pode indicar:",
   "a": [
    "Que a vítima teve só uma reação alérgica ao pó do airbag",
    "Que a vítima está com a pressão um pouco baixa",
    "Apenas um pequeno corte, sem importância",
    "Lesão grave na cabeça, exigindo socorro especializado"
   ],
   "c": 3,
   "e": "Sangue ou líquido saindo pelo ouvido ou nariz após trauma pode indicar fratura de crânio. Não tampe, mantenha a vítima imóvel e chame o 192."
  },
  {
   "m": "Primeiros socorros",
   "p": "São sinais de estado de choque em uma vítima:",
   "a": [
    "Riso nervoso e aumento da força muscular",
    "Pele fria e úmida, palidez, pulso rápido e fraco",
    "Pele quente e vermelha, com pulso lento, cheio e forte",
    "Fome, sono profundo e pele seca"
   ],
   "c": 1,
   "e": "No choque, o corpo não recebe sangue suficiente: pele fria e pegajosa, palidez, suor frio, pulso rápido e fraco, respiração rápida e sede."
  },
  {
   "m": "Primeiros socorros",
   "p": "Ao condutor envolvido em acidente com vítima que presta pronto e integral socorro, o CTB garante que:",
   "a": [
    "Não será preso em flagrante nem terá de pagar fiança",
    "Terá a CNH renovada automaticamente",
    "Não precisará prestar depoimento à polícia",
    "Ficará isento de qualquer processo, multa ou punição"
   ],
   "c": 0,
   "e": "O art. 301 do CTB estimula o socorro: quem presta pronto e integral socorro à vítima não é preso em flagrante nem paga fiança."
  },
  {
   "m": "Primeiros socorros",
   "p": "Em um sangramento na perna, sem suspeita de fratura, além da compressão direta o leigo pode:",
   "a": [
    "Aplicar álcool sobre o ferimento",
    "Elevar a perna acima do nível do coração",
    "Abaixar a perna para o sangue escorrer",
    "Massagear a perna para ativar a circulação"
   ],
   "c": 1,
   "e": "Elevar o membro, se não houver fratura, ajuda a diminuir o sangramento, junto com a compressão direta. A medida principal é sempre a compressão direta firme; elevar o membro é complementar."
  },
  {
   "m": "Meio ambiente",
   "p": "A exposição constante ao barulho excessivo do trânsito pode causar:",
   "a": [
    "Redução do consumo de combustível",
    "Melhora da concentração",
    "Estresse, irritação e perda de audição",
    "Aumento da visão noturna"
   ],
   "c": 2,
   "e": "Ruído em excesso é poluição sonora: provoca estresse, insônia, irritação e, com o tempo, perda auditiva."
  },
  {
   "m": "Meio ambiente",
   "p": "O dióxido de carbono (CO2) emitido pelos veículos está mais ligado a qual problema ambiental?",
   "a": [
    "Ferrugem precoce na lataria dos veículos",
    "Formação de chuva de granizo nas cidades",
    "Aumento do efeito estufa e aquecimento global",
    "Desgaste acelerado do asfalto das rodovias"
   ],
   "c": 2,
   "e": "O CO2 é o principal gás de efeito estufa liberado na queima de combustíveis. Não confunda com o CO (monóxido), que é o gás tóxico."
  },
  {
   "m": "Meio ambiente",
   "p": "Antes de abrir a porta do veículo estacionado, o condutor e os passageiros devem:",
   "a": [
    "Abrir rapidamente, para não atrapalhar o trânsito",
    "Abrir sempre pelo lado da rua, que é mais largo",
    "Certificar-se de que não há perigo para outros usuários",
    "Buzinar antes, avisando que vão descer do carro"
   ],
   "c": 2,
   "e": "O CTB (art. 49) manda verificar antes se abrir a porta ou descer não oferece perigo. A porta aberta de repente é causa comum de acidente com ciclistas."
  },
  {
   "m": "Mecânica básica",
   "p": "A principal função do óleo lubrificante do motor é:",
   "a": [
    "Aumentar a pressão do sistema de freios",
    "Limpar o para-brisa junto com o limpador",
    "Esfriar o ar que entra na cabine do veículo",
    "Reduzir o atrito e o desgaste entre as peças móveis"
   ],
   "c": 3,
   "e": "O óleo forma uma película entre as peças, reduz atrito e desgaste e ainda ajuda a resfriar e limpar o motor."
  },
  {
   "m": "Mecânica básica",
   "p": "Colocar óleo acima da marca máxima da vareta:",
   "a": [
    "Não faz diferença, pois o excesso evapora logo",
    "Dispensa a próxima troca de óleo e de filtro",
    "Melhora a lubrificação e por isso é recomendado",
    "É prejudicial e pode causar vazamentos e danos"
   ],
   "c": 3,
   "e": "Óleo em excesso aumenta a pressão interna, pode forçar retentores e juntas e gerar vazamentos. O certo é ficar entre MIN e MAX."
  },
  {
   "m": "Mecânica básica",
   "p": "O sistema ABS tem como objetivo:",
   "a": [
    "Dispensar a manutenção periódica dos freios",
    "Aumentar a velocidade máxima do veículo em retas",
    "Reduzir o consumo de combustível nas frenagens",
    "Impedir o travamento das rodas em frenagens fortes"
   ],
   "c": 3,
   "e": "Sem rodas travadas o motorista consegue desviar enquanto freia. O ABS não faz o carro parar em espaço sempre menor."
  }
 ]
});

window.FAIXAS = [{"n": 1, "t": "Boas-vindas", "src": "audio/faixa_01.mp3", "d": 56}, {"n": 2, "t": "Legislação, parte 1", "src": "audio/faixa_02.mp3", "d": 367}, {"n": 3, "t": "Legislação, parte 2", "src": "audio/faixa_03.mp3", "d": 400}, {"n": 4, "t": "Direção defensiva", "src": "audio/faixa_04.mp3", "d": 309}, {"n": 5, "t": "Primeiros socorros", "src": "audio/faixa_05.mp3", "d": 233}, {"n": 6, "t": "Meio ambiente e mecânica", "src": "audio/faixa_06.mp3", "d": 306}, {"n": 7, "t": "Revisão relâmpago", "src": "audio/faixa_07.mp3", "d": 190}];
window.AULAS_PRATICA = [{"n": 1, "t": "A prova nova, do começo ao fim", "src": "video/aula_1.mp4", "capa": "video/aula_1.jpg", "d": 66}, {"n": 2, "t": "A conta dos 10 pontos", "src": "video/aula_2.mp4", "capa": "video/aula_2.jpg", "d": 61}, {"n": 3, "t": "PARE, semáforo e pedestre", "src": "video/aula_3.mp4", "capa": "video/aula_3.jpg", "d": 65}, {"n": 4, "t": "Conversões, rotatória e ciclistas", "src": "video/aula_4.mp4", "capa": "video/aula_4.jpg", "d": 71}, {"n": 5, "t": "O estacionamento final", "src": "video/aula_5.mp4", "capa": "video/aula_5.jpg", "d": 78}, {"n": 6, "t": "No dia da prova", "src": "video/aula_6.mp4", "capa": "video/aula_6.jpg", "d": 76}];