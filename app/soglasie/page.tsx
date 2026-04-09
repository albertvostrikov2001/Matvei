import type { Metadata } from 'next';
import { siteConfig } from '@/content/config/site';

export const metadata: Metadata = {
  title: 'Согласие на обработку персональных данных',
  description: 'Форма согласия на обработку персональных данных.',
  robots: { index: false },
};

export default function SoglasniePage() {
  return (
    <section className="pt-32 pb-20 lg:pt-40">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-white mb-2">Согласие на обработку персональных данных</h1>
        <p className="text-slate-500 text-sm mb-10">В соответствии с Федеральным законом № 152-ФЗ «О персональных данных»</p>

        <div className="space-y-6 text-slate-300 leading-relaxed text-sm">

          <div className="bg-[#F97316]/10 border border-[#F97316]/20 rounded-xl p-5">
            <p className="text-slate-300 text-sm">
              Настоящим я, физическое лицо (далее — «Субъект»), свободно, своей волей и в своём интересе даю согласие <strong className="text-white">[НАЗВАНИЕ ИП]</strong> (ИНН: <strong className="text-white">[ИНН]</strong>), являющемуся оператором персональных данных (далее — «Оператор»), на обработку следующих персональных данных.
            </p>
          </div>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Перечень персональных данных</h2>
            <ul className="list-disc list-inside space-y-1 text-slate-400">
              <li>Фамилия, имя, отчество</li>
              <li>Номер телефона</li>
              <li>Адрес электронной почты</li>
              <li>Иная информация, добровольно предоставленная через формы на Сайте</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Цели обработки персональных данных</h2>
            <ul className="list-disc list-inside space-y-1 text-slate-400">
              <li>Рассмотрение заявок на оказание услуг</li>
              <li>Связь с субъектом персональных данных по вопросам услуг</li>
              <li>Исполнение договорных обязательств</li>
              <li>Направление информационных и рекламных материалов (при соответствующем согласии)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Действия с персональными данными</h2>
            <p>
              Согласие даётся на следующие действия с персональными данными: сбор, запись, систематизация, накопление, хранение, уточнение (обновление, изменение), извлечение, использование, передача (в случаях, предусмотренных законодательством), обезличивание, блокирование, удаление, уничтожение.
            </p>
            <p className="mt-2">
              Обработка персональных данных осуществляется как с использованием средств автоматизации, так и без таковых.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Срок действия согласия</h2>
            <p>
              Настоящее согласие действует с момента его предоставления до момента отзыва субъектом персональных данных.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Порядок отзыва согласия</h2>
            <p>
              Субъект персональных данных вправе в любое время отозвать настоящее согласие, направив письменное уведомление Оператору:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
              <li>По email: <strong className="text-white">[EMAIL]</strong></li>
              <li>По почте: <strong className="text-white">[АДРЕС]</strong></li>
            </ul>
            <p className="mt-2">
              В случае отзыва согласия Оператор прекращает обработку персональных данных и уничтожает их в течение 30 дней с даты получения отзыва, если иное не предусмотрено законодательством.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Передача третьим лицам</h2>
            <p>
              Персональные данные не передаются третьим лицам без согласия субъекта, за исключением случаев, прямо предусмотренных законодательством Российской Федерации.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Права субъекта</h2>
            <p>В соответствии с Федеральным законом № 152-ФЗ субъект персональных данных имеет право:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
              <li>На получение информации об обработке персональных данных</li>
              <li>На уточнение, блокировку или уничтожение персональных данных</li>
              <li>На отзыв настоящего согласия</li>
              <li>На обжалование действий Оператора в уполномоченный орган по защите прав субъектов персональных данных</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">Контакты оператора</h2>
            <div className="space-y-1 text-slate-400">
              <p><strong className="text-white">[НАЗВАНИЕ ИП]</strong></p>
              <p>ИНН: <strong className="text-white">[ИНН]</strong></p>
              <p>Адрес: <strong className="text-white">[АДРЕС]</strong></p>
              <p>Email: <strong className="text-white">[EMAIL]</strong></p>
            </div>
          </section>

          <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 mt-8">
            <p className="text-slate-400 text-xs">
              Нажимая кнопку «Записаться» или «Получить» на формах Сайта {siteConfig.siteUrl}, вы подтверждаете, что ознакомились с настоящим Согласием на обработку персональных данных, Политикой конфиденциальности и принимаете их условия в полном объёме.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
