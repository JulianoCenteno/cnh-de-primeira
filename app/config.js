// Configuração do app CNH de Primeira.
// Supabase vazio = MODO DE TESTE (qualquer e-mail entra; o plano é escolhido na tela de login ou por ?plano=basico|completo|tudo).
window.APP_CONFIG = {
  supabaseUrl: 'https://ugspxkamxdvqgmnjbmdb.supabase.co',
  supabaseKey: 'sb_publishable_uXHklW9jalciqmZQBLfUdQ_2uNETJ7g', // chave publishable (anon), nunca a service_role
  instagram: '',            // ex.: https://instagram.com/cnhdeprimeira
  suporte: 'mailto:digitalmaker23@gmail.com',              // ex.: https://wa.me/5511999999999 ou mailto:suporte@...
  // Links de checkout (Digital Hub) usados nos botões da vitrine. Vazio = botão mostra "em breve" (ou libera, no modo de teste).
  checkout: {
    completo: 'https://appdigitalhub.com.br/c/BEEF9CD6',           // upgrade Básico -> Completo (R$ 12,90)
    vespera: 'https://appdigitalhub.com.br/c/952CF7F3',
    flashcards: 'https://appdigitalhub.com.br/c/A2324505',
    audio: 'https://appdigitalhub.com.br/c/50199DD9',
    baliza: 'https://appdigitalhub.com.br/c/488381FF',
    recem: 'https://appdigitalhub.com.br/c/A62DA195',
    leve5: 'https://appdigitalhub.com.br/c/8B400403',              // os 5 extras juntos (R$ 12,90)
    turbo: 'https://appdigitalhub.com.br/c/BFB78778',              // Simulado Ilimitado anual (R$ 47,90/ano)
    turbo_mensal: 'https://appdigitalhub.com.br/c/B87D5A4F',       // Simulado Ilimitado mensal (R$ 9,90/mês)
    pratica: 'https://appdigitalhub.com.br/c/6DA24AAE',            // Prova Prática Aprovada: vídeo-aulas + guia (upsell 1, R$ 27,90)
    pratica_pdf: 'https://appdigitalhub.com.br/c/1EBCA761'         // só o guia ilustrado em PDF (downsell 1, R$ 17,90)
  }
};
