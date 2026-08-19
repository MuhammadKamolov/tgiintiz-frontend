import Container from '~/component/common/container/container';
import classes from './contact-catalog.module.css';
import SectionHeader from '~/component/common/section-header/section-header';
import { DEPARTMENTS_DATA, REQUISITES_DATA } from '~/constants/contacts';

const ContactsCatalog = () => {
  return (
    <div className={classes.section}>
      <Container>
        <SectionHeader
          titleAs="h2"
          subTitle="КОНТАКТЫ И РЕКВИЗИТЫ"
          title="Связь с институтом и отдельными службами"
          className={classes.contact}
        />
        <div className={classes.header_badges}>
          <div className={classes.info_badge}>
            <span className={classes.badge_label}>Центральный офис</span>
            <span className={classes.badge_value}>г. Душанбе, ул. Н. Хувайдуллоева, 2/1</span>
          </div>
          <div className={classes.info_badge}>
            <span className={classes.badge_label}>График работы</span>
            <span className={classes.badge_value}>Пн–Пт: 08:00 – 17:00</span>
          </div>
          <div className={classes.info_badge}>
            <span className={classes.badge_label}>Единый E-mail</span>
            <a href="mailto:info@giintiz.tj" className={classes.badge_link}>
              info@giintiz.tj
            </a>
          </div>
        </div>
        <div className={classes.departments_grid}>
          {DEPARTMENTS_DATA.map((item) => (
            <div className={classes.dept_card} key={item.id}>
              <div className={classes.dept_header}>
                <h3 className={classes.dept_title}>{item.title}</h3>
                <span className={classes.dept_position}>{item.position}</span>
                <p className={classes.dept_head}>{item.head}</p>
              </div>

              <ul className={classes.contact_list}>
                <li className={classes.contact_item}>
                  <svg
                    className={classes.icon}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <a href={`tel:${item.phone.replace(/[^\d+]/g, '')}`}>{item.phone}</a>
                </li>

                <li className={classes.contact_item}>
                  <svg
                    className={classes.icon}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <a href={`mailto:${item.email}`}>{item.email}</a>
                </li>

                <li className={classes.contact_item}>
                  <svg
                    className={classes.icon}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>{item.schedule}</span>
                </li>
              </ul>
            </div>
          ))}
        </div>

        <div className={classes.bottom_grid}>
          <div className={classes.map_box}>
            <iframe
              src="https://yandex.ru/map-widget/v1/?ll=68.771581%2C38.578820&z=16&pt=68.771581,38.578820,pm2rdm"
              title="Институт ТаджикГИИНТИЗ на карте"
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen={true}
            />
          </div>
          <div className={classes.requisites_card}>
            <div className={classes.requisites_header}>
              <span className={classes.requisites_tag}>Юридические данные</span>
              <h3 className={classes.requisites_title}>Реквизиты организации</h3>
            </div>

            <div className={classes.req_list}>
              {REQUISITES_DATA.map((item, index) => (
                <div className={classes.req_row} key={index}>
                  <span className={classes.req_label}>{item.label}</span>
                  <span className={classes.req_value}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ContactsCatalog;
