import React from 'react';
import "../../../styles/common/formatter/dateFormatter.scss"
import i18n from '@/i18n';
import { mapLocale } from '@/types/Constants';

interface DateFormatterProps {
  ticks: number;
}

const DateFormatter: React.FC<DateFormatterProps> = ({ ticks }) => {
  const date = new Date(ticks);

  const locale = mapLocale(i18n.language);
  const shortFormat = date.toLocaleDateString(locale, { day: '2-digit', month: '2-digit' });
  const fullFormat = date.toLocaleDateString(locale, { day: '2-digit', month: 'long', year: 'numeric' });

  return (
    <div className="date-formatter">
      <div className="date-formatter__container">
        <span className="date-formatter__short">{shortFormat}</span>
        <span className="date-formatter__full">{fullFormat}</span>
      </div>
    </div>
  );
};

export default DateFormatter;