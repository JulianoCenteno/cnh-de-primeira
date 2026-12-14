// Biblioteca de placas desenhadas em SVG. Chave -> { nome (significado correto), svg }
(function () {
  const RED = "#C8102E";
  const circ = (inner, barra = true) => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#fff" stroke="${RED}" stroke-width="9"/>${inner}${barra ? `<line x1="19" y1="19" x2="81" y2="81" stroke="${RED}" stroke-width="9"/>` : ""}</svg>`;
  const los = (inner) => `<svg viewBox="0 0 100 100"><rect x="17" y="17" width="66" height="66" rx="4" transform="rotate(45 50 50)" fill="#FFD200" stroke="#111" stroke-width="3"/>${inner}</svg>`;
  const seta = (d) => `<path d="${d}" fill="none" stroke="#111" stroke-width="8" stroke-linejoin="round"/>`;
  const ponta = (pts) => `<polygon points="${pts}" fill="#111"/>`;

  window.PLACAS = {
    pare: { nome: "Parada obrigatória (R-1)", svg: `<svg viewBox="0 0 100 100"><polygon points="30,2 70,2 98,30 98,70 70,98 30,98 2,70 2,30" fill="${RED}" stroke="#fff" stroke-width="3"/><polygon points="30,2 70,2 98,30 98,70 70,98 30,98 2,70 2,30" fill="none" stroke="#999" stroke-width=".8"/><text x="50" y="61" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-size="28" fill="#fff">PARE</text></svg>` },
    de_preferencia: { nome: "Dê a preferência (R-2)", svg: `<svg viewBox="0 0 100 100"><polygon points="4,8 96,8 50,94" fill="#fff" stroke="${RED}" stroke-width="10" stroke-linejoin="round"/></svg>` },
    sentido_proibido: { nome: "Sentido proibido (R-3)", svg: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="${RED}"/><rect x="18" y="42" width="64" height="16" fill="#fff"/></svg>` },
    proibido_virar_esq: { nome: "Proibido virar à esquerda (R-4a)", svg: circ(seta("M60 82 V45 H32") + ponta("22,45 38,33 38,57"), true) },
    proibido_virar_dir: { nome: "Proibido virar à direita (R-4b)", svg: circ(seta("M40 82 V45 H68") + ponta("78,45 62,33 62,57"), true) },
    proibido_retornar_esq: { nome: "Proibido retornar à esquerda (R-5a)", svg: circ(seta("M62 82 V40 A12 12 0 0 0 38 40 V62") + ponta("38,74 26,58 50,58"), true) },
    proibido_estacionar: { nome: "Proibido estacionar (R-6a)", svg: circ(`<text x="50" y="66" text-anchor="middle" font-family="Arial" font-weight="700" font-size="46" fill="#111">E</text>`, true) },
    estacionamento_regulamentado: { nome: "Estacionamento regulamentado (R-6b)", svg: circ(`<text x="50" y="66" text-anchor="middle" font-family="Arial" font-weight="700" font-size="46" fill="#111">E</text>`, false) },
    proibido_parar_estacionar: { nome: "Proibido parar e estacionar (R-6c)", svg: circ(`<text x="50" y="66" text-anchor="middle" font-family="Arial" font-weight="700" font-size="46" fill="#111">E</text><line x1="19" y1="81" x2="81" y2="19" stroke="${RED}" stroke-width="9"/>`, true) },
    vel_max_60: { nome: "Velocidade máxima permitida: 60 km/h (R-19)", svg: circ(`<text x="50" y="58" text-anchor="middle" font-family="Arial" font-weight="700" font-size="34" fill="#111">60</text><text x="50" y="76" text-anchor="middle" font-family="Arial" font-weight="700" font-size="13" fill="#111">km/h</text>`, false) },
    semaforo_frente: { nome: "Semáforo à frente (advertência)", svg: los(`<rect x="40" y="27" width="20" height="46" rx="4" fill="#111"/><circle cx="50" cy="36" r="5.5" fill="#E11"/><circle cx="50" cy="50" r="5.5" fill="#FB0"/><circle cx="50" cy="64" r="5.5" fill="#1A4"/>`) },
    lombada: { nome: "Saliência ou lombada (advertência)", svg: los(`<path d="M24 62 H36 Q50 38 64 62 H76" fill="none" stroke="#111" stroke-width="6"/><rect x="24" y="62" width="52" height="5" fill="#111"/>`) },
    curva_dir: { nome: "Curva acentuada à direita (advertência)", svg: los(seta("M42 76 V50 Q42 38 56 38") + ponta("66,38 54,28 54,48")) },
    curva_esq: { nome: "Curva acentuada à esquerda (advertência)", svg: los(seta("M58 76 V50 Q58 38 44 38") + ponta("34,38 46,28 46,48")) },
    cruzamento: { nome: "Cruzamento de vias (advertência)", svg: los(`<rect x="45" y="24" width="10" height="52" fill="#111"/><rect x="24" y="45" width="52" height="10" fill="#111"/>`) },

    // ---- regulamentação (obrigação: sem tarja) ----
    vire_esq: { nome: "Vire à esquerda (obrigatório)", svg: circ(seta("M58 80 V48 H34") + ponta("24,48 40,36 40,60"), false) },
    vire_dir: { nome: "Vire à direita (obrigatório)", svg: circ(seta("M42 80 V48 H66") + ponta("76,48 60,36 60,60"), false) },
    siga_em_frente: { nome: "Siga em frente (obrigatório)", svg: circ(seta("M50 80 V34") + ponta("50,22 38,38 62,38"), false) },
    duplo_sentido: { nome: "Duplo sentido de circulação (R-28)", svg: circ(seta("M38 78 V34") + ponta("38,22 28,38 48,38") + seta("M62 22 V66") + ponta("62,78 52,62 72,62"), false) },
    altura_max: { nome: "Altura máxima permitida (R-15)", svg: circ(`${ponta("50,14 42,26 58,26")}${ponta("50,86 42,74 58,74")}<text x="50" y="59" text-anchor="middle" font-family="Arial" font-weight="700" font-size="24" fill="#111">3,5 m</text>`, false) },
    peso_max: { nome: "Peso bruto total máximo permitido (R-14)", svg: circ(`<text x="50" y="61" text-anchor="middle" font-family="Arial" font-weight="700" font-size="32" fill="#111">10 t</text>`, false) },
    proibido_buzinar: { nome: "Proibido acionar buzina ou sinal sonoro (R-20)", svg: circ(`<polygon points="26,44 40,44 66,30 66,70 40,56 26,56" fill="#111"/><rect x="66" y="40" width="7" height="20" fill="#111"/>`, true) },
    proibido_bicicletas: { nome: "Proibido trânsito de bicicletas (R-12)", svg: circ(`<g fill="none" stroke="#111" stroke-width="4"><circle cx="32" cy="60" r="11"/><circle cx="68" cy="60" r="11"/><path d="M32 60 L44 42 H62 L68 60 M44 42 L52 60 L62 42 M40 36 H50"/></g>`, true) },

    // ---- advertência (losango amarelo) ----
    pista_sinuosa: { nome: "Pista sinuosa à direita (advertência)", svg: los(seta("M44 78 Q36 66 46 58 Q58 50 48 42 Q40 36 52 32") + ponta("62,28 48,24 54,38")) },
    estreitamento: { nome: "Estreitamento de pista ao centro (advertência)", svg: los(`<path d="M36 76 V60 L42 48 V26 M64 76 V60 L58 48 V26" fill="none" stroke="#111" stroke-width="6"/>`) },
    mao_dupla: { nome: "Sentido duplo / mão dupla adiante (advertência)", svg: los(seta("M42 76 V38") + ponta("42,28 34,40 50,40") + seta("M58 26 V62") + ponta("58,72 50,60 66,60")) },
    parada_frente: { nome: "Parada obrigatória à frente (advertência)", svg: los(`<polygon points="44,30 56,30 66,40 66,52 56,62 44,62 34,52 34,40" fill="${RED}"/><rect x="47" y="64" width="6" height="14" fill="#111"/>`) },
    obras: { nome: "Obras (sinalização temporária, fundo laranja)", svg: `<svg viewBox="0 0 100 100"><rect x="17" y="17" width="66" height="66" rx="4" transform="rotate(45 50 50)" fill="#F47B20" stroke="#111" stroke-width="3"/><text x="50" y="57" text-anchor="middle" font-family="Arial" font-weight="900" font-size="17" fill="#111">OBRAS</text></svg>` },
    passagem_nivel: { nome: "Cruz de Santo André: passagem de nível (linha de trem)", svg: `<svg viewBox="0 0 100 100"><g transform="rotate(35 50 50)"><rect x="8" y="41" width="84" height="18" fill="#fff" stroke="${RED}" stroke-width="5"/></g><g transform="rotate(-35 50 50)"><rect x="8" y="41" width="84" height="18" fill="#fff" stroke="${RED}" stroke-width="5"/></g></svg>` },

    // ---- indicação, serviços, turísticas e educativas ----
    indicacao_direcao: { nome: "Indicação de direção (fundo verde)", svg: `<svg viewBox="0 0 100 100"><rect x="4" y="24" width="92" height="52" rx="5" fill="#0B7A3E" stroke="#fff" stroke-width="3"/><text x="40" y="57" text-anchor="middle" font-family="Arial" font-weight="700" font-size="17" fill="#fff">Centro</text>${`<path d="M68 50 H84" stroke="#fff" stroke-width="5"/><polygon points="90,50 80,42 80,58" fill="#fff"/>`}</svg>` },
    servico_hospital: { nome: "Serviço auxiliar: hospital (fundo azul)", svg: `<svg viewBox="0 0 100 100"><rect x="10" y="10" width="80" height="80" rx="6" fill="#1452A8"/><rect x="24" y="24" width="52" height="52" fill="#fff"/><text x="50" y="68" text-anchor="middle" font-family="Arial" font-weight="900" font-size="44" fill="#1452A8">H</text></svg>` },
    servico_posto: { nome: "Serviço auxiliar: abastecimento (fundo azul)", svg: `<svg viewBox="0 0 100 100"><rect x="10" y="10" width="80" height="80" rx="6" fill="#1452A8"/><rect x="24" y="24" width="52" height="52" fill="#fff"/><rect x="34" y="34" width="20" height="34" fill="#111"/><rect x="38" y="38" width="12" height="9" fill="#fff"/><path d="M54 42 H60 V62 H66 V40" fill="none" stroke="#111" stroke-width="3"/></svg>` },
    turistica: { nome: "Atrativo turístico (fundo marrom)", svg: `<svg viewBox="0 0 100 100"><rect x="4" y="24" width="92" height="52" rx="5" fill="#7A4A1E" stroke="#fff" stroke-width="3"/><text x="50" y="57" text-anchor="middle" font-family="Arial" font-weight="700" font-size="16" fill="#fff">Museu  →</text></svg>` },
    educativa: { nome: "Placa educativa (fundo branco, letras pretas)", svg: `<svg viewBox="0 0 100 100"><rect x="4" y="22" width="92" height="56" rx="4" fill="#fff" stroke="#111" stroke-width="3"/><text x="50" y="46" text-anchor="middle" font-family="Arial" font-weight="700" font-size="10.5" fill="#111">USE O CINTO</text><text x="50" y="62" text-anchor="middle" font-family="Arial" font-weight="700" font-size="10.5" fill="#111">DE SEGURANÇA</text></svg>` },
  };
})();
