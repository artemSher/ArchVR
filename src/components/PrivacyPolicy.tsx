import { Nav } from './Nav'
import { Footer } from './Footer'

export function PrivacyPolicy() {
  return (
    <div className="relative">
      <Nav />
      <main className="min-h-screen py-24">
        <div className="container-x max-w-3xl">
          <h1 className="text-4xl font-extrabold tracking-tightest md:text-5xl">
            Политика конфиденциальности
          </h1>
          <p className="mt-4 text-ink-muted">
            Последнее обновление: {new Date().toLocaleDateString('ru-RU')}
          </p>

          <div className="mt-12 space-y-8 text-ink-muted">
            <section>
              <h2 className="text-xl font-bold text-ink">1. Общие положения</h2>
              <p className="mt-3 leading-relaxed">
                Настоящая Политика конфиденциальности определяет, как ArchVR («мы», «нас» или «Компания») 
                собирает, использует и защищает информацию, которую вы предоставляете при использовании нашей 
                VR-платформы для архитектурного моделирования. Мы обязуемся защищать вашу конфиденциальность 
                и персональные данные в соответствии с Федеральным законом № 152-ФЗ «О персональных данных».
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink">2. Сбор информации</h2>
              <p className="mt-3 leading-relaxed">
                Мы собираем следующую информацию:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Персональные данные: имя, email, название компании</li>
                <li>Контактная информация: телефон, адрес (по желанию)</li>
                <li>Данные об использовании: логи доступа, IP-адрес, тип устройства</li>
                <li>Архитектурные модели и проекты, загруженные на платформу</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink">3. Использование информации</h2>
              <p className="mt-3 leading-relaxed">
                Мы используем собранную информацию для:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Предоставления доступа к VR-платформе</li>
                <li>Обработки запросов и демонстраций</li>
                <li>Улучшения качества наших услуг</li>
                <li>Связи с вами по вашим запросам</li>
                <li>Соблюдения законодательных требований</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink">4. Защита информации</h2>
              <p className="mt-3 leading-relaxed">
                Мы применяем современные методы защиты данных, включая шифрование, контроль доступа 
                и регулярные проверки безопасности. Ваши данные хранятся на защищённых серверах и передаются 
                по зашифрованным каналам связи.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink">5. Передача данных третьим лицам</h2>
              <p className="mt-3 leading-relaxed">
                Мы не передаём ваши персональные данные третьим лицам за исключением случаев, когда это 
                необходимо для выполнения обязательств перед вами, соблюдения закона или защиты наших прав. 
                Данные могут быть переданы аффилированным лицам, которые соблюдают аналогичные стандарты 
                конфиденциальности.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink">6. Ваши права</h2>
              <p className="mt-3 leading-relaxed">
                Вы имеете право на:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Доступ к вашим персональным данным</li>
                <li>Корректировку или удаление ваших данных</li>
                <li>Ограничение обработки данных</li>
                <li>Отзыв согласия на обработку данных</li>
                <li>Обжалование действий с вашими данными</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink">7. Cookies</h2>
              <p className="mt-3 leading-relaxed">
                Мы используем cookies для улучшения работы сайта, аналитики и персонализации. Вы можете 
                настроить свой браузер для отказа от cookies, однако это может ограничить функциональность 
                платформы.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink">8. Изменения политики</h2>
              <p className="mt-3 leading-relaxed">
                Мы можем обновлять настоящую Политику конфиденциальности. Изменения будут опубликованы на 
                этой странице с указанием даты обновления. Продолжение использования платформы после внесения 
                изменений означает ваше согласие с обновлённой политикой.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink">9. Контакты</h2>
              <p className="mt-3 leading-relaxed">
                Если у вас есть вопросы о настоящей Политике конфиденциальности или обработке ваших данных, 
                пожалуйста, свяжитесь с нами по адресу privacy@archvr.ru или через форму обратной связи 
                на нашем сайте.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
