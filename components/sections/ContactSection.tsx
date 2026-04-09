import { Phone, MessageCircle, Clock, Mail } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import LeadForm from '@/components/shared/LeadForm';
import { siteConfig } from '@/content/config/site';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-slate-950/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Контакты"
            title="Записаться на консультацию"
            description="Оставь заявку — и Матвей свяжется с тобой в течение дня."
          />
        </AnimatedSection>

        <div className="mt-14 grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <AnimatedSection direction="left" delay={0.1}>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
              <h3 className="text-white font-bold text-lg mb-6">Оставить заявку</h3>
              <LeadForm source="contact-section" />
            </div>
          </AnimatedSection>

          {/* Contacts */}
          <AnimatedSection direction="right" delay={0.2}>
            <div className="space-y-5">
              {/* Contact items */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-white font-bold text-lg mb-5">Прямые контакты</h3>
                <div className="space-y-4">
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-11 h-11 bg-[#F97316]/15 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#F97316]/25 transition-colors">
                      <Phone className="w-5 h-5 text-[#F97316]" />
                    </div>
                    <div>
                      <div className="text-slate-500 text-xs uppercase tracking-wide">Телефон</div>
                      <div className="text-white font-semibold group-hover:text-[#F97316] transition-colors">{siteConfig.phoneDisplay}</div>
                    </div>
                  </a>

                  <a
                    href={siteConfig.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-11 h-11 bg-[#F97316]/15 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#F97316]/25 transition-colors">
                      <MessageCircle className="w-5 h-5 text-[#F97316]" />
                    </div>
                    <div>
                      <div className="text-slate-500 text-xs uppercase tracking-wide">Telegram</div>
                      <div className="text-white font-semibold group-hover:text-[#F97316] transition-colors">{siteConfig.telegramDisplay}</div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-11 h-11 bg-[#F97316]/15 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#F97316]/25 transition-colors">
                      <Mail className="w-5 h-5 text-[#F97316]" />
                    </div>
                    <div>
                      <div className="text-slate-500 text-xs uppercase tracking-wide">Email</div>
                      <div className="text-white font-semibold group-hover:text-[#F97316] transition-colors">{siteConfig.email}</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Work schedule */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-[#F97316]" />
                  <h3 className="text-white font-bold">Режим работы</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Онлайн-консультации</span>
                    <span className="text-white">Пн – Пт, 10:00–20:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Telegram (ответы)</span>
                    <span className="text-white">Пн – Вс, в течение дня</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Время ответа</span>
                    <span className="text-[#F97316] font-medium">До нескольких часов</span>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
                <div className="w-full h-32 bg-slate-800/50 rounded-xl flex items-center justify-center">
                  <span className="text-slate-500 text-sm">Онлайн-формат · Работаем из любой точки мира</span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
