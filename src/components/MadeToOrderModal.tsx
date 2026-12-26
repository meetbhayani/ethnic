'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { useEnquiry } from '@/context/EnquiryContext';

const TECHNIQUES = ['Zari', 'Cording', 'Sequin', 'Bead', 'Resham'];

export default function MadeToOrderModal() {
  const { madeToOrderModalData, closeMadeToOrderModal, submitEnquiry } = useEnquiry();
  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [baseFabric, setBaseFabric] = useState('');
  const [techniques, setTechniques] = useState<string[]>([]);
  const [colours, setColours] = useState('');
  const [motif, setMotif] = useState('');
  const [placement, setPlacement] = useState('');
  const [quantity, setQuantity] = useState('');
  const [reference, setReference] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!madeToOrderModalData.isOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && closeMadeToOrderModal();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [madeToOrderModalData.isOpen, closeMadeToOrderModal]);

  useEffect(() => {
    if (madeToOrderModalData.isOpen) {
      setSubmitted(false);
      setFormError(null);
    }
  }, [madeToOrderModalData.isOpen]);

  if (!madeToOrderModalData.isOpen) return null;

  const toggleTechnique = (technique: string) => {
    setTechniques((current) =>
      current.includes(technique) ? current.filter((item) => item !== technique) : [...current, technique],
    );
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setFormError(null);
    const result = await submitEnquiry({
      website: honeypot,
      businessName,
      contactPerson,
      phone,
      email,
      productCode: 'MADE-TO-ORDER',
      productName: 'Made-to-Order Custom Fabric',
      quantity,
      enquiryType: 'custom-jobwork',
      notes: [
        `Base fabric: ${baseFabric}`,
        `Embroidery: ${techniques.join(', ') || 'Not specified'}`,
        `Colours: ${colours}`,
        `Motif: ${motif}`,
        `Placement: ${placement}`,
        reference && `Reference / additional requirements: ${reference}`,
      ].filter(Boolean).join('\n'),
    });
    setSubmitting(false);
    if (result.ok) setSubmitted(true);
    else setFormError(result.error);
  };

  const inputClass = 'w-full rounded-lg border border-[#AD8A53]/40 bg-[#FAF8F3] px-3 py-2.5 text-sm text-[#30241F] outline-none focus:border-[#520e1b]';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#30241F]/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <button type="button" aria-label="Close made-to-order form" className="absolute inset-0" onClick={closeMadeToOrderModal} />
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[#F4EFE6] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between border-b border-[#AD8A53]/25 bg-[#F4EFE6]/95 px-6 py-5 backdrop-blur">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#91703E]">Custom development</p>
            <h2 className="mt-1 font-editorial text-3xl text-[#30241F]">Made-to-Order Project Brief</h2>
          </div>
          <button type="button" onClick={closeMadeToOrderModal} className="rounded-full border border-[#AD8A53]/40 p-2 text-[#30241F]" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-10 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
            <h3 className="mt-4 font-editorial text-3xl text-[#30241F]">Project brief received</h3>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#30241F]/75">Our team will review the requirements and contact you about samples and next steps.</p>
            <button type="button" onClick={closeMadeToOrderModal} className="mt-6 rounded-full bg-[#520e1b] px-6 py-3 text-xs uppercase tracking-widest font-semibold text-white">Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold text-[#30241F]">Business name<input required value={businessName} onChange={(e) => setBusinessName(e.target.value)} className={`${inputClass} mt-1`} /></label>
              <label className="text-xs font-semibold text-[#30241F]">Contact person<input required value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} className={`${inputClass} mt-1`} /></label>
              <label className="text-xs font-semibold text-[#30241F]">Phone<input required value={phone} onChange={(e) => setPhone(e.target.value)} className={`${inputClass} mt-1`} /></label>
              <label className="text-xs font-semibold text-[#30241F]">Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${inputClass} mt-1`} /></label>
            </div>

            <label className="block text-xs font-semibold text-[#30241F]">Preferred base fabric
              <input required value={baseFabric} onChange={(e) => setBaseFabric(e.target.value)} placeholder="e.g. silk, velvet, chanderi, net" className={`${inputClass} mt-1`} />
            </label>

            <fieldset>
              <legend className="text-xs font-semibold text-[#30241F]">Embroidery techniques</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {TECHNIQUES.map((technique) => (
                  <label key={technique} className={`cursor-pointer rounded-full border px-4 py-2 text-xs uppercase tracking-widest ${techniques.includes(technique) ? 'border-[#520e1b] bg-[#520e1b] text-white' : 'border-[#AD8A53]/40 bg-[#FAF8F3] text-[#30241F]'}`}>
                    <input type="checkbox" checked={techniques.includes(technique)} onChange={() => toggleTechnique(technique)} className="sr-only" />
                    {technique}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold text-[#30241F]">Colours / colour references<input required value={colours} onChange={(e) => setColours(e.target.value)} className={`${inputClass} mt-1`} /></label>
              <label className="text-xs font-semibold text-[#30241F]">Estimated quantity<input required value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="Metres" className={`${inputClass} mt-1`} /></label>
              <label className="text-xs font-semibold text-[#30241F]">Motif / design<input value={motif} onChange={(e) => setMotif(e.target.value)} className={`${inputClass} mt-1`} /></label>
              <label className="text-xs font-semibold text-[#30241F]">Placement / repeat<input value={placement} onChange={(e) => setPlacement(e.target.value)} placeholder="All-over, border, panel..." className={`${inputClass} mt-1`} /></label>
            </div>

            <label className="block text-xs font-semibold text-[#30241F]">Reference or additional requirements
              <textarea rows={4} value={reference} onChange={(e) => setReference(e.target.value)} className={`${inputClass} mt-1`} />
            </label>

            <input type="text" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            {formError && <p role="alert" className="rounded-lg border border-[#713B43]/30 bg-rose-50 px-3 py-2 text-xs text-[#713B43]">{formError}</p>}
            <button type="submit" disabled={submitting} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#520e1b] px-6 py-3.5 text-xs uppercase tracking-widest font-semibold text-white disabled:opacity-60">
              <Send className="h-4 w-4" /> {submitting ? 'Submitting...' : 'Submit project brief'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
