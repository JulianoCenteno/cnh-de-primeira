// Configuração do app CNH de Primeira.
// Supabase vazio = MODO DE TESTE (qualquer e-mail entra; o plano é escolhido na tela de login ou por ?plano=basico|completo|tudo).
window.APP_CONFIG = {
  supabaseUrl: 'https://ugspxkamxdvqgmnjbmdb.supabase.co',
  supabaseKey: 'sb_publishable_uXHklW9jalciqmZQBLfUdQ_2uNETJ7g', // chave publishable (anon), nunca a service_role
  instagram: '',            // ex.: https://instagram.com/cnhdeprimeira
  suporte: 'mailto:alexsoares1988@gmail.com',              // ex.: https://wa.me/5511999999999 ou mailto:suporte@...
  // Links de checkout (Digital Hub) usados nos botões da vitrine. Vazio = botão mostra "em breve" (ou libera, no modo de teste).
  checkout: {
    completo: 'https://appdigitalhub.com.br/c/12C1FC70',           // upgrade Básico -> Completo (R$ 9,90)
    vespera: 'https://appdigitalhub.com.br/c/C11A93BE',
    flashcards: 'https://appdigitalhub.com.br/c/C5220185',
    audio: 'https://appdigitalhub.com.br/c/6C02B6D6',
    baliza: 'https://appdigitalhub.com.br/c/3E7C7031',
    recem: 'https://appdigitalhub.com.br/c/639CF459',
    leve5: 'https://appdigitalhub.com.br/c/1FC8EDD9',              // os 5 extras juntos (R$ 12,90)
    turbo: 'https://appdigitalhub.com.br/c/3732A03C',              // Simulado Ilimitado anual (R$ 47,90/ano)
    turbo_mensal: 'https://appdigitalhub.com.br/c/B4BECEA4',       // Simulado Ilimitado mensal (R$ 9,90/mês)
    pratica: 'https://appdigitalhub.com.br/c/418CDD37',            // Prova Prática Aprovada: vídeo-aulas + guia (upsell 1, R$ 27,90)
    pratica_pdf: 'https://appdigitalhub.com.br/c/90F6510A'         // só o guia ilustrado em PDF (downsell 1, R$ 17,90)
  }
};
