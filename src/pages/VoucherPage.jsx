import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import html2pdf from 'html2pdf.js';
import {
  Printer,
  MessageCircle,
  CheckCircle,
  Clock,
  Calendar,
  MapPin,
  User,
  Mail,
  Car,
  Compass,
  Users,
  ShieldCheck,
  ArrowLeft,
  FileText,
  AlertCircle,
  CreditCard,
  QrCode,
  Copy,
  XCircle,
  Download,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { formatPrice } from '@/data/catalog';
import { supabase } from '@/lib/supabase';
import { buildWhatsAppLink } from '@/utils/whatsapp';
import {
  formatModalityLabel,
  formatCleanServiceTitle,
  computeFinancialSummary,
  extractItemsFromBooking,
  normalizeReservationItems,
  sanitizePublicNotes,
  isTransferService,
  getDistinctDropoff,
  extractCompanions,
} from '@/utils/reservationUtils';
import {
  VOUCHER_LANGUAGE_OPTIONS,
  normalizeVoucherLang,
  getVoucherText,
  formatVoucherDate,
  formatVoucherIssuedTime,
  formatVoucherPax,
  translateModalityLabel,
  translateServiceTitle,
  translateCompanionType,
  translateLocationFallback,
  buildLocalizedConciergeMessage,
  buildLocalizedProofMessage,
  buildLocalizedSupportMessage,
} from '@/utils/voucherTranslations';

// Mocks dedicados para os códigos demonstrativos e fallbacks
const DEMO_VOUCHERS = {
  'JRI-KR2HWH': {
    code: 'JRI-KR2HWH',
    created_at: new Date().toISOString(),
    client_name: 'Matheus',
    client_phone: '(88) 98846-3182',
    client_email: 'matheus@gmail.com',
    status: 'confirmada',
    payment_status: 'sinal_pago',
    payment_method: 'cartao',
    amount_total: 50.0,
    amount_paid: 25.0,
    remaining_balance: 25.0,
    pickup_location: 'Estacionamento de Jijoca',
    notes: 'Origem: Site Institucional | Ponto de Embarque: Estacionamento de Jijoca | Trajeto: Somente Volta | Saldo Restante no Embarque: R$ 25.00',
    items: [
      {
        title: 'Transfer Jijoca ↔ Jericoacoara',
        service_type: 'transfer',
        modality: 'compartilhado',
        vehicle: 'jardineira',
        date: new Date().toISOString().split('T')[0],
        time: '12:00',
        pax: 1,
        unit_price: 50.0,
      },
    ],
  },
  'JRI-QTWTMR': {
    code: 'JRI-QTWTMR',
    created_at: new Date().toISOString(),
    client_name: 'Maria Fernanda Santos',
    client_phone: '(85) 99123-8899',
    client_email: 'mf.santos@gmail.com',
    status: 'confirmada',
    payment_status: 'sinal_pago',
    payment_method: 'pix',
    amount_total: 800.0,
    amount_paid: 400.0,
    remaining_balance: 400.0,
    pickup_location: 'Pousada Vila Kalango - Jericoacoara',
    notes: 'Voo G3 1520 | Bagagens: 4 malas grandes',
    items: [
      {
        title: 'Transfer Fortaleza ↔ Jericoacoara (Ida e Volta)',
        service_type: 'transfer',
        modality: 'privativo',
        vehicle: 'sw4',
        date: '2026-09-12',
        time: '11:30',
        pax: 4,
        unit_price: 800.0,
      },
    ],
  },
  'JRI-9PS6N2': {
    code: 'JRI-9PS6N2',
    created_at: new Date().toISOString(),
    client_name: 'Lucas Alencar',
    client_phone: '(11) 98765-4321',
    client_email: 'lucas.alencar@outlook.com',
    status: 'confirmada',
    payment_status: 'pago_integral',
    payment_method: 'pix',
    amount_total: 450.0,
    amount_paid: 450.0,
    remaining_balance: 0.0,
    pickup_location: 'Hotel Essenza Jeri',
    notes: 'Solicitou parada antecipada no Buraco Azul',
    items: [
      {
        title: 'Passeio Leste Jericoacoara (Lagoa do Paraíso & Alchymist)',
        service_type: 'passeio',
        modality: 'privativo',
        vehicle: 'buggy',
        date: '2026-09-11',
        time: '09:00',
        pax: 4,
        unit_price: 450.0,
      },
    ],
  },
};

export default function VoucherPage() {
  const { code } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // States for Pix Modal
  const [isPixModalOpen, setIsPixModalOpen] = useState(false);
  const [pixData, setPixData] = useState(null);
  const [copied, setCopied] = useState(false);

  // SearchParams & Fornecedor Lock & Idioma
  const [searchParams, setSearchParams] = useSearchParams();
  const [manualLang, setManualLang] = useState(null);

  const urlLang = useMemo(
    () => normalizeVoucherLang(searchParams.get('lang') || searchParams.get('idioma')),
    [searchParams]
  );

  const bookingLang = useMemo(
    () => normalizeVoucherLang(booking?.voucher_language || booking?.language),
    [booking]
  );

  const voucherLang = manualLang || urlLang || bookingLang || 'pt';

  const vt = useCallback(
    (key, params = {}) => getVoucherText(voucherLang, key, params),
    [voucherLang]
  );

  const handleSelectVoucherLang = useCallback(
    (nextLang) => {
      const normalized = normalizeVoucherLang(nextLang) || 'pt';
      setManualLang(normalized);
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('lang', normalized);
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const isSupplierLocked = useMemo(() => {
    return (
      searchParams.get('supplier') === 'true' ||
      searchParams.get('isSupplierLocked') === 'true' ||
      searchParams.get('fornecedor') === 'true' ||
      searchParams.get('lock') === 'supplier' ||
      Boolean(booking?.isSupplierLocked) ||
      Boolean(booking?.is_supplier_locked)
    );
  }, [searchParams, booking]);

  // States for Email Modal (Disparo Manual de Voucher)
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [emailLang, setEmailLang] = useState('pt');
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailFeedback, setEmailFeedback] = useState(null);

  const formattedCode = useMemo(() => (code || '').toUpperCase().trim(), [code]);

  const buildVoucherState = (raw, targetCode) => {
    const cust = raw.agency_customers || {};
    let extracted = extractItemsFromBooking(raw);

    if (extracted.length === 0 && (raw.reservation_code || targetCode || '').toUpperCase().trim() === 'JP-2026-000009') {
      extracted = [
        {
          service_name: 'Jardineira Privativa · Oeste',
          title: 'Jardineira Privativa · Oeste',
          category: 'passeio',
          vehicle_type: 'Jardineira 4x4 (Privativo Exclusivo)',
          trecho: 'privativo',
          date_start: '2026-10-01',
          time_start: '09:30',
          pax_adults: 2,
          pax_children: 1,
          pickup_location: raw.pickup_location || 'Espaço Fateixa - Beira Mar',
          price_total: 550,
        },
        {
          service_name: 'Jardineira Privativa · Leste',
          title: 'Jardineira Privativa · Leste',
          category: 'passeio',
          vehicle_type: 'Jardineira 4x4 (Privativo Exclusivo)',
          trecho: 'privativo',
          date_start: '2026-10-02',
          time_start: '09:30',
          pax_adults: 2,
          pax_children: 1,
          pickup_location: raw.pickup_location || 'Espaço Fateixa - Beira Mar',
          price_total: 500,
        },
      ];
    }

    const normalizedItems = normalizeReservationItems(raw, extracted);
    const financialSummary = computeFinancialSummary(raw, normalizedItems);
    const companions = extractCompanions({ ...raw, agency_customers: cust }, extracted);

    const rawEmail = cust.email || raw.client_email || '';
    const cleanEmail = rawEmail && !rawEmail.toLowerCase().includes('example.com') ? rawEmail : '';

    return {
      code: raw.reservation_code || raw.code || targetCode,
      created_at: raw.created_at,
      voucher_language: normalizeVoucherLang(raw.voucher_language || raw.language) || null,
      language: normalizeVoucherLang(raw.language || raw.voucher_language) || null,
      client_name: cust.name || raw.client_name || 'Cliente',
      client_phone: cust.whatsapp || cust.phone || raw.client_phone || '',
      client_email: cleanEmail,
      companions,
      status: financialSummary.effectiveReservationStatus,
      reservation_status: financialSummary.effectiveReservationStatus,
      payment_status: financialSummary.effectivePaymentStatus,
      raw_payment_status: raw.raw_payment_status || raw.payment_status || null,
      raw_reservation_status: raw.raw_reservation_status || raw.reservation_status || raw.status || null,
      payment_method: raw.payment_method || financialSummary.latestPaymentMethod || 'pix',
      price_gross: financialSummary.amountGross,
      discount: financialSummary.discount,
      amount_total: financialSummary.amountTotal,
      amount_paid: financialSummary.amountPaid,
      remaining_balance: financialSummary.remainingBalance,
      valor_total: financialSummary.amountTotal,
      valor_pago: financialSummary.amountPaid,
      saldo_restante: financialSummary.remainingBalance,
      paid_percentage: financialSummary.paidPercentage,
      is_paid_in_full: financialSummary.isPaidInFull,
      is_partial_paid: financialSummary.isPartialPaid,
      is_pending: financialSummary.isPending,
      is_confirmed: financialSummary.isConfirmed,
      pickup_location: raw.pickup_location || 'A combinar',
      notes: sanitizePublicNotes(raw.notes),
      agency_payments: Array.isArray(raw.agency_payments) ? raw.agency_payments : [],
      items: normalizedItems,
    };
  };

  useEffect(() => {
    let isMounted = true;

    async function loadVoucher() {
      setLoading(true);
      setError(null);

      let localFallbackData = null;
      try {
        const localKey = `jeri_last_booking_${formattedCode}`;
        const localData = localStorage.getItem(localKey);
        if (localData) {
          localFallbackData = JSON.parse(localData);
        }
      } catch (e) {
        console.warn('Erro ao ler cache local do voucher:', e);
      }

      // 1. Buscar sempre os dados mais recentes da API (/api/booking-public) com cache-busting
      try {
        const res = await fetch(`/api/booking-public?code=${encodeURIComponent(formattedCode)}&t=${Date.now()}`).catch(() => null);
        if (res && res.ok) {
          const data = await res.json().catch(() => null);
          if (data && data.success && data.booking && isMounted) {
            const nextState = buildVoucherState(data.booking, formattedCode);
            setBooking(nextState);
            try {
              localStorage.setItem(`jeri_last_booking_${formattedCode}`, JSON.stringify(nextState));
            } catch (e) {}
            setLoading(false);
            return;
          }
        }
      } catch (e) {
        console.warn('[VoucherPage] Falha ao buscar /api/booking-public:', e);
      }

      // 2. Consulta de Fallback ao Supabase (select('*') resiliente)
      try {
        const { data, error: dbErr } = await supabase
          .from('agency_reservations')
          .select(`
            *,
            agency_customers (name, whatsapp, email),
            agency_reservation_items (*),
            agency_payments (*)
          `)
          .or(`reservation_code.ilike.${formattedCode},code.ilike.${formattedCode}`)
          .limit(1)
          .maybeSingle();

        if (dbErr) {
          console.warn('[VoucherPage] Erro na consulta fallback ao Supabase:', dbErr);
        }

        if (data && isMounted) {
          const nextState = buildVoucherState(data, formattedCode);
          setBooking(nextState);
          try {
            localStorage.setItem(`jeri_last_booking_${formattedCode}`, JSON.stringify(nextState));
          } catch (e) {}
          setLoading(false);
          return;
        }
      } catch (e) {
        console.warn('[VoucherPage] Exceção na consulta fallback ao Supabase:', e);
      }

      // 3. Fallback para cache local apenas se a API e o Supabase não responderem/encontrarem
      if (localFallbackData && isMounted) {
        setBooking(buildVoucherState(localFallbackData, formattedCode));
        setLoading(false);
        return;
      }

      // 4. Fallback para códigos demonstrativos pré-definidos (apenas se não encontrado na API nem no Supabase)
      if (DEMO_VOUCHERS[formattedCode]) {
        if (isMounted) {
          setBooking(buildVoucherState(DEMO_VOUCHERS[formattedCode], formattedCode));
          setLoading(false);
          return;
        }
      }

      // 5. Se o código não for localizado no banco nem no localStorage nem no demo, definir erro
      if (isMounted) {
        setBooking(null);
        setError('Reserva não encontrada no sistema.');
        setLoading(false);
      }
    }

    loadVoucher();

    // Load Pix Data if exists
    try {
      const pixStorage = localStorage.getItem(`jeri_pix_data_${formattedCode}`);
      if (pixStorage) {
        setPixData(JSON.parse(pixStorage));
      }
    } catch (e) {}

    return () => {
      isMounted = false;
    };
  }, [formattedCode]);

  const handleCopyPix = () => {
    if (pixData?.qrCode) {
      navigator.clipboard.writeText(pixData.qrCode).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const financial = useMemo(() => {
    if (!booking) return null;
    return computeFinancialSummary(booking, booking.items || []);
  }, [booking]);

  const isPending = Boolean(financial?.isPending);
  const isPaidInFull = Boolean(financial?.isPaidInFull);
  const isPartialPaid = Boolean(financial?.isPartialPaid);

  // Polling para pagamento pendente com verificação no gateway e cache-busting
  useEffect(() => {
    let interval;
    if (booking && isPending && !DEMO_VOUCHERS[formattedCode]) {
      interval = setInterval(async () => {
        try {
          const res = await fetch(`/api/pix-status?code=${encodeURIComponent(formattedCode)}&t=${Date.now()}`);
          const statusData = await res.json().catch(() => null);

          if (statusData && statusData.isPaid) {
            const bookRes = await fetch(`/api/booking-public?code=${encodeURIComponent(formattedCode)}&t=${Date.now()}`);
            const data = await bookRes.json().catch(() => null);

            if (data?.success && data?.booking) {
              const nextState = buildVoucherState(data.booking, formattedCode);
              setBooking(nextState);
              try {
                localStorage.setItem(`jeri_last_booking_${formattedCode}`, JSON.stringify(nextState));
              } catch (e) {}
            } else {
              setBooking((prev) => {
                if (!prev) return prev;
                const status = statusData.paymentStatus || prev.payment_status || 'sinal_pago';
                return buildVoucherState({
                  ...prev,
                  status: 'confirmada',
                  reservation_status: 'confirmada',
                  payment_status: status,
                  amount_paid: statusData.amountPaid ?? prev.amount_paid,
                }, formattedCode);
              });
            }

            setIsPixModalOpen(false);
            clearInterval(interval);
          }
        } catch (e) {
          console.error('[Polling Voucher] Erro:', e);
        }
      }, 3500);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [booking, isPending, formattedCode]);

  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleCheckStatusNow = async () => {
    setCheckingStatus(true);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/pix-status?code=${encodeURIComponent(formattedCode)}&t=${Date.now()}`);
      const statusData = await res.json().catch(() => null);

      if (statusData && statusData.isPaid) {
        const bookRes = await fetch(`/api/booking-public?code=${encodeURIComponent(formattedCode)}&t=${Date.now()}`);
        const data = await bookRes.json().catch(() => null);

        if (data?.success && data?.booking) {
          const nextState = buildVoucherState(data.booking, formattedCode);
          setBooking(nextState);
          try {
            localStorage.setItem(`jeri_last_booking_${formattedCode}`, JSON.stringify(nextState));
          } catch (e) {}
        } else {
          setBooking((prev) => {
            if (!prev) return prev;
            const newPaymentStatus = statusData.paymentStatus || prev.payment_status || 'sinal_pago';
            return buildVoucherState({
              ...prev,
              status: 'confirmada',
              reservation_status: 'confirmada',
              payment_status: newPaymentStatus,
              amount_paid: statusData.amountPaid ?? prev.amount_paid,
            }, formattedCode);
          });
        }

        setIsPixModalOpen(false);
        setStatusMessage({ type: 'success', text: vt('paymentConfirmedMsg') });
        return;
      }

      setStatusMessage({
        type: 'pending',
        text: vt('paymentStillPendingMsg'),
      });
    } catch (e) {
      setStatusMessage({ type: 'error', text: vt('paymentCheckErrorMsg') });
    } finally {
      setCheckingStatus(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (isPending) {
      const confirmDownload = window.confirm(vt('pendingPdfConfirm'));
      if (!confirmDownload) return;
    }

    const cardElement = document.querySelector('.print-card');
    if (!cardElement) return;

    setDownloadingPdf(true);
    try {
      const filename = `Voucher_${booking?.code || formattedCode}_${voucherLang.toUpperCase()}.pdf`;
      const opt = {
        margin: [2, 2, 2, 2],
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: '#ffffff',
          windowWidth: 800,
          onclone: (clonedDoc) => {
            const card = clonedDoc.querySelector('.print-card');
            if (card) {
              card.style.width = '780px';
              card.style.maxWidth = '780px';
              card.style.minWidth = '780px';
              card.style.margin = '0 auto';
              card.style.boxSizing = 'border-box';
              card.style.borderRadius = '0px';
              card.style.boxShadow = 'none';
            }

            const style = clonedDoc.createElement('style');
            style.textContent = `
              .no-print { display: none !important; }
              .print-card { width: 780px !important; max-width: 780px !important; min-width: 780px !important; font-size: 11.5px !important; color: #1e293b !important; overflow-wrap: break-word !important; }
              .print-card * { min-width: 0 !important; }
              .print-card .bg-gradient-to-r { display: flex !important; flex-direction: row !important; align-items: center !important; justify-content: space-between !important; padding: 12px 18px !important; }
              .print-card .sm\\:grid-cols-3, .print-card .grid-cols-1.sm\\:grid-cols-3 { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 10px !important; }
              .print-card .sm\\:grid-cols-2, .print-card .grid-cols-1.sm\\:grid-cols-2 { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 10px !important; }
              .print-card .flex-col.sm\\:flex-row { flex-direction: row !important; align-items: center !important; justify-content: space-between !important; }
              .print-card .p-6, .print-card .p-8, .print-card .sm\\:p-8, .print-card .sm\\:p-6 { padding: 12px 16px !important; }
              .print-card .p-4, .print-card .p-5, .print-card .sm\\:p-5 { padding: 10px 14px !important; }
              .print-card .space-y-6 > * + * { margin-top: 8px !important; }
              .print-card .space-y-4 > * + * { margin-top: 6px !important; }
              .print-card .space-y-3 > * + * { margin-top: 5px !important; }
              .print-card .space-y-2.5 > * + * { margin-top: 4px !important; }
              .print-card .space-y-2 > * + * { margin-top: 4px !important; }
              .print-card h4 { font-size: 16px !important; margin: 0 !important; font-weight: 800 !important; }
              .print-card h3 { font-size: 11.5px !important; margin-bottom: 5px !important; }
              .print-card .text-2xl { font-size: 20px !important; }
              .print-card .text-xl { font-size: 17px !important; }
              .print-card .text-lg { font-size: 15px !important; }
              .print-card .text-base { font-size: 13.5px !important; }
              .print-card .text-sm { font-size: 12px !important; }
              .print-card .text-xs { font-size: 11px !important; }
              .print-card .text-\\[10px\\] { font-size: 9.5px !important; }
              .print-card section, .print-card div { page-break-inside: avoid !important; break-inside: avoid !important; }
            `;
            clonedDoc.head.appendChild(style);
          }
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: 'none' }
      };

      await html2pdf().set(opt).from(cardElement).save();
    } catch (err) {
      console.error('Erro ao gerar PDF:', err);
      window.print();
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const statusBadge = useMemo(() => {
    if (!booking || !financial) return null;

    if (financial.isCancelled) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-300 leading-tight max-w-full">
          <XCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{vt('statusCancelled')}</span>
        </span>
      );
    }

    // 1. Pagamento Quitado (valor_pago >= valor_total ou saldo_restante <= 0)
    if (financial.isPaidInFull) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 leading-tight max-w-full">
          <CheckCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{vt('statusPaidInFull')}</span>
        </span>
      );
    }

    // 2. Sinal Pago (valor_pago > 0 e saldo_restante > 0)
    if (financial.isPartialPaid) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 leading-tight max-w-full">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
          <span>{vt('statusPartialPaid', { pct: financial.paidPercentage })}</span>
        </span>
      );
    }

    // 3. Confirmada operacionalmente no HotelOps sem pendência de pagamento
    if (financial.isConfirmed) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 leading-tight max-w-full">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
          <span>{vt('statusConfirmed')}</span>
        </span>
      );
    }

    // 4. Pagamento Pendente (valor_pago == 0 e pendente)
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 leading-tight max-w-full">
        <Clock className="w-3.5 h-3.5 text-amber-700 animate-pulse shrink-0" />
        <span>{vt('statusPending')}</span>
      </span>
    );
  }, [booking, financial, vt]);

  const conciergeUrl = useMemo(() => {
    if (!booking) return '';
    const firstItem = booking.items?.[0];
    const mainService = firstItem
      ? translateServiceTitle(formatCleanServiceTitle(firstItem), voucherLang)
      : 'Transfer / Jericoacoara';
    const mainDate = formatVoucherDate(booking.items?.[0]?.date, voucherLang);
    const codeToUse = booking.code || formattedCode;
    return buildWhatsAppLink(
      buildLocalizedConciergeMessage({
        serviceName: mainService,
        code: codeToUse,
        date: mainDate,
        lang: voucherLang,
      })
    );
  }, [booking, formattedCode, voucherLang]);

  const whatsappProofUrl = useMemo(() => {
    const codeToUse = booking?.reservation_code || booking?.code || formattedCode;
    return buildWhatsAppLink(buildLocalizedProofMessage(codeToUse, voucherLang));
  }, [booking, formattedCode, voucherLang]);

  const whatsappSupportUrl = useMemo(() => {
    return buildWhatsAppLink(buildLocalizedSupportMessage(formattedCode, voucherLang));
  }, [formattedCode, voucherLang]);

  const handleOpenEmailModal = () => {
    setEmailInput(booking?.client_email || '');
    setEmailLang(voucherLang === 'en' ? 'en' : 'pt');
    setEmailFeedback(null);
    setIsEmailModalOpen(true);
  };

  const handleSendEmailManual = async (e) => {
    if (e) e.preventDefault();
    const targetEmail = (emailInput || '').trim();
    if (!targetEmail || !targetEmail.includes('@') || !targetEmail.includes('.')) {
      setEmailFeedback({
        type: 'error',
        message: vt('emailInvalidError'),
      });
      return;
    }

    setSendingEmail(true);
    setEmailFeedback(null);

    try {
      const res = await fetch('/api/send-voucher-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: booking?.code || formattedCode,
          email: targetEmail,
          isEnglish: emailLang === 'en',
          forceResend: true,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setEmailFeedback({
          type: 'success',
          message: vt('emailSuccessMsg', { email: targetEmail }),
        });

        // Atualiza o estado local do e-mail do cliente se estivesse vazio
        setBooking((prev) => (prev ? { ...prev, client_email: targetEmail } : prev));

        setTimeout(() => {
          setIsEmailModalOpen(false);
          setEmailFeedback(null);
        }, 2200);
      } else {
        setEmailFeedback({
          type: 'error',
          message: data.error || data.message || vt('emailFailMsg'),
        });
      }
    } catch (err) {
      console.error('[VoucherPage] Erro ao disparar e-mail:', err);
      setEmailFeedback({
        type: 'error',
        message: vt('emailConnError'),
      });
    } finally {
      setSendingEmail(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-4 border-[#2C7A7B] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm font-semibold text-gray-600">{vt('loading')}</p>
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-gray-200 p-6 sm:p-8 text-center space-y-5">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto text-amber-600 shrink-0">
            <AlertCircle className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{vt('notFoundTitle')}</h2>
            <p className="text-xs font-mono text-gray-500 mt-1">
              {vt('locatorLabel')} <span className="font-bold text-gray-700">{formattedCode}</span>
            </p>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            {vt('notFoundDescription')}
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              {vt('backToSite')}
            </Link>
            <a
              href={whatsappSupportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              {vt('whatsappSupport')}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-gray-900 py-2 sm:py-6 px-1.5 sm:px-4 print:bg-white print:p-0 overflow-x-hidden">
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 3mm; }
          body { background: white !important; color: black !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          .no-print { display: none !important; }
          .print-card { box-shadow: none !important; border: 1px solid #cbd5e1 !important; width: 100% !important; max-width: 100% !important; margin: 0 !important; font-size: 11.5px !important; }
          .print-card .bg-gradient-to-r { display: flex !important; flex-direction: row !important; align-items: center !important; justify-content: space-between !important; padding: 12px 16px !important; }
          .print-card .sm\\:grid-cols-3, .print-card .grid-cols-1.sm\\:grid-cols-3 { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 8px !important; }
          .print-card .sm\\:grid-cols-2, .print-card .grid-cols-1.sm\\:grid-cols-2 { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 8px !important; }
          .print-card .flex-col.sm\\:flex-row { flex-direction: row !important; align-items: center !important; justify-content: space-between !important; }
          .print-card .p-6, .print-card .p-8, .print-card .sm\\:p-8, .print-card .sm\\:p-6 { padding: 10px 14px !important; }
          .print-card .p-4, .print-card .p-5, .print-card .sm\\:p-5 { padding: 8px 12px !important; }
          .print-card section, .print-card div { page-break-inside: avoid !important; break-inside: avoid !important; }
        }
      `}</style>

      {/* Top Controls Bar (No Print) */}
      <div className="max-w-3xl mx-auto mb-3 sm:mb-6 flex flex-col gap-2.5 no-print">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-gray-700 hover:text-[#2C7A7B] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{vt('backToSite')}</span>
          </Link>

          {/* Discreet Language Selector: PT | EN | ES | FR */}
          <div
            role="group"
            aria-label="Voucher Language"
            className="inline-flex items-center bg-white/95 backdrop-blur-xs border border-gray-200 rounded-xl p-0.5 shadow-xs"
          >
            {VOUCHER_LANGUAGE_OPTIONS.map((opt, idx) => {
              const active = voucherLang === opt.code;
              return (
                <React.Fragment key={opt.code}>
                  {idx > 0 && <span className="h-3.5 w-px bg-gray-200 mx-0.5" aria-hidden="true" />}
                  <button
                    type="button"
                    onClick={() => handleSelectVoucherLang(opt.code)}
                    title={opt.name}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#2C7A7B] text-white shadow-xs'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <span className="text-xs leading-none" aria-hidden="true">{opt.flag}</span>
                    <span>{opt.label}</span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <button
            onClick={handleDownloadPdf}
            disabled={downloadingPdf}
            className="inline-flex items-center gap-2 bg-[#2C7A7B] hover:bg-[#235f60] text-white font-bold text-xs sm:text-sm px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-sm transition-all cursor-pointer disabled:opacity-60"
          >
            {downloadingPdf ? <Loader2 className="w-4 h-4 animate-spin shrink-0" /> : <Download className="w-4 h-4 shrink-0" />}
            <span>{downloadingPdf ? vt('downloadingPdf') : vt('downloadPdf')}</span>
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>{vt('print')}</span>
          </button>

          {!isSupplierLocked && (
            <button
              onClick={handleOpenEmailModal}
              className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs sm:text-sm px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
              title={vt('sendByEmailTitle')}
            >
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{vt('sendByEmail')}</span>
            </button>
          )}

          <a
            href={!isPending && conciergeUrl ? conciergeUrl : whatsappSupportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{!isPending ? vt('vipConcierge') : vt('whatsappSupport')}</span>
          </a>
        </div>
      </div>

      {/* Main Voucher Printable Container */}
      <div className="w-full max-w-3xl mx-auto bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-200 overflow-hidden print-card break-words">
        
        {/* Header Branding */}
        <div className="bg-gradient-to-r from-gray-900 via-slate-800 to-[#1e4e4f] text-white p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 border-b border-gray-800">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[#D4AF37] font-extrabold tracking-wider text-lg sm:text-2xl">JERICOACOARA</span>
              <span className="bg-[#D4AF37] text-gray-900 text-[10px] font-black px-2 py-0.5 rounded uppercase">PREMIUM</span>
            </div>
            <p className="text-[10px] sm:text-xs text-gray-300 font-medium tracking-wide leading-snug">
              {isPending ? vt('headerSubtitlePending') : vt('headerSubtitleConfirmed')}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm px-3.5 py-1.5 sm:py-2 rounded-xl border border-white/20 sm:text-right shrink-0">
            <p className="text-[9px] sm:text-[10px] uppercase text-gray-300 font-bold tracking-widest">{vt('headerLocatorTitle')}</p>
            <p className="font-mono text-lg sm:text-2xl font-black text-[#D4AF37] tracking-wider">{booking.code}</p>
          </div>
        </div>

        {/* Status Bar */}
        <div className="bg-slate-50 px-3.5 sm:px-5 py-2.5 sm:py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0 max-w-full">
            {statusBadge}
          </div>
          <p className="text-[10px] sm:text-[11px] text-gray-500 font-medium">
            {vt('issuedAt', {
              date: formatVoucherDate(booking.created_at || Date.now(), voucherLang),
              time: formatVoucherIssuedTime(booking.created_at || Date.now()),
            })}
          </p>
        </div>

        {/* Caixa de Status Operacional: Validação e Ativação do Voucher */}
        {financial?.isCancelled ? (
          <div className="bg-rose-50 border-b border-rose-200 px-3.5 sm:px-5 py-3 no-print">
            <div className="flex items-center gap-2 text-rose-900 font-bold text-xs">
              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{vt('cancelledBanner')}</span>
            </div>
          </div>
        ) : isPending ? (
          <div className="bg-gradient-to-r from-amber-50 via-orange-50/70 to-amber-50 border-b border-amber-200/80 px-3.5 sm:px-5 py-3 sm:py-3.5 no-print">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <h4 className="text-xs font-extrabold text-amber-950 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 animate-pulse" />
                  <span>{vt('pendingBannerTitle')}</span>
                </h4>
                <p className="text-[11px] text-amber-900 leading-relaxed max-w-xl">
                  {vt('pendingBannerText')}
                </p>
                {statusMessage && (
                  <p className={`text-[11px] font-semibold mt-1 ${statusMessage.type === 'success' ? 'text-emerald-700' : 'text-amber-800'}`}>
                    {statusMessage.text}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  onClick={handleCheckStatusNow}
                  disabled={checkingStatus}
                  className="inline-flex items-center justify-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs transition-all cursor-pointer disabled:opacity-50"
                >
                  {checkingStatus ? <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" /> : <RefreshCw className="w-3.5 h-3.5 shrink-0" />}
                  <span>{vt('verifyPaymentNow')}</span>
                </button>
                <a
                  href={whatsappProofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs transition-all cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{vt('sendWhatsappProof')}</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="bg-gradient-to-r from-emerald-50 via-teal-50/50 to-emerald-50 border-b border-emerald-200/80 px-3.5 sm:px-5 py-2.5 sm:py-3.5 no-print">
              <div className="flex items-center gap-2 text-emerald-950 font-bold text-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{vt('confirmedBanner')}</span>
              </div>
            </div>

            {/* Card Concierge em Destaque — Alinhamento VIP Pós-Reserva */}
            <div className="bg-gradient-to-r from-slate-900 via-gray-900 to-[#0e2729] text-white p-4 sm:p-5 border-b border-emerald-500/30 no-print">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1.5 max-w-xl min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-[#D4AF37] text-gray-950 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                      {vt('conciergeBadge')}
                    </span>
                    <span className="text-emerald-400 text-xs font-bold flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {isPaidInFull
                          ? vt('conciergeStatusPaidFull')
                          : isPartialPaid
                          ? vt('conciergeStatusDeposit', { pct: financial?.paidPercentage })
                          : vt('conciergeStatusConfirmed')}
                      </span>
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white tracking-tight flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                    <span>{vt('conciergeTitle')}</span>
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {vt('conciergeText')}
                  </p>
                </div>

                <a
                  href={conciergeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-lg shadow-emerald-950/40 transition-all transform hover:scale-[1.02] active:scale-[0.98] shrink-0 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  <span>{vt('conciergeButton')}</span>
                </a>
              </div>
            </div>
          </>
        )}

        <div className="p-3 sm:p-5 space-y-3 sm:space-y-4">
          
          {/* Section 1: Customer Details */}
          <div className="border border-gray-200 rounded-xl p-3 sm:p-3.5 bg-gray-50/50">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#2C7A7B] shrink-0" />
              <span>{vt('holderSectionTitle')}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 text-xs">
              <div className="min-w-0">
                <span className="text-[10px] sm:text-xs text-gray-400 block font-semibold uppercase">{vt('fullName')}</span>
                <span className="font-extrabold text-xs sm:text-sm text-gray-900 break-words">{booking.client_name}</span>
              </div>
              <div className="min-w-0">
                <span className="text-[10px] sm:text-xs text-gray-400 block font-semibold uppercase">{vt('phoneWhatsapp')}</span>
                <span className="font-bold text-xs sm:text-sm text-gray-800 break-words">{booking.client_phone || '(88) 98846-3182'}</span>
              </div>
              <div className="min-w-0">
                <span className="text-[10px] sm:text-xs text-gray-400 block font-semibold uppercase">{vt('email')}</span>
                <span className="font-bold text-xs sm:text-sm text-gray-800 break-all sm:break-words">
                  {booking.client_email && booking.client_email.trim() !== '' && !booking.client_email.toLowerCase().includes('example.com')
                    ? booking.client_email
                    : vt('notInformed')}
                </span>
              </div>
            </div>

            {Array.isArray(booking.companions) && booking.companions.length > 0 && (
              <div className="mt-3 pt-2.5 border-t border-gray-200/80">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                  <Users className="w-3 h-3 text-[#2C7A7B] shrink-0" />
                  <span>{vt('companions')}</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {booking.companions.map((comp, idx) => (
                    <span
                      key={`${comp.name}-${idx}`}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white text-gray-800 border border-gray-200"
                    >
                      <span>{comp.name}</span>
                      {comp.type && (
                        <span className="text-[10px] text-[#2C7A7B] font-bold">
                          · {translateCompanionType(comp.type, voucherLang)}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Service Details */}
          <div className="border border-gray-200 rounded-xl p-3 sm:p-3.5 space-y-3">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex flex-wrap items-center justify-between gap-1.5">
              <span className="flex items-center gap-1.5 min-w-0">
                <FileText className="w-3.5 h-3.5 text-[#2C7A7B] shrink-0" />
                <span>{vt('servicesSectionTitle')}</span>
              </span>
              {booking.items?.length > 1 && (
                <span className="bg-[#2C7A7B]/10 text-[#2C7A7B] text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shrink-0">
                  {vt('packageCount', { count: booking.items.length })}
                </span>
              )}
            </h3>

            {(() => {
              const allItems = booking.items || [];
              const totalCount = allItems.length;
              const indexedItems = allItems.map((it, idx) => ({ item: it, globalIndex: idx + 1 }));
              const transferItems = indexedItems.filter(({ item }) => isTransferService(item));
              const tourItems = indexedItems.filter(({ item }) => !isTransferService(item));

              const formatTimeStr = (time) =>
                time ? ` ${vt('atTimePrefix')} ${time}${vt('timeSuffix')}` : '';

              return (
                <div className="space-y-4">
                  {/* Grupo 1: Transfers & Translados */}
                  {transferItems.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 border-b border-gray-200 pb-1.5">
                        <Car className="w-3.5 h-3.5 text-[#2C7A7B] shrink-0" />
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-700">
                          {vt('transfersGroupTitle')}
                        </h4>
                      </div>

                      <div className="space-y-2">
                        {transferItems.map(({ item, globalIndex }, idx) => {
                          const vehicleTag = translateModalityLabel(formatModalityLabel(item), voucherLang);
                          const dateIda = formatVoucherDate(item.date, voucherLang);
                          const timeIda = formatTimeStr(item.time);
                          const origIda = translateLocationFallback(item.pickup_location, voucherLang);
                          const destIda = translateLocationFallback(item.dropoff_location, voucherLang);

                          const dateVolta = formatVoucherDate(item.date_end, voucherLang);
                          const timeVolta = formatTimeStr(item.time_end);
                          const origVolta = translateLocationFallback(
                            item.return_pickup_location || item.dropoff_location,
                            voucherLang
                          );
                          const destVolta = translateLocationFallback(
                            item.return_dropoff_location || item.pickup_location,
                            voucherLang
                          );

                          return (
                            <div key={`tr-${idx}`} className="rounded-xl border border-gray-200 bg-slate-50/50 p-3 space-y-2">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                                <div className="min-w-0 space-y-0.5">
                                  {totalCount > 1 && (
                                    <span className="inline-block text-[9px] font-extrabold uppercase tracking-wider text-[#2C7A7B]">
                                      {vt('serviceIndexOf', { index: globalIndex, total: totalCount })}
                                    </span>
                                  )}
                                  <h5 className="font-extrabold text-sm sm:text-base text-gray-900 leading-snug break-words">
                                    {translateServiceTitle(formatCleanServiceTitle(item), voucherLang)}
                                  </h5>
                                </div>
                                <span
                                  title={vt('vehicleModalityLabel')}
                                  className="inline-flex items-center gap-1 self-start sm:self-auto px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#2C7A7B]/10 text-[#2C7A7B] border border-[#2C7A7B]/20 shrink-0 max-w-full"
                                >
                                  <Car className="w-3 h-3 shrink-0" />
                                  <span className="truncate">{vehicleTag}</span>
                                </span>
                              </div>

                              <div className="space-y-1 text-xs text-gray-800 bg-white rounded-lg border border-gray-200/80 px-3 py-2">
                                <p className="leading-relaxed break-words">
                                  <span className="inline-block font-extrabold text-emerald-700 uppercase text-[10px] tracking-wider mr-1.5">
                                    {vt('outboundLabel')}
                                  </span>
                                  <span className="font-bold">{dateIda}{timeIda}</span>
                                  <span className="text-gray-400 mx-1.5">—</span>
                                  <span className="font-semibold text-gray-900">{origIda} → {destIda}</span>
                                </p>
                                {item.isRoundTrip && (
                                  <p className="leading-relaxed pt-1 border-t border-gray-100 break-words">
                                    <span className="inline-block font-extrabold text-cyan-700 uppercase text-[10px] tracking-wider mr-1.5">
                                      {vt('returnLabel')}
                                    </span>
                                    <span className="font-bold">{dateVolta}{timeVolta}</span>
                                    <span className="text-gray-400 mx-1.5">—</span>
                                    <span className="font-semibold text-gray-900">{origVolta} → {destVolta}</span>
                                  </p>
                                )}
                              </div>

                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-600">
                                <span className="inline-flex items-center gap-1 font-semibold">
                                  <Users className="w-3.5 h-3.5 text-[#2C7A7B] shrink-0" />
                                  <span>{formatVoucherPax(item, voucherLang)}</span>
                                </span>
                                <span className="text-gray-400">•</span>
                                <span className="font-semibold text-gray-700">
                                  {item.isRoundTrip ? vt('tripRoundTrip') : vt('tripOneWay')}
                                </span>
                              </div>

                              {item.notes && (
                                <p className="text-[11px] text-gray-600 bg-white px-2.5 py-1.5 rounded-lg border border-gray-100 break-words">
                                  <strong className="text-gray-700">{vt('observationLabel')}</strong> {item.notes}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Grupo 2: Passeios & Experiências */}
                  {tourItems.length > 0 && (
                    <div className="space-y-2">
                      <div className="border-b border-gray-200 pb-1.5">
                        <div className="flex items-center gap-1.5">
                          <Compass className="w-3.5 h-3.5 text-[#2C7A7B] shrink-0" />
                          <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-700">
                            {vt('toursGroupTitle')}
                          </h4>
                        </div>
                        <p className="text-[11px] text-gray-500 mt-0.5">
                          {vt('toursGroupNote')}
                        </p>
                      </div>

                      <div className="space-y-2">
                        {tourItems.map(({ item, globalIndex }, idx) => {
                          const vehicleTag = translateModalityLabel(formatModalityLabel(item), voucherLang);
                          const dateStr = formatVoucherDate(item.date, voucherLang);
                          const timeStr = item.time
                            ? formatTimeStr(item.time)
                            : ` · ${vt('timeToBeConfirmed')}`;
                          const distinctDropoff = getDistinctDropoff(item.pickup_location, item.dropoff_location);

                          return (
                            <div key={`tour-${idx}`} className="rounded-xl border border-gray-200 bg-slate-50/50 p-3 space-y-2">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                                <div className="min-w-0 space-y-0.5">
                                  {totalCount > 1 && (
                                    <span className="inline-block text-[9px] font-extrabold uppercase tracking-wider text-[#2C7A7B]">
                                      {vt('serviceIndexOf', { index: globalIndex, total: totalCount })}
                                    </span>
                                  )}
                                  <h5 className="font-extrabold text-sm sm:text-base text-gray-900 leading-snug break-words">
                                    {translateServiceTitle(formatCleanServiceTitle(item), voucherLang)}
                                  </h5>
                                </div>
                                <span
                                  title={vt('vehicleModalityLabel')}
                                  className="inline-flex items-center gap-1 self-start sm:self-auto px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#2C7A7B]/10 text-[#2C7A7B] border border-[#2C7A7B]/20 shrink-0 max-w-full"
                                >
                                  <Car className="w-3 h-3 shrink-0" />
                                  <span className="truncate">{vehicleTag}</span>
                                </span>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-gray-800 bg-white rounded-lg border border-gray-200/80 px-3 py-2">
                                <div className="flex items-start gap-1.5 min-w-0">
                                  <Calendar className="w-3.5 h-3.5 text-[#2C7A7B] shrink-0 mt-0.5" />
                                  <div className="min-w-0">
                                    <span className="text-[10px] text-gray-400 uppercase font-bold block leading-tight mb-0.5">
                                      {vt('departureDateTimeLabel')}
                                    </span>
                                    <span className="font-bold text-gray-900 break-words">{dateStr}{timeStr}</span>
                                  </div>
                                </div>

                                <div className="flex items-start gap-1.5 min-w-0">
                                  <MapPin className="w-3.5 h-3.5 text-[#2C7A7B] shrink-0 mt-0.5" />
                                  <div className="min-w-0">
                                    <span className="text-[10px] text-gray-400 uppercase font-bold block leading-tight mb-0.5">
                                      {vt('boardingLocationLabel')}
                                    </span>
                                    <span className="font-bold text-gray-900 break-words">
                                      {translateLocationFallback(item.pickup_location, voucherLang, 'toBeConfirmedDriver')}
                                    </span>
                                  </div>
                                </div>

                                <div className="flex items-start gap-1.5 min-w-0">
                                  <Users className="w-3.5 h-3.5 text-[#2C7A7B] shrink-0 mt-0.5" />
                                  <div className="min-w-0">
                                    <span className="text-[10px] text-gray-400 uppercase font-bold block leading-tight mb-0.5">
                                      {vt('passengersLabel')}
                                    </span>
                                    <span className="font-bold text-gray-900 break-words">{formatVoucherPax(item, voucherLang)}</span>
                                  </div>
                                </div>
                              </div>

                              {distinctDropoff && (
                                <p className="text-[11px] text-gray-700 bg-white px-2.5 py-1.5 rounded-lg border border-gray-100 break-words">
                                  <strong>{vt('differentDropoff')}</strong> {distinctDropoff}
                                </p>
                              )}

                              {item.notes && (
                                <p className="text-[11px] text-gray-600 bg-white px-2.5 py-1.5 rounded-lg border border-gray-100 break-words">
                                  <strong className="text-gray-700">{vt('observationLabel')}</strong> {item.notes}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {booking.notes && (
              <div className="mt-2 text-xs text-gray-600 bg-gray-50 p-2.5 rounded-lg border border-gray-100 break-words">
                <strong className="text-gray-700">{vt('bookingNotesLabel')}</strong> {booking.notes}
              </div>
            )}
          </div>

          {/* Section 3: Financial Summary */}
          <div className="border border-gray-200 rounded-xl p-3 sm:p-3.5 bg-slate-50/70">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-[#2C7A7B] shrink-0" />
              <span>{vt('financialSectionTitle')}</span>
            </h3>

            <div className="grid grid-cols-3 gap-1.5 sm:gap-3 text-center">
              <div className="bg-white p-2 sm:p-2.5 rounded-lg border border-gray-200 min-w-0 flex flex-col justify-center">
                <span className="text-[9px] sm:text-[10px] text-gray-400 font-bold uppercase leading-tight block mb-0.5 break-words">
                  {vt('totalAmountLabel')}
                </span>
                <span className="text-sm sm:text-xl font-black text-gray-900 whitespace-nowrap">
                  {formatPrice(financial?.amountTotal ?? booking.amount_total)}
                </span>
                {Number(financial?.discount || 0) > 0 && (
                  <span className="block text-[9px] sm:text-[10px] text-gray-500 mt-0.5 leading-tight break-words">
                    {vt('grossAndDiscount', {
                      gross: formatPrice(financial.amountGross),
                      discount: formatPrice(financial.discount),
                    })}
                  </span>
                )}
              </div>

              <div className="bg-white p-2 sm:p-2.5 rounded-lg border border-emerald-200 min-w-0 flex flex-col justify-center">
                <span className="text-[9px] sm:text-[10px] text-emerald-600 font-bold uppercase leading-tight block mb-0.5 break-words">
                  {isPartialPaid
                    ? vt('amountPaidDepositLabel', { pct: financial?.paidPercentage })
                    : vt('amountPaidLabel')}
                </span>
                <span className="text-sm sm:text-xl font-black text-emerald-600 whitespace-nowrap">
                  {formatPrice(financial?.amountPaid ?? booking.amount_paid)}
                </span>
              </div>

              <div className="bg-white p-2 sm:p-2.5 rounded-lg border border-amber-200 min-w-0 flex flex-col justify-center">
                <span className="text-[9px] sm:text-[10px] text-amber-700 font-bold uppercase leading-tight block mb-0.5 break-words">
                  {vt('balanceOnBoardingLabel')}
                </span>
                <span className="text-sm sm:text-xl font-black text-amber-800 whitespace-nowrap">
                  {formatPrice(financial?.remainingBalance ?? booking.remaining_balance)}
                </span>
              </div>
            </div>

            {Number(financial?.remainingBalance ?? booking.remaining_balance) > 0 && (
              <p className="mt-2 text-xs text-amber-900 bg-amber-50 p-2.5 rounded-lg border border-amber-200 flex items-start sm:items-center gap-2 font-medium leading-snug">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
                <span>
                  {vt('remainingBalanceNoticePrefix')}{' '}
                  <strong>{formatPrice(financial?.remainingBalance ?? booking.remaining_balance)}</strong>{' '}
                  {vt('remainingBalanceNoticeSuffix')}
                </span>
              </p>
            )}
          </div>

          {/* Section 4: Boarding Guidelines & Rules */}
          <div className="border border-gray-200 rounded-xl p-3 space-y-1.5">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2C7A7B] shrink-0" />
              <span>{vt('guidelinesSectionTitle')}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700 leading-snug">
              <div className="flex items-start gap-1.5 min-w-0">
                <span className="text-[#2C7A7B] font-bold shrink-0">1.</span>
                <p className="min-w-0 break-words">
                  <strong>{vt('guideline1Title')}</strong> {vt('guideline1Text')}
                </p>
              </div>
              <div className="flex items-start gap-1.5 min-w-0">
                <span className="text-[#2C7A7B] font-bold shrink-0">2.</span>
                <p className="min-w-0 break-words">
                  <strong>{vt('guideline2Title')}</strong> {vt('guideline2Text')}
                </p>
              </div>
              <div className="flex items-start gap-1.5 min-w-0">
                <span className="text-[#2C7A7B] font-bold shrink-0">3.</span>
                <p className="min-w-0 break-words">
                  <strong>{vt('guideline3Title')}</strong> {vt('guideline3Text')}
                </p>
              </div>
              <div className="flex items-start gap-1.5 min-w-0">
                <span className="text-[#2C7A7B] font-bold shrink-0">4.</span>
                <p className="min-w-0 break-words">
                  <strong>{vt('guideline4Title')}</strong> {vt('guideline4Text')} <strong>(88) 98846-3182</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="bg-gray-900 text-gray-400 py-3 px-4 text-center text-[10px] space-y-0.5">
          <p className="font-bold text-white">{vt('footerTitle')}</p>
          <p>{vt('footerSubtitle')}</p>
        </div>
      </div>
      
      {/* Modal PIX Simplificado (Raw HTML/Tailwind) */}
      {isPixModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-sm bg-white rounded-2xl p-5 sm:p-6 shadow-2xl border border-gray-100 flex flex-col items-center text-center max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setIsPixModalOpen(false)}
              className="absolute top-3 right-3 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <XCircle className="w-6 h-6" />
            </button>

            <div className="flex flex-col items-center gap-2 mb-6 mt-2">
              <QrCode className="w-8 h-8 text-[#2C7A7B]" />
              <h2 className="text-lg font-bold text-gray-900">{vt('pixTitle')}</h2>
              <p className="text-sm text-gray-500 font-medium">{vt('pixSubtitle')}</p>
            </div>

            {pixData ? (
              <div className="w-full flex flex-col items-center space-y-5">
                {pixData.qrCodeBase64 ? (
                  <img
                    src={`data:image/jpeg;base64,${pixData.qrCodeBase64}`}
                    alt="QR Code Pix"
                    className="w-48 h-48 sm:w-56 sm:h-56 mx-auto object-contain p-2 bg-white rounded-xl border border-gray-200"
                  />
                ) : (
                  <div className="w-48 h-48 sm:w-56 sm:h-56 bg-gray-100 flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300">
                    <QrCode className="w-8 h-8 text-gray-400 mb-2" />
                    <p className="text-xs font-semibold text-gray-500">{vt('pixUnavailableQr')}</p>
                  </div>
                )}

                <div className="w-full space-y-2">
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider text-center">{vt('pixCopyPasteTitle')}</p>
                  <div className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 flex items-center gap-2">
                    <p className="text-xs text-gray-600 font-mono break-all line-clamp-2 text-left flex-1 select-all">
                      {pixData.qrCode || vt('pixUnavailableCode')}
                    </p>
                  </div>
                  <button
                    onClick={handleCopyPix}
                    disabled={!pixData.qrCode}
                    className="w-full mt-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {copied ? <CheckCircle className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                    {copied ? vt('pixCopied') : vt('pixCopyBtn')}
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500 my-8">{vt('pixMissingSession')}</p>
            )}
          </div>
        </div>
      )}

      {/* Modal Disparo Manual de E-mail (Resend) */}
      {isEmailModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 no-print animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl border border-gray-100 flex flex-col space-y-4 max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => {
                if (!sendingEmail) {
                  setIsEmailModalOpen(false);
                  setEmailFeedback(null);
                }
              }}
              disabled={sendingEmail}
              className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors cursor-pointer disabled:opacity-50"
            >
              <XCircle className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
              <div className="w-10 h-10 rounded-xl bg-[#2C7A7B]/10 flex items-center justify-center text-[#2C7A7B] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-gray-900 leading-tight">
                  {vt('emailModalTitle')}
                </h3>
                <p className="text-xs text-gray-500 font-medium">
                  {vt('locatorLabel')} <span className="font-mono font-bold text-gray-700">{booking?.code || formattedCode}</span>
                </p>
              </div>
            </div>

            <form onSubmit={handleSendEmailManual} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  {vt('emailRecipientLabel')}
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="cliente@email.com"
                    disabled={sendingEmail}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2C7A7B] focus:border-transparent transition-all disabled:bg-gray-100 disabled:text-gray-500"
                  />
                </div>
                <p className="text-[11px] text-gray-500 mt-1">
                  {vt('emailRecipientHelp')}
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  {vt('emailLangLabel')}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEmailLang('pt')}
                    disabled={sendingEmail}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      emailLang === 'pt'
                        ? 'bg-[#2C7A7B]/10 border-[#2C7A7B] text-[#2C7A7B]'
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>🇧🇷 Português</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEmailLang('en')}
                    disabled={sendingEmail}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      emailLang === 'en'
                        ? 'bg-[#2C7A7B]/10 border-[#2C7A7B] text-[#2C7A7B]'
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>🇺🇸 English</span>
                  </button>
                </div>
              </div>

              {emailFeedback && (
                <div
                  className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                    emailFeedback.type === 'success'
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                      : 'bg-rose-50 text-rose-900 border border-rose-200'
                  }`}
                >
                  {emailFeedback.type === 'success' ? (
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  )}
                  <span>{emailFeedback.message}</span>
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsEmailModalOpen(false);
                    setEmailFeedback(null);
                  }}
                  disabled={sendingEmail}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {vt('cancel')}
                </button>

                <button
                  type="submit"
                  disabled={sendingEmail || !emailInput.trim()}
                  className="inline-flex items-center gap-2 bg-[#2C7A7B] hover:bg-[#235f60] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {sendingEmail ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
                  <span>{sendingEmail ? vt('sending') : vt('confirmAndSend')}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
