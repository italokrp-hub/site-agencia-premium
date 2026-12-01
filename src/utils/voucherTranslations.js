export const SUPPORTED_VOUCHER_LANGS = ['pt', 'en', 'es', 'fr'];

export const VOUCHER_LANGUAGE_OPTIONS = [
  { code: 'pt', flag: '🇧🇷', label: 'PT', name: 'Português' },
  { code: 'en', flag: '🇺🇸', label: 'EN', name: 'English' },
  { code: 'es', flag: '🇪🇸', label: 'ES', name: 'Español' },
  { code: 'fr', flag: '🇫🇷', label: 'FR', name: 'Français' },
];

/**
 * Normalizes a language string (e.g. 'en-US', 'PT', 'fr_FR') into one of
 * the supported voucher language codes ('pt' | 'en' | 'es' | 'fr') or null.
 */
export function normalizeVoucherLang(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const clean = raw.trim().toLowerCase().split(/[-_]/)[0];
  return SUPPORTED_VOUCHER_LANGS.includes(clean) ? clean : null;
}

export const VOUCHER_TRANSLATIONS = {
  pt: {
    loading: 'Carregando Voucher Oficial...',
    notFoundTitle: 'Reserva Não Encontrada',
    notFoundDescription:
      'Não foi localizado nenhum agendamento registrado com o código fornecido. Verifique se o código está correto ou entre em contato com nossa equipe de suporte.',
    locatorLabel: 'Localizador:',
    backToSite: 'Voltar ao Site',
    whatsappSupport: 'Suporte WhatsApp',
    vipConcierge: 'Concierge WhatsApp',
    downloadPdf: 'Baixar Voucher (PDF)',
    downloadingPdf: 'Baixando PDF...',
    print: 'Imprimir',
    sendByEmail: 'Enviar por E-mail',
    sendByEmailTitle: 'Disparar voucher oficial por e-mail',
    pendingPdfConfirm:
      'Atenção: Este voucher ainda está PENDENTE DE PAGAMENTO e não é válido para embarque. Deseja baixar a versão provisória mesmo assim?',

    headerSubtitlePending: 'VOUCHER PROVISÓRIO — AGUARDANDO CONFIRMAÇÃO DO PAGAMENTO',
    headerSubtitleConfirmed: 'VOUCHER OFICIAL DE RESERVA E EMBARQUE',
    headerLocatorTitle: 'CÓDIGO LOCALIZADOR',

    statusCancelled: 'RESERVA CANCELADA',
    statusPaidInFull: 'QUITADA · 100% PAGO',
    statusPartialPaid: 'CONFIRMADA · SINAL PAGO ({pct}%)',
    statusConfirmed: 'RESERVA CONFIRMADA',
    statusPending: 'PENDENTE · AGUARDANDO PAGAMENTO',
    issuedAt: 'Emissão: {date} às {time}',

    cancelledBanner:
      'Esta reserva consta como cancelada. Em caso de dúvidas, entre em contato com nosso suporte.',

    pendingBannerTitle: 'Validação de Pagamento & Comprovante WhatsApp',
    pendingBannerText:
      'Este voucher ainda não é válido para embarque. A vaga e o veículo serão confirmados oficialmente assim que o pagamento for identificado ou mediante envio do comprovante pelo WhatsApp.',
    verifyPaymentNow: 'Verificar Pagamento Agora',
    sendWhatsappProof: 'Enviar Comprovante no WhatsApp',
    paymentConfirmedMsg:
      'Pagamento confirmado com sucesso pelo banco! Voucher oficial ativado.',
    paymentStillPendingMsg:
      'Pagamento ainda não confirmado pelo banco. Se acabou de transferir pelo Pix, aguarde de 5 a 15 segundos para a compensação bancária.',
    paymentCheckErrorMsg:
      'Erro ao verificar status. Tente novamente em alguns segundos.',

    confirmedBanner:
      'Voucher Oficial Ativado & Reserva 100% Garantida com Suporte Operacional',

    conciergeBadge: 'PRÓXIMO PASSO RECOMENDADO',
    conciergeStatusPaidFull: 'Pagamento Confirmado',
    conciergeStatusDeposit: 'Sinal Pago ({pct}%)',
    conciergeStatusConfirmed: 'Reserva Confirmada',
    conciergeTitle: 'Alinhe os detalhes com nosso Concierge 24h',
    conciergeText:
      'Nossa equipe está à disposição no WhatsApp para alinhar seu horário exato de saída, detalhes da hospedagem e tirar qualquer dúvida.',
    conciergeButton: 'Falar com o Concierge no WhatsApp',

    holderSectionTitle: 'DADOS DO TITULAR DA RESERVA',
    fullName: 'Nome Completo',
    phoneWhatsapp: 'Telefone / WhatsApp',
    email: 'E-mail',
    notInformed: 'Não informado',
    companions: 'Acompanhantes',

    servicesSectionTitle: 'RESUMO DO(S) SERVIÇO(S) CONTRATADO(S)',
    packageCount: 'PACOTE COM {count} SERVIÇOS',
    serviceIndexOf: 'SERVIÇO {index} DE {total}',
    transfersGroupTitle: 'Transfers & Translados',
    toursGroupTitle: 'Passeios & Experiências',
    toursGroupNote:
      'Embarque e retorno na mesma hospedagem informada, salvo observação específica.',
    outboundLabel: 'Ida:',
    returnLabel: 'Volta:',
    tripRoundTrip: 'Trecho: Ida e Volta',
    tripOneWay: 'Trecho: Somente Ida',
    departureDateTimeLabel: 'DATA & HORÁRIO DE SAÍDA',
    boardingLocationLabel: 'LOCAL DE EMBARQUE',
    passengersLabel: 'PASSAGEIROS (PAX)',
    vehicleModalityLabel: 'VEÍCULO / MODALIDADE',
    differentDropoff: 'Desembarque diferente:',
    observationLabel: 'Observação:',
    bookingNotesLabel: 'Observações adicionais da reserva:',
    toBeConfirmed: 'A combinar',
    toBeConfirmedDriver: 'A combinar com o motorista',
    timeToBeConfirmed: 'Horário a combinar',
    atTimePrefix: 'às',
    timeSuffix: 'h',

    financialSectionTitle: 'RESUMO FINANCEIRO DA RESERVA',
    totalAmountLabel: 'VALOR TOTAL',
    grossAndDiscount: 'Bruto {gross} · Desc. {discount}',
    amountPaidDepositLabel: 'VALOR PAGO (SINAL {pct}%)',
    amountPaidLabel: 'VALOR PAGO',
    balanceOnBoardingLabel: 'SALDO NO EMBARQUE',
    remainingBalanceNoticePrefix: 'O saldo restante de',
    remainingBalanceNoticeSuffix:
      'deve ser quitado no momento do embarque diretamente com o motorista (PIX, Dinheiro ou Cartão).',

    guidelinesSectionTitle: 'RECOMENDAÇÕES IMPORTANTES DE EMBARQUE',
    guideline1Title: 'Apresentação:',
    guideline1Text:
      'Apresente este voucher (digital ou impresso) ao motorista no embarque.',
    guideline2Title: 'Pontualidade:',
    guideline2Text:
      'Esteja pronto no ponto indicado com 15 minutos de antecedência.',
    guideline3Title: 'Taxa de Turismo:',
    guideline3Text:
      'Mantenha a Taxa de Turismo Sustentável de Jericoacoara paga em mãos.',
    guideline4Title: 'Suporte 24h:',
    guideline4Text: 'Reagendamentos ou suporte via WhatsApp:',

    footerTitle:
      'Jericoacoara Premium | Agência Licenciada & Transportes Credenciados',
    footerSubtitle:
      'CNPJ & CADASTUR Ativos · Atendimento 24 horas: +55 (88) 98846-3182',

    pixTitle: 'Pagamento via Pix',
    pixSubtitle: 'Escaneie o QR Code ou copie a chave abaixo.',
    pixUnavailableQr: 'QR Code indisponível',
    pixCopyPasteTitle: 'Pix Copia e Cola',
    pixUnavailableCode: 'Código indisponível',
    pixCopied: 'Código Copiado!',
    pixCopyBtn: 'Copiar Código Pix',
    pixMissingSession:
      'Os dados do Pix não foram encontrados para esta sessão.',

    emailModalTitle: 'Enviar Voucher Oficial por E-mail',
    emailRecipientLabel: 'E-mail do Destinatário',
    emailRecipientHelp:
      'O e-mail será emitido com o design oficial de luxo e botões diretos de voucher e concierge.',
    emailLangLabel: 'Idioma do E-mail',
    emailInvalidError: 'Por favor, informe um endereço de e-mail válido.',
    emailSuccessMsg: 'Voucher oficial enviado com sucesso para {email}!',
    emailFailMsg: 'Erro ao enviar e-mail. Tente novamente.',
    emailConnError: 'Erro de conexão ao enviar e-mail. Tente novamente.',
    cancel: 'Cancelar',
    sending: 'Enviando...',
    confirmAndSend: 'Confirmar e Enviar',
  },

  en: {
    loading: 'Loading Official Voucher...',
    notFoundTitle: 'Booking Not Found',
    notFoundDescription:
      'No reservation was found for the provided locator code. Please check that the code is correct or contact our support team.',
    locatorLabel: 'Booking Code:',
    backToSite: 'Back to Website',
    whatsappSupport: 'WhatsApp Support',
    vipConcierge: 'VIP Concierge',
    downloadPdf: 'Download Voucher (PDF)',
    downloadingPdf: 'Downloading PDF...',
    print: 'Print',
    sendByEmail: 'Send by Email',
    sendByEmailTitle: 'Send official voucher by email',
    pendingPdfConfirm:
      'Warning: This voucher is still PENDING PAYMENT and is not valid for boarding. Do you want to download the provisional version anyway?',

    headerSubtitlePending: 'PROVISIONAL VOUCHER — AWAITING PAYMENT CONFIRMATION',
    headerSubtitleConfirmed: 'OFFICIAL BOOKING & BOARDING VOUCHER',
    headerLocatorTitle: 'BOOKING LOCATOR',

    statusCancelled: 'BOOKING CANCELLED',
    statusPaidInFull: 'PAID IN FULL · 100% PAID',
    statusPartialPaid: 'CONFIRMED · DEPOSIT PAID ({pct}%)',
    statusConfirmed: 'BOOKING CONFIRMED',
    statusPending: 'PENDING · AWAITING PAYMENT',
    issuedAt: 'Issued: {date} at {time}',

    cancelledBanner:
      'This booking is marked as cancelled. If you have any questions, please contact our support team.',

    pendingBannerTitle: 'Payment Validation & WhatsApp Receipt',
    pendingBannerText:
      'This voucher is not yet valid for boarding. Your spot and vehicle will be officially confirmed as soon as the payment clears or once you send your receipt via WhatsApp.',
    verifyPaymentNow: 'Check Payment Now',
    sendWhatsappProof: 'Send Receipt on WhatsApp',
    paymentConfirmedMsg:
      'Payment confirmed by the bank! Official voucher activated.',
    paymentStillPendingMsg:
      'Payment not yet confirmed by the bank. If you just paid, please wait 5 to 15 seconds for processing.',
    paymentCheckErrorMsg:
      'Error checking payment status. Please try again in a few seconds.',

    confirmedBanner:
      'Official Voucher Activated & 100% Guaranteed Booking with Operational Support',

    conciergeBadge: 'RECOMMENDED NEXT STEP',
    conciergeStatusPaidFull: 'Payment Confirmed',
    conciergeStatusDeposit: 'Deposit Paid ({pct}%)',
    conciergeStatusConfirmed: 'Booking Confirmed',
    conciergeTitle: 'Align Your Reservation with our 24/7 VIP Concierge',
    conciergeText:
      'Our dedicated team is ready on WhatsApp to synchronize your exact pickup time, hotel address, and answer any questions.',
    conciergeButton: 'Speak with Concierge on WhatsApp',

    holderSectionTitle: 'BOOKING HOLDER DETAILS',
    fullName: 'Full Name',
    phoneWhatsapp: 'Phone / WhatsApp',
    email: 'Email',
    notInformed: 'Not provided',
    companions: 'Companions',

    servicesSectionTitle: 'SUMMARY OF CONTRACTED SERVICE(S)',
    packageCount: 'PACKAGE WITH {count} SERVICES',
    serviceIndexOf: 'SERVICE {index} OF {total}',
    transfersGroupTitle: 'Transfers & Shuttles',
    toursGroupTitle: 'Tours & Experiences',
    toursGroupNote:
      'Pickup and drop-off at the same accommodation provided, unless otherwise noted.',
    outboundLabel: 'Outbound:',
    returnLabel: 'Return:',
    tripRoundTrip: 'Route: Round Trip',
    tripOneWay: 'Route: One-Way',
    departureDateTimeLabel: 'DEPARTURE DATE & TIME',
    boardingLocationLabel: 'BOARDING LOCATION',
    passengersLabel: 'PASSENGERS (PAX)',
    vehicleModalityLabel: 'VEHICLE / MODALITY',
    differentDropoff: 'Different drop-off:',
    observationLabel: 'Note:',
    bookingNotesLabel: 'Additional booking notes:',
    toBeConfirmed: 'To be confirmed',
    toBeConfirmedDriver: 'To be arranged with driver',
    timeToBeConfirmed: 'Time TBD',
    atTimePrefix: 'at',
    timeSuffix: '',

    financialSectionTitle: 'BOOKING FINANCIAL SUMMARY',
    totalAmountLabel: 'TOTAL AMOUNT',
    grossAndDiscount: 'Gross {gross} · Disc. {discount}',
    amountPaidDepositLabel: 'AMOUNT PAID ({pct}% DEPOSIT)',
    amountPaidLabel: 'AMOUNT PAID',
    balanceOnBoardingLabel: 'BALANCE ON BOARDING',
    remainingBalanceNoticePrefix: 'The remaining balance of',
    remainingBalanceNoticeSuffix:
      'must be settled upon boarding directly with the driver (PIX, Cash, or Card).',

    guidelinesSectionTitle: 'IMPORTANT BOARDING GUIDELINES',
    guideline1Title: 'Presentation:',
    guideline1Text:
      'Present this voucher (digital or printed) to the driver at boarding.',
    guideline2Title: 'Punctuality:',
    guideline2Text:
      'Be ready at the designated pickup point 15 minutes in advance.',
    guideline3Title: 'Tourism Tax:',
    guideline3Text:
      'Keep the Jericoacoara Sustainable Tourism Tax payment receipt on hand.',
    guideline4Title: '24/7 Support:',
    guideline4Text: 'Rescheduling or assistance via WhatsApp:',

    footerTitle:
      'Jericoacoara Premium | Licensed Agency & Accredited Transport',
    footerSubtitle:
      'Active CNPJ & CADASTUR · 24/7 Assistance: +55 (88) 98846-3182',

    pixTitle: 'Pix Payment',
    pixSubtitle: 'Scan the QR Code or copy the code below.',
    pixUnavailableQr: 'QR Code unavailable',
    pixCopyPasteTitle: 'Pix Copy & Paste',
    pixUnavailableCode: 'Code unavailable',
    pixCopied: 'Code Copied!',
    pixCopyBtn: 'Copy Pix Code',
    pixMissingSession: 'Pix payment details were not found for this session.',

    emailModalTitle: 'Send Official Voucher via Email',
    emailRecipientLabel: 'Recipient Email',
    emailRecipientHelp:
      'The email will be sent with luxury styling and direct voucher and concierge links.',
    emailLangLabel: 'Email Language',
    emailInvalidError: 'Please provide a valid email address.',
    emailSuccessMsg: 'Official voucher successfully sent to {email}!',
    emailFailMsg: 'Failed to send email. Please try again.',
    emailConnError: 'Connection error. Please try again.',
    cancel: 'Cancel',
    sending: 'Sending...',
    confirmAndSend: 'Send Email',
  },

  es: {
    loading: 'Cargando Voucher Oficial...',
    notFoundTitle: 'Reserva No Encontrada',
    notFoundDescription:
      'No se encontró ninguna reserva registrada con el código proporcionado. Verifica que el código sea correcto o ponte en contacto con nuestro equipo de soporte.',
    locatorLabel: 'Localizador:',
    backToSite: 'Volver al Sitio',
    whatsappSupport: 'Soporte WhatsApp',
    vipConcierge: 'Concierge WhatsApp',
    downloadPdf: 'Descargar Voucher (PDF)',
    downloadingPdf: 'Descargando PDF...',
    print: 'Imprimir',
    sendByEmail: 'Enviar por Correo',
    sendByEmailTitle: 'Enviar voucher oficial por correo electrónico',
    pendingPdfConfirm:
      'Atención: Este voucher aún está PENDIENTE DE PAGO y no es válido para embarque. ¿Deseas descargar la versión provisional de todos modos?',

    headerSubtitlePending: 'VOUCHER PROVISIONAL — ESPERANDO CONFIRMACIÓN DE PAGO',
    headerSubtitleConfirmed: 'VOUCHER OFICIAL DE RESERVA Y EMBARQUE',
    headerLocatorTitle: 'CÓDIGO LOCALIZADOR',

    statusCancelled: 'RESERVA CANCELADA',
    statusPaidInFull: 'LIQUIDADA · 100% PAGADO',
    statusPartialPaid: 'CONFIRMADA · SEÑA PAGADA ({pct}%)',
    statusConfirmed: 'RESERVA CONFIRMADA',
    statusPending: 'PENDIENTE · ESPERANDO PAGO',
    issuedAt: 'Emisión: {date} a las {time}',

    cancelledBanner:
      'Esta reserva figura como cancelada. Si tienes dudas, ponte en contacto con nuestro soporte.',

    pendingBannerTitle: 'Validación de Pago y Comprobante por WhatsApp',
    pendingBannerText:
      'Este voucher aún no es válido para embarque. El cupo y el vehículo se confirmarán oficialmente en cuanto se acredite el pago o al enviar el comprobante por WhatsApp.',
    verifyPaymentNow: 'Verificar Pago Ahora',
    sendWhatsappProof: 'Enviar Comprobante por WhatsApp',
    paymentConfirmedMsg:
      '¡Pago confirmado con éxito por el banco! Voucher oficial activado.',
    paymentStillPendingMsg:
      'Pago aún no confirmado por el banco. Si acabas de realizar la transferencia, espera de 5 a 15 segundos para la validación.',
    paymentCheckErrorMsg:
      'Error al verificar el estado. Inténtalo de nuevo en unos segundos.',

    confirmedBanner:
      'Voucher Oficial Activado y Reserva 100% Garantizada con Soporte Operativo',

    conciergeBadge: 'PRÓXIMO PASO RECOMENDADO',
    conciergeStatusPaidFull: 'Pago Confirmado',
    conciergeStatusDeposit: 'Seña Pagada ({pct}%)',
    conciergeStatusConfirmed: 'Reserva Confirmada',
    conciergeTitle: 'Coordina los detalles con nuestro Concierge 24h',
    conciergeText:
      'Nuestro equipo está disponible por WhatsApp para coordinar tu horario exacto de salida, detalles del alojamiento y resolver cualquier duda.',
    conciergeButton: 'Hablar con Concierge en WhatsApp',

    holderSectionTitle: 'DATOS DEL TITULAR DE LA RESERVA',
    fullName: 'Nombre Completo',
    phoneWhatsapp: 'Teléfono / WhatsApp',
    email: 'Correo Electrónico',
    notInformed: 'No informado',
    companions: 'Acompañantes',

    servicesSectionTitle: 'RESUMEN DE SERVICIO(S) CONTRATADO(S)',
    packageCount: 'PAQUETE CON {count} SERVICIOS',
    serviceIndexOf: 'SERVICIO {index} DE {total}',
    transfersGroupTitle: 'Traslados y Transfers',
    toursGroupTitle: 'Paseos y Experiencias',
    toursGroupNote:
      'Recogida y regreso en el mismo alojamiento informado, salvo indicación específica.',
    outboundLabel: 'Ida:',
    returnLabel: 'Vuelta:',
    tripRoundTrip: 'Tramo: Ida y Vuelta',
    tripOneWay: 'Tramo: Solo Ida',
    departureDateTimeLabel: 'FECHA Y HORARIO DE SALIDA',
    boardingLocationLabel: 'LUGAR DE EMBARQUE',
    passengersLabel: 'PASAJEROS (PAX)',
    vehicleModalityLabel: 'VEHÍCULO / MODALIDAD',
    differentDropoff: 'Descenso diferente:',
    observationLabel: 'Observación:',
    bookingNotesLabel: 'Observaciones adicionales de la reserva:',
    toBeConfirmed: 'A confirmar',
    toBeConfirmedDriver: 'A coordinar con el conductor',
    timeToBeConfirmed: 'Horario a confirmar',
    atTimePrefix: 'a las',
    timeSuffix: 'h',

    financialSectionTitle: 'RESUMEN FINANCIERO DE LA RESERVA',
    totalAmountLabel: 'VALOR TOTAL',
    grossAndDiscount: 'Bruto {gross} · Desc. {discount}',
    amountPaidDepositLabel: 'MONTO PAGADO (SEÑA {pct}%)',
    amountPaidLabel: 'MONTO PAGADO',
    balanceOnBoardingLabel: 'SALDO AL EMBARQUE',
    remainingBalanceNoticePrefix: 'El saldo restante de',
    remainingBalanceNoticeSuffix:
      'debe abonarse al momento del embarque directamente al conductor (PIX, Efectivo o Tarjeta).',

    guidelinesSectionTitle: 'RECOMENDACIONES IMPORTANTES DE EMBARQUE',
    guideline1Title: 'Presentación:',
    guideline1Text:
      'Presenta este voucher (digital o impreso) al conductor al embarcar.',
    guideline2Title: 'Puntualidad:',
    guideline2Text:
      'Estate listo en el punto indicado con 15 minutos de anticipación.',
    guideline3Title: 'Tasa de Turismo:',
    guideline3Text:
      'Ten a mano el comprobante de la Tasa de Turismo Sostenible de Jericoacoara.',
    guideline4Title: 'Soporte 24h:',
    guideline4Text: 'Reprogramaciones o soporte vía WhatsApp:',

    footerTitle:
      'Jericoacoara Premium | Agencia Licenciada y Transportes Autorizados',
    footerSubtitle:
      'CNPJ y CADASTUR Activos · Atención 24 horas: +55 (88) 98846-3182',

    pixTitle: 'Pago vía Pix',
    pixSubtitle: 'Escanea el código QR o copia la clave a continuación.',
    pixUnavailableQr: 'Código QR no disponible',
    pixCopyPasteTitle: 'Pix Copia y Pega',
    pixUnavailableCode: 'Código no disponible',
    pixCopied: '¡Código Copiado!',
    pixCopyBtn: 'Copiar Código Pix',
    pixMissingSession:
      'No se encontraron los datos de Pix para esta sesión.',

    emailModalTitle: 'Enviar Voucher Oficial por Correo',
    emailRecipientLabel: 'Correo del Destinatario',
    emailRecipientHelp:
      'El correo se enviará con el diseño oficial y enlaces directos al voucher y concierge.',
    emailLangLabel: 'Idioma del Correo',
    emailInvalidError: 'Por favor, ingresa una dirección de correo válida.',
    emailSuccessMsg: '¡Voucher oficial enviado con éxito a {email}!',
    emailFailMsg: 'Error al enviar el correo. Inténtalo de nuevo.',
    emailConnError: 'Error de conexión al enviar el correo. Inténtalo de nuevo.',
    cancel: 'Cancelar',
    sending: 'Enviando...',
    confirmAndSend: 'Confirmar y Enviar',
  },

  fr: {
    loading: 'Chargement du Bon Officiel...',
    notFoundTitle: 'Réservation Introuvable',
    notFoundDescription:
      'Aucune réservation n’a été trouvée pour le code fourni. Veuillez vérifier votre code ou contacter notre équipe d’assistance.',
    locatorLabel: 'Code de réservation :',
    backToSite: 'Retour au Site',
    whatsappSupport: 'Support WhatsApp',
    vipConcierge: 'Conciergerie WhatsApp',
    downloadPdf: 'Télécharger le Bon (PDF)',
    downloadingPdf: 'Téléchargement...',
    print: 'Imprimer',
    sendByEmail: 'Envoyer par E-mail',
    sendByEmailTitle: 'Envoyer le bon officiel par e-mail',
    pendingPdfConfirm:
      'Attention : Ce bon est encore EN ATTENTE DE PAIEMENT et n’est pas valable pour l’embarquement. Souhaitez-vous télécharger la version provisoire quand même ?',

    headerSubtitlePending: 'BON PROVISOIRE — EN ATTENTE DE CONFIRMATION DE PAIEMENT',
    headerSubtitleConfirmed: 'BON OFFICIEL DE RÉSERVATION ET D’EMBARQUEMENT',
    headerLocatorTitle: 'CODE DE RÉSERVATION',

    statusCancelled: 'RÉSERVATION ANNULÉE',
    statusPaidInFull: 'SOLDÉE · 100% PAYÉ',
    statusPartialPaid: 'CONFIRMÉE · ACOMPTE PAYÉ ({pct}%)',
    statusConfirmed: 'RÉSERVATION CONFIRMÉE',
    statusPending: 'EN ATTENTE · PAIEMENT REQUIS',
    issuedAt: 'Émission : {date} à {time}',

    cancelledBanner:
      'Cette réservation est indiquée comme annulée. Pour toute question, veuillez contacter notre support.',

    pendingBannerTitle: 'Validation du Paiement & Justificatif WhatsApp',
    pendingBannerText:
      'Ce bon n’est pas encore valable pour l’embarquement. La place et le véhicule seront officiellement confirmés dès réception du paiement ou envoi du justificatif sur WhatsApp.',
    verifyPaymentNow: 'Vérifier le Paiement',
    sendWhatsappProof: 'Envoyer le Justificatif sur WhatsApp',
    paymentConfirmedMsg:
      'Paiement confirmé par la banque ! Bon officiel activé.',
    paymentStillPendingMsg:
      'Paiement pas encore confirmé par la banque. Si vous venez d’effectuer le virement, veuillez patienter 5 à 15 secondes.',
    paymentCheckErrorMsg:
      'Erreur lors de la vérification. Veuillez réessayer dans quelques secondes.',

    confirmedBanner:
      'Bon Officiel Activé & Réservation 100% Garantie avec Support Opérationnel',

    conciergeBadge: 'PROCHAINE ÉTAPE RECOMMANDÉE',
    conciergeStatusPaidFull: 'Paiement Confirmé',
    conciergeStatusDeposit: 'Acompte Payé ({pct}%)',
    conciergeStatusConfirmed: 'Réservation Confirmée',
    conciergeTitle: 'Finalisez les détails avec notre Conciergerie 24h/24',
    conciergeText:
      'Notre équipe est disponible sur WhatsApp pour confirmer votre heure exacte de prise en charge, votre hébergement et répondre à vos questions.',
    conciergeButton: 'Parler au Concierge sur WhatsApp',

    holderSectionTitle: 'COORDONNÉES DU TITULAIRE',
    fullName: 'Nom Complet',
    phoneWhatsapp: 'Téléphone / WhatsApp',
    email: 'E-mail',
    notInformed: 'Non renseigné',
    companions: 'Accompagnants',

    servicesSectionTitle: 'RÉSUMÉ DU/DES SERVICE(S) RÉSERVÉ(S)',
    packageCount: 'FORFAIT DE {count} SERVICES',
    serviceIndexOf: 'SERVICE {index} SUR {total}',
    transfersGroupTitle: 'Transferts & Navettes',
    toursGroupTitle: 'Excursions & Expériences',
    toursGroupNote:
      'Prise en charge et retour au même hébergement indiqué, sauf mention spécifique.',
    outboundLabel: 'Aller :',
    returnLabel: 'Retour :',
    tripRoundTrip: 'Trajet : Aller-Retour',
    tripOneWay: 'Trajet : Aller Simple',
    departureDateTimeLabel: 'DATE & HEURE DE DÉPART',
    boardingLocationLabel: 'LIEU D’EMBARQUEMENT',
    passengersLabel: 'PASSAGERS (PAX)',
    vehicleModalityLabel: 'VÉHICULE / MODALITÉ',
    differentDropoff: 'Dépose différente :',
    observationLabel: 'Remarque :',
    bookingNotesLabel: 'Remarques complémentaires de la réservation :',
    toBeConfirmed: 'À confirmer',
    toBeConfirmedDriver: 'À convenir avec le chauffeur',
    timeToBeConfirmed: 'Horaire à confirmer',
    atTimePrefix: 'à',
    timeSuffix: '',

    financialSectionTitle: 'RÉSUMÉ FINANCIER DE LA RÉSERVATION',
    totalAmountLabel: 'MONTANT TOTAL',
    grossAndDiscount: 'Brut {gross} · Rém. {discount}',
    amountPaidDepositLabel: 'MONTANT PAYÉ (ACOMPTE {pct}%)',
    amountPaidLabel: 'MONTANT PAYÉ',
    balanceOnBoardingLabel: 'SOLDE À L’EMBARQUEMENT',
    remainingBalanceNoticePrefix: 'Le solde restant de',
    remainingBalanceNoticeSuffix:
      'doit être réglé au moment de l’embarquement directement auprès du chauffeur (PIX, Espèces ou Carte).',

    guidelinesSectionTitle: 'CONSIGNES IMPORTANTES D’EMBARQUEMENT',
    guideline1Title: 'Présentation :',
    guideline1Text:
      'Présentez ce bon (numérique ou imprimé) au chauffeur lors de l’embarquement.',
    guideline2Title: 'Ponctualité :',
    guideline2Text:
      'Soyez prêt au point de rendez-vous indiqué 15 minutes à l’avance.',
    guideline3Title: 'Taxe de Séjour :',
    guideline3Text:
      'Conservez le justificatif de la Taxe de Tourisme Durable de Jericoacoara à portée de main.',
    guideline4Title: 'Support 24h/24 :',
    guideline4Text: 'Reprogrammation ou assistance via WhatsApp :',

    footerTitle:
      'Jericoacoara Premium | Agence Agréée & Transports Accrédités',
    footerSubtitle:
      'CNPJ & CADASTUR Actifs · Assistance 24h/24 : +55 (88) 98846-3182',

    pixTitle: 'Paiement via Pix',
    pixSubtitle: 'Scannez le QR Code ou copiez le code ci-dessous.',
    pixUnavailableQr: 'QR Code indisponible',
    pixCopyPasteTitle: 'Pix Copier-Coller',
    pixUnavailableCode: 'Code indisponible',
    pixCopied: 'Code Copié !',
    pixCopyBtn: 'Copier le Code Pix',
    pixMissingSession:
      'Les informations Pix sont introuvables pour cette session.',

    emailModalTitle: 'Envoyer le Bon Officiel par E-mail',
    emailRecipientLabel: 'E-mail du Destinataire',
    emailRecipientHelp:
      'L’e-mail sera envoyé avec le design officiel et les liens directs du bon et du concierge.',
    emailLangLabel: 'Langue de l’E-mail',
    emailInvalidError: 'Veuillez saisir une adresse e-mail valide.',
    emailSuccessMsg: 'Bon officiel envoyé avec succès à {email} !',
    emailFailMsg: 'Erreur lors de l’envoi de l’e-mail. Veuillez réessayer.',
    emailConnError: 'Erreur de connexion. Veuillez réessayer.',
    cancel: 'Annuler',
    sending: 'Envoi...',
    confirmAndSend: 'Confirmer et Envoyer',
  },
};

