import { useState, type FormEvent } from 'react';
import { SITE_CONFIG } from '@/data/site';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface FormData {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

const initialData: FormData = {
  name: '',
  phone: '',
  date: '',
  time: '',
  guests: '2',
  message: '',
};

const timeSlots = ['12:00', '12:30', '13:00', '13:30', '19:00', '19:30', '20:00', '20:30', '21:00'];

export default function ReservationForm() {
  const [formData, setFormData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'validating' | 'success'>('idle');

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!formData.name.trim()) errs.name = 'Veuillez indiquer votre nom.';
    if (!formData.phone.trim()) {
      errs.phone = 'Veuillez indiquer votre numéro de téléphone.';
    } else if (!/^[+\d\s()-]{6,}$/.test(formData.phone.trim())) {
      errs.phone = 'Numéro de téléphone invalide.';
    }
    if (!formData.date) {
      errs.date = 'Veuillez choisir une date.';
    } else {
      const selected = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) errs.date = 'La date ne peut pas être dans le passé.';
    }
    if (!formData.time) errs.time = 'Veuillez choisir une heure.';
    if (!formData.guests || parseInt(formData.guests) < 1) errs.guests = 'Au moins 1 convive.';
    return errs;
  }

  function handleChange(field: keyof FormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setStatus('validating');

    const guestLabel = `${formData.guests} ${parseInt(formData.guests) > 1 ? 'personnes' : 'personne'}`;
    const messageText =
      `Bonjour Mboa Kitchen, je souhaite réserver une table.\n\n` +
      `Nom: ${formData.name}\n` +
      `Date: ${formData.date}\n` +
      `Heure: ${formData.time}\n` +
      `Convives: ${guestLabel}\n` +
      `Téléphone: ${formData.phone}` +
      (formData.message ? `\nNote: ${formData.message}` : '');

    const encoded = encodeURIComponent(messageText);
    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;

    // Open WhatsApp in a new tab
    window.open(url, '_blank', 'noopener,noreferrer');

    // Show confirmation that WhatsApp was opened (not that reservation is confirmed)
    setTimeout(() => {
      setStatus('success');
      setFormData(initialData);
    }, 800);
  }

  const todayISO = new Date().toISOString().split('T')[0];

  return (
    <section id="reservation" className="scroll-margin-section py-20 lg:py-32 bg-white">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-orange text-sm font-semibold tracking-[0.18em] uppercase mb-4 block">Réservation</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-forest leading-tight mb-4 text-balance">
            Réservez votre table
          </h2>
          <p className="text-charcoal/60 text-lg leading-relaxed">
            Remplissez le formulaire et nous ouvrons WhatsApp avec votre demande prête à envoyer.
          </p>
        </div>

        <div className="bg-cream rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm">
          {status === 'success' && (
            <div className="mb-8 flex items-start gap-3 p-4 rounded-xl bg-forest/5 border border-forest/15">
              <CheckCircle2 className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-forest text-sm">WhatsApp a été ouvert avec votre demande.</p>
                <p className="text-charcoal/60 text-sm mt-1">
                  Votre réservation n'est pas encore confirmée. Envoyez le message sur WhatsApp et nous reviendrons vers vous pour confirmer votre table.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-3 text-orange text-sm font-semibold hover:underline"
                >
                  Faire une nouvelle réservation
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="grid sm:grid-cols-2 gap-5">
            {/* Name */}
            <div className="sm:col-span-2">
              <label htmlFor="res-name" className="block text-sm font-medium text-forest mb-2">
                Nom complet <span className="text-orange">*</span>
              </label>
              <input
                id="res-name"
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border bg-white text-charcoal placeholder-charcoal/30 focus:outline-none focus:ring-2 transition-all ${
                  errors.name ? 'border-red-400 focus:ring-red-300' : 'border-cream focus:ring-forest/30 focus:border-forest'
                }`}
                placeholder="Votre nom"
                aria-invalid={!!errors.name}
              />
              {errors.name && (
                <p className="flex items-center gap-1.5 mt-2 text-sm text-red-600">
                  <AlertCircle className="w-4 h-4" /> {errors.name}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="res-phone" className="block text-sm font-medium text-forest mb-2">
                Téléphone <span className="text-orange">*</span>
              </label>
              <input
                id="res-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border bg-white text-charcoal placeholder-charcoal/30 focus:outline-none focus:ring-2 transition-all ${
                  errors.phone ? 'border-red-400 focus:ring-red-300' : 'border-cream focus:ring-forest/30 focus:border-forest'
                }`}
                placeholder="+237 6 00 00 00 00"
                aria-invalid={!!errors.phone}
              />
              {errors.phone && (
                <p className="flex items-center gap-1.5 mt-2 text-sm text-red-600">
                  <AlertCircle className="w-4 h-4" /> {errors.phone}
                </p>
              )}
            </div>

            {/* Guests */}
            <div>
              <label htmlFor="res-guests" className="block text-sm font-medium text-forest mb-2">
                Nombre de convives <span className="text-orange">*</span>
              </label>
              <select
                id="res-guests"
                value={formData.guests}
                onChange={(e) => handleChange('guests', e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border bg-white text-charcoal focus:outline-none focus:ring-2 transition-all ${
                  errors.guests ? 'border-red-400 focus:ring-red-300' : 'border-cream focus:ring-forest/30 focus:border-forest'
                }`}
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n} {n > 1 ? 'personnes' : 'personne'}</option>
                ))}
                <option value="13">Plus de 12 (groupe)</option>
              </select>
              {errors.guests && (
                <p className="flex items-center gap-1.5 mt-2 text-sm text-red-600">
                  <AlertCircle className="w-4 h-4" /> {errors.guests}
                </p>
              )}
            </div>

            {/* Date */}
            <div>
              <label htmlFor="res-date" className="block text-sm font-medium text-forest mb-2">
                Date <span className="text-orange">*</span>
              </label>
              <input
                id="res-date"
                type="date"
                min={todayISO}
                value={formData.date}
                onChange={(e) => handleChange('date', e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border bg-white text-charcoal focus:outline-none focus:ring-2 transition-all ${
                  errors.date ? 'border-red-400 focus:ring-red-300' : 'border-cream focus:ring-forest/30 focus:border-forest'
                }`}
                aria-invalid={!!errors.date}
              />
              {errors.date && (
                <p className="flex items-center gap-1.5 mt-2 text-sm text-red-600">
                  <AlertCircle className="w-4 h-4" /> {errors.date}
                </p>
              )}
            </div>

            {/* Time */}
            <div>
              <label htmlFor="res-time" className="block text-sm font-medium text-forest mb-2">
                Heure <span className="text-orange">*</span>
              </label>
              <select
                id="res-time"
                value={formData.time}
                onChange={(e) => handleChange('time', e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border bg-white text-charcoal focus:outline-none focus:ring-2 transition-all ${
                  errors.time ? 'border-red-400 focus:ring-red-300' : 'border-cream focus:ring-forest/30 focus:border-forest'
                }`}
              >
                <option value="">Choisir une heure</option>
                {timeSlots.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              {errors.time && (
                <p className="flex items-center gap-1.5 mt-2 text-sm text-red-600">
                  <AlertCircle className="w-4 h-4" /> {errors.time}
                </p>
              )}
            </div>

            {/* Message */}
            <div className="sm:col-span-2">
              <label htmlFor="res-message" className="block text-sm font-medium text-forest mb-2">
                Message (optionnel)
              </label>
              <textarea
                id="res-message"
                rows={3}
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-cream bg-white text-charcoal placeholder-charcoal/30 focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest transition-all resize-none"
                placeholder="Allergies, occasion spéciale, demandes particulières…"
              />
            </div>

            {/* Submit */}
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={status === 'validating'}
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange text-white font-semibold rounded-full hover:bg-orange-dark transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'validating' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Ouverture de WhatsApp…
                  </>
                ) : (
                  'Envoyer via WhatsApp'
                )}
              </button>
              <p className="text-center text-charcoal/40 text-xs mt-4">
                La réservation n'est pas confirmée tant que nous n'avons pas répondu sur WhatsApp.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
