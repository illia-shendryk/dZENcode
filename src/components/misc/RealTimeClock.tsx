import React, { useEffect, useState } from "react";
import "../../styles/misc/realTimeClock.scss"
import { useTranslation } from "react-i18next";
import i18n from "@/i18n";
import { mapLocale } from "@/types/Constants";

const RealTimeClock: React.FC = () => {
    const { t } = useTranslation();
    const [dateTime, setDateTime] = useState(new Date());
    const [locale, setLocale] = useState(mapLocale(i18n.language));

    useEffect(() => {
        setLocale(mapLocale(i18n.language));
    }, [i18n.language]);

    useEffect(() => {
        const timer = setInterval(() => setDateTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const daysOfWeek: string[] = t("realTimeClock.days", { returnObjects: true }) as string[];
    const dayName = daysOfWeek[dateTime.getDay()];

    const dateString = dateTime.toLocaleDateString(locale, {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });

    const timeString = dateTime.toLocaleTimeString(locale, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });

    return (
        <div className="real-time-clock">
            <div className="real-time-clock__day">
                {dayName}
            </div>
            <div className="real-time-clock__date">
                {dateString}
                <svg className="real-time-clock__icon">
                    <use href="/sprite.svg#icon-clock" />
                </svg>
                <span className="real-time-clock__time">
                    {timeString}
                </span>
            </div>
        </div>
    );
};

export default RealTimeClock;