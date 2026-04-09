import type { Metadata } from 'next';
import { siteConfig } from '@/content/config/site';

export const metadata: Metadata = {
  title: 'Политика конфиденциальности',
  description: 'Политика конфиденциальности персональных данных.',
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <section className="pt-32 pb-20 lg:pt-40">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-white mb-2">Политика конфиденциальности</h1>
        <p className="text-slate-500 text-sm mb-10">Последнее обновление: апрель 2025 г.</p>

        <div className="prose prose-invert prose-sm max-w-none space-y-8 text-slate-300 leading-relaxed">

          <section>
            <h2 className="text-lg font-bold text-white mb-3">1. Общие положения</h2>
            <p>
              Настоящая Политика конфиденциальности (далее — «Политика») определяет порядок обработки и защиты персональных данных физических лиц (далее — «Пользователи»), использующих сайт {siteConfig.siteUrl} (далее — «Сайт»).
            </p>
            <p className="mt-2">
              Оператором персональных данных является: <strong className="text-white">[НАЗВАНИЕ ИП]</strong>, ИНН: <strong className="text-white">[ИНН]</strong>, адрес: <strong className="text-white">[АДРЕС]</strong>, email: <strong className="text-white">[EMAIL]</strong>.
            </p>
            <p className="mt-2">
              Использование Сайта означает безоговорочное согласие Пользователя с настоящей Политикой и указанными в ней условиями обработки персональных данных.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">2. Перечень обрабатываемых персональных данных</h2>
            <p>В рамках работы Сайта могут обрабатываться следующие персональные данные:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
              <li>Имя (фамилия, имя, отчество при наличии)</li>
              <li>Номер телефона</li>
              <li>Адрес электронной почты</li>
              <li>Ник/имя пользователя в мессенджерах (при предоставлении)</li>
              <li>Информация, добровольно сообщённая в форме обратной связи</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">3. Цели обработки персональных данных</h2>
            <p>Персональные данные обрабатываются в следующих целях:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
              <li>Обработка запросов и заявок на консультацию</li>
              <li>Связь с Пользователем по вопросам оказания услуг</li>
              <li>Направление информационных материалов (при наличии согласия)</li>
              <li>Улучшение качества Сайта и предоставляемых услуг</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">4. Правовые основания обработки</h2>
            <p>
              Обработка персональных данных осуществляется на основании: согласия субъекта персональных данных (ст. 6 Федерального закона № 152-ФЗ «О персональных данных»), а также при необходимости — в целях исполнения договора, стороной которого является субъект персональных данных.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">5. Порядок и условия обработки</h2>
            <p>
              Оператор обрабатывает персональные данные Пользователей с соблюдением следующих принципов: законности, справедливости, ограничения обработки, минимизации данных, точности, ограничения хранения, целостности и конфиденциальности.
            </p>
            <p className="mt-2">
              Персональные данные не передаются третьим лицам без согласия Пользователя, за исключением случаев, предусмотренных законодательством Российской Федерации.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">6. Срок хранения данных</h2>
            <p>
              Персональные данные хранятся в течение срока, необходимого для достижения целей обработки, либо до момента отзыва согласия субъектом персональных данных, если иное не предусмотрено законодательством.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">7. Права субъекта персональных данных</h2>
            <p>Пользователь вправе:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
              <li>Получить информацию об обработке своих персональных данных</li>
              <li>Потребовать уточнения, блокировки или уничтожения персональных данных</li>
              <li>Отозвать согласие на обработку персональных данных</li>
              <li>Обжаловать действия Оператора в уполномоченных органах</li>
            </ul>
            <p className="mt-2">
              Для реализации своих прав Пользователь может направить обращение на адрес: <strong className="text-white">[EMAIL]</strong>
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">8. Использование cookies</h2>
            <p>
              Сайт может использовать файлы cookies для улучшения работы Сайта и персонализации пользовательского опыта. Пользователь вправе отключить использование cookies в настройках своего браузера.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">9. Изменение политики</h2>
            <p>
              Оператор оставляет за собой право вносить изменения в настоящую Политику. Актуальная версия всегда доступна на Сайте по адресу: {siteConfig.siteUrl}/privacy
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">10. Контакты оператора</h2>
            <div className="space-y-1 text-slate-400">
              <p><strong className="text-white">[НАЗВАНИЕ ИП]</strong></p>
              <p>ИНН: <strong className="text-white">[ИНН]</strong></p>
              <p>Адрес: <strong className="text-white">[АДРЕС]</strong></p>
              <p>Email: <strong className="text-white">[EMAIL]</strong></p>
              <p>Телефон: <strong className="text-white">[ТЕЛЕФОН]</strong></p>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