/**
 * Translates a dictionary key with `{placeholder}` interpolation.
 */
export function getVoucherText(lang, key, params = {}) {
  const dict = VOUCHER_TRANSLATIONS[lang] || VOUCHER_TRANSLATIONS.pt;
  let template = dict[key] ?? VOUCHER_TRANSLATIONS.pt[key] ?? key;
  if (typeof template !== 'string') return template;
  Object.entries(params).forEach(([paramKey, value]) => {
    template = template.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(value ?? ''));
  });
  return template;
}

/**
 * Formats an ISO date ('YYYY-MM-DD' or full ISO timestamp) consistently as DD/MM/YYYY.
 */
export function formatVoucherDate(value, lang = 'pt') {
  if (!value) return getVoucherText(lang, 'toBeConfirmed');

  const str = String(value).trim();
  const ymdMatch = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (ymdMatch) {
    return `${ymdMatch[3]}/${ymdMatch[2]}/${ymdMatch[1]}`;
  }

  const parsed = new Date(str);
  if (Number.isNaN(parsed.getTime())) {
    return getVoucherText(lang, 'toBeConfirmed');
  }

  const dd = String(parsed.getDate()).padStart(2, '0');
  const mm = String(parsed.getMonth() + 1).padStart(2, '0');
  const yyyy = parsed.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

/**
 * Formats an ISO timestamp time portion in HH:mm (24h).
 */
export function formatVoucherIssuedTime(value) {
  const parsed = new Date(value || Date.now());
  if (Number.isNaN(parsed.getTime())) return '00:00';
  const hh = String(parsed.getHours()).padStart(2, '0');
  const min = String(parsed.getMinutes()).padStart(2, '0');
  return `${hh}:${min}`;
}

/**
 * Formats passenger counts cleanly in the target language.
 */
export function formatVoucherPax(item = {}, lang = 'pt') {
  const adults = Number(item.pax_adults || 0);
  const children = Number(item.pax_children || 0);
  const total = adults + children > 0 ? adults + children : Number(item.pax || 1);

  const labels = {
    pt: {
      adult: (n) => (n === 1 ? '1 adulto' : `${n} adultos`),
      child: (n) => (n === 1 ? '1 criança' : `${n} crianças`),
      person: (n) => (n === 1 ? '1 passageiro' : `${n} passageiros`),
    },
    en: {
      adult: (n) => (n === 1 ? '1 adult' : `${n} adults`),
      child: (n) => (n === 1 ? '1 child' : `${n} children`),
      person: (n) => (n === 1 ? '1 passenger' : `${n} passengers`),
    },
    es: {
      adult: (n) => (n === 1 ? '1 adulto' : `${n} adultos`),
      child: (n) => (n === 1 ? '1 niño' : `${n} niños`),
      person: (n) => (n === 1 ? '1 pasajero' : `${n} pasajeros`),
    },
    fr: {
      adult: (n) => (n === 1 ? '1 adulte' : `${n} adultes`),
      child: (n) => (n === 1 ? '1 enfant' : `${n} enfants`),
      person: (n) => (n === 1 ? '1 passager' : `${n} passagers`),
    },
  };

  const l = labels[lang] || labels.pt;
  if (adults > 0 && children > 0) {
    return `${l.adult(adults)}, ${l.child(children)}`;
  }
  if (adults > 0 && children === 0) {
    return l.adult(adults);
  }
  return l.person(total);
}

/**
 * Translates standard modality / vehicle tags produced by `formatModalityLabel`.
 */
export function translateModalityLabel(rawLabel, lang = 'pt') {
  if (!rawLabel || lang === 'pt') return rawLabel;

  const replacementsByLang = {
    en: [
      [/\(Privativo Exclusivo\)/gi, '(Private Exclusive)'],
      [/Privativo Exclusivo/gi, 'Private Exclusive'],
      [/\(Privativo\)/gi, '(Private)'],
      [/\bPrivativo\b/gi, 'Private'],
      [/\(Compartilhado\)/gi, '(Shared)'],
      [/Compartilhado/gi, 'Shared'],
      [/Ve[ií]culo 4x4/gi, '4x4 Vehicle'],
      [/Van\s*\/\s*[ÔO]nibus/gi, 'Van / Bus'],
      [/Quadriciclo/gi, 'Quad Bike'],
      [/Helic[oó]ptero/gi, 'Helicopter'],
    ],
    es: [
      [/\(Privativo Exclusivo\)/gi, '(Privado Exclusivo)'],
      [/Privativo Exclusivo/gi, 'Privado Exclusivo'],
      [/\(Privativo\)/gi, '(Privado)'],
      [/\bPrivativo\b/gi, 'Privado'],
      [/\(Compartilhado\)/gi, '(Compartido)'],
      [/Compartilhado/gi, 'Compartido'],
      [/Ve[ií]culo 4x4/gi, 'Vehículo 4x4'],
      [/Van\s*\/\s*[ÔO]nibus/gi, 'Van / Autobús'],
      [/Quadriciclo/gi, 'Cuatriciclo'],
      [/Helic[oó]ptero/gi, 'Helicóptero'],
    ],
    fr: [
      [/\(Privativo Exclusivo\)/gi, '(Privé Exclusif)'],
      [/Privativo Exclusivo/gi, 'Privé Exclusif'],
      [/\(Privativo\)/gi, '(Privé)'],
      [/\bPrivativo\b/gi, 'Privé'],
      [/\(Compartilhado\)/gi, '(Partagé)'],
      [/Compartilhado/gi, 'Partagé'],
      [/Ve[ií]culo 4x4/gi, 'Véhicule 4x4'],
      [/Van\s*\/\s*[ÔO]nibus/gi, 'Van / Bus'],
      [/Quadriciclo/gi, 'Quad'],
      [/Helic[oó]ptero/gi, 'Hélicoptère'],
    ],
  };

  let out = String(rawLabel);
  for (const [pattern, replacement] of replacementsByLang[lang] || []) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

/**
 * Translates standard service titles produced by `formatCleanServiceTitle`.
 */
export function translateServiceTitle(rawTitle, lang = 'pt') {
  if (!rawTitle || lang === 'pt') return rawTitle;

  const replacementsByLang = {
    en: [
      [/\bPasseio Lado Leste\b/gi, 'East Side Tour'],
      [/\bPasseio Lado Oeste\b/gi, 'West Side Tour'],
      [/\bPasseio de UTV\b/gi, 'UTV Tour'],
      [/\bPasseio de Helic[oó]ptero\b/gi, 'Helicopter Tour'],
      [/\bPasseio Leste\b/gi, 'East Tour'],
      [/\bPasseio Oeste\b/gi, 'West Tour'],
      [/\bRoteiros Personalizados\b/gi, 'Custom Itineraries'],
      [/\bRoteiro Personalizado\b/gi, 'Custom Itinerary'],
      [/\bPasseio\b/gi, 'Tour'],
      [/\bTransfer\b/gi, 'Transfer'],
      [/\bTranslado\b/gi, 'Transfer'],
      [/\bLado Leste\b/gi, 'East Side'],
      [/\bLado Oeste\b/gi, 'West Side'],
      [/\bIda e Volta\b/gi, 'Round Trip'],
      [/\bSomente Ida\b/gi, 'One-Way'],
      [/\bSomente Volta\b/gi, 'Return Only'],
      [/\bAeroporto Regional de Cruz\b/gi, 'Cruz Regional Airport'],
      [/\bAeroporto\b/gi, 'Airport'],
      [/\bEstacionamento de Jijoca\b/gi, 'Jijoca Parking'],
      [/\b[ÔO]nibus\/Van Regular\b/gi, 'Regular Bus/Van'],
      [/\bOp[çc][ãa]o Mais Econ[ôo]mica\b/gi, 'Most Economical Option'],
    ],
    es: [
      [/\bPasseio Lado Leste\b/gi, 'Paseo Lado Este'],
      [/\bPasseio Lado Oeste\b/gi, 'Paseo Lado Oeste'],
      [/\bPasseio de UTV\b/gi, 'Paseo en UTV'],
      [/\bPasseio de Helic[oó]ptero\b/gi, 'Paseo en Helicóptero'],
      [/\bPasseio Leste\b/gi, 'Paseo Este'],
      [/\bPasseio Oeste\b/gi, 'Paseo Oeste'],
      [/\bRoteiros Personalizados\b/gi, 'Itinerarios Personalizados'],
      [/\bRoteiro Personalizado\b/gi, 'Itinerario Personalizado'],
      [/\bPasseio\b/gi, 'Paseo'],
      [/\bTransfer\b/gi, 'Traslado'],
      [/\bTranslado\b/gi, 'Traslado'],
      [/\bLado Leste\b/gi, 'Lado Este'],
      [/\bLado Oeste\b/gi, 'Lado Oeste'],
      [/\bIda e Volta\b/gi, 'Ida y Vuelta'],
      [/\bSomente Ida\b/gi, 'Solo Ida'],
      [/\bSomente Volta\b/gi, 'Solo Vuelta'],
      [/\bAeroporto Regional de Cruz\b/gi, 'Aeropuerto Regional de Cruz'],
      [/\bAeroporto\b/gi, 'Aeropuerto'],
      [/\bEstacionamento de Jijoca\b/gi, 'Estacionamiento de Jijoca'],
      [/\b[ÔO]nibus\/Van Regular\b/gi, 'Autobús/Van Regular'],
      [/\bOp[çc][ãa]o Mais Econ[ôo]mica\b/gi, 'Opción Más Económica'],
    ],
    fr: [
      [/\bPasseio Lado Leste\b/gi, 'Excursion Côté Est'],
      [/\bPasseio Lado Oeste\b/gi, 'Excursion Côté Ouest'],
      [/\bPasseio de UTV\b/gi, 'Excursion en UTV'],
      [/\bPasseio de Helic[oó]ptero\b/gi, 'Vol en Hélicoptère'],
      [/\bPasseio Leste\b/gi, 'Excursion Est'],
      [/\bPasseio Oeste\b/gi, 'Excursion Ouest'],
      [/\bRoteiros Personalizados\b/gi, 'Itinéraires Sur Mesure'],
      [/\bRoteiro Personalizado\b/gi, 'Itinéraire Sur Mesure'],
      [/\bPasseio\b/gi, 'Excursion'],
      [/\bTransfer\b/gi, 'Transfert'],
      [/\bTranslado\b/gi, 'Transfert'],
      [/\bLado Leste\b/gi, 'Côté Est'],
      [/\bLado Oeste\b/gi, 'Côté Ouest'],
      [/\bIda e Volta\b/gi, 'Aller-Retour'],
      [/\bSomente Ida\b/gi, 'Aller Simple'],
      [/\bSomente Volta\b/gi, 'Retour Uniquement'],
      [/\bAeroporto Regional de Cruz\b/gi, 'Aéroport Régional de Cruz'],
      [/\bAeroporto\b/gi, 'Aéroport'],
      [/\bEstacionamento de Jijoca\b/gi, 'Parking de Jijoca'],
      [/\b[ÔO]nibus\/Van Regular\b/gi, 'Bus/Navette Régulier'],
      [/\bOp[çc][ãa]o Mais Econ[ôo]mica\b/gi, 'Option la Plus Économique'],
    ],
  };

  let out = String(rawTitle);
  for (const [pattern, replacement] of replacementsByLang[lang] || []) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

/**
 * Translates companion type labels ('Adulto', 'Criança', 'Bebê').
 */
export function translateCompanionType(rawType, lang = 'pt') {
  if (!rawType || lang === 'pt') return rawType;
  const lower = String(rawType).trim().toLowerCase();
  const map = {
    adulto: { en: 'Adult', es: 'Adulto', fr: 'Adulte' },
    'criança': { en: 'Child', es: 'Niño/a', fr: 'Enfant' },
    crianca: { en: 'Child', es: 'Niño/a', fr: 'Enfant' },
    'bebê': { en: 'Infant', es: 'Bebé', fr: 'Bébé' },
    bebe: { en: 'Infant', es: 'Bebé', fr: 'Bébé' },
  };
  return map[lower]?.[lang] || rawType;
}

/**
 * Translates generic fallback location strings while keeping real addresses untouched.
 */
export function translateLocationFallback(loc, lang = 'pt', fallbackKey = 'toBeConfirmed') {
  const clean = String(loc || '').trim();
  if (!clean) return getVoucherText(lang, fallbackKey);
  const lower = clean.toLowerCase();
  if (lower === 'a combinar') return getVoucherText(lang, 'toBeConfirmed');
  if (lower === 'a combinar com o motorista') return getVoucherText(lang, 'toBeConfirmedDriver');
  if (lower === 'não informado' || lower === 'nao informado') return getVoucherText(lang, 'notInformed');
  return clean;
}

/**
 * Builds localized WhatsApp concierge and proof messages.
 */
export function buildLocalizedConciergeMessage({ serviceName, code, date, lang = 'pt' }) {
  const cleanCode = code ? String(code).replace(/^#/, '').trim() : '';
  const cleanService = (serviceName || 'Transfer / Jericoacoara').trim();
  const cleanDate = (date || getVoucherText(lang, 'toBeConfirmed')).trim();

  switch (lang) {
    case 'en':
      return `Hello, Jericoacoara Premium team! I just confirmed my booking for *${cleanService}* (Voucher *#${cleanCode}* — Date: *${cleanDate}*). I would like to align the details of my reservation and ask a few questions!`;
    case 'es':
      return `¡Hola, equipo Jericoacoara Premium! Acabo de confirmar mi reserva de *${cleanService}* (Voucher *#${cleanCode}* — Fecha: *${cleanDate}*). ¡Me gustaría coordinar los detalles de mi reserva y resolver algunas dudas!`;
    case 'fr':
      return `Bonjour l'équipe Jericoacoara Premium ! Je viens de confirmer ma réservation pour *${cleanService}* (Bon *#${cleanCode}* — Date : *${cleanDate}*). Je souhaiterais convenir des détails de ma réservation et poser quelques questions !`;
    default:
      return `Olá, equipe Jericoacoara Premium! Acabei de confirmar minha reserva de *${cleanService}* (Voucher *#${cleanCode}* — Data: *${cleanDate}*). Gostaria de alinhar os detalhes da minha reserva e tirar algumas dúvidas!`;
  }
}

export function buildLocalizedProofMessage(code, lang = 'pt') {
  const cleanCode = code ? String(code).replace(/^#/, '').trim() : '';
  switch (lang) {
    case 'en':
      return `Hello! I just completed the payment for my booking on the website. Locator: ${cleanCode}. Here is the payment receipt attached.`;
    case 'es':
      return `¡Hola! Acabo de realizar el pago de mi reserva en el sitio web. Localizador: ${cleanCode}. Adjunto el comprobante de pago.`;
    case 'fr':
      return `Bonjour ! Je viens d’effectuer le paiement de ma réservation sur le site. Code de réservation : ${cleanCode}. Veuillez trouver le justificatif ci-joint.`;
    default:
      return `Olá! Acabei de realizar o pagamento da minha reserva no site. Localizador: ${cleanCode}. Segue o comprovante em anexo.`;
  }
}

export function buildLocalizedSupportMessage(code, lang = 'pt') {
  const cleanCode = code ? String(code).replace(/^#/, '').trim() : '';
  switch (lang) {
    case 'en':
      return `Hello! I would like support regarding my booking voucher: *${cleanCode}*`;
    case 'es':
      return `¡Hola! Me gustaría recibir soporte sobre mi voucher de reserva: *${cleanCode}*`;
    case 'fr':
      return `Bonjour ! J’aurais besoin d’assistance concernant mon bon de réservation : *${cleanCode}*`;
    default:
      return `Olá! Gostaria de suporte sobre meu voucher de reserva: *${cleanCode}*`;
  }
}
