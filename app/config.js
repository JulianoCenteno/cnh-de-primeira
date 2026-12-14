// Configuração do app CNH de Primeira.
// Supabase vazio = MODO DE TESTE (qualquer e-mail entra; o plano é escolhido na tela de login ou por ?plano=basico|completo|tudo).
window.APP_CONFIG = {
  supabaseUrl: 'https://ugspxkamxdvqgmnjbmdb.supabase.co',
  supabaseKey: 'sb_publishable_uXHklW9jalciqmZQBLfUdQ_2uNETJ7g', // chave publishable (anon), nunca a service_role
  instagram: '',            // ex.: https://instagram.com/cnhdeprimeira
  suporte: '',              // ex.: https://wa.me/5511999999999 ou mailto:suporte@...
  // Links de checkout (Digital Hub) usados nos botões da vitrine. Vazio = botão mostra "em breve" (ou libera, no modo de teste).
  checkout: {
    completo: '',           // upgrade Básico -> Completo (R$ 9,90)
    vespera: '',
    flashcards: '',
    audio: '',
    baliza: '',
    recem: '',
    leve5: '',              // os 5 extras juntos (R$ 12,90)
    turbo: '',              // Simulado Ilimitado anual (R$ 47,90/ano)
    turbo_mensal: '',       // Simulado Ilimitado mensal (R$ 9,90/mês)
    pratica: '',            // Prova Prática Aprovada: vídeo-aulas + guia (upsell 1, R$ 27,90)
    pratica_pdf: ''         // só o guia ilustrado em PDF (downsell 1, R$ 17,90)
  }
};
