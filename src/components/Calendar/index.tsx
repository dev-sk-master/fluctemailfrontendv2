import PageContainer from "../PageContainer";
import { useMemo, type JSX } from "react";
import moment from 'moment-timezone';
import { Card, CardPreview } from "@fluentui/react-components";
import { Calendar as BigCalendar, momentLocalizer } from 'react-big-calendar';

import 'react-big-calendar/lib/css/react-big-calendar.css';

import { useIsMobile } from '@/hooks';

const { locale, timeZone } = Intl.DateTimeFormat().resolvedOptions();
// console.log(CLIENT_TIME_ZONE);
//TODO use date-fns instead
moment.locale(locale);
moment.tz.setDefault(timeZone);
const localizer = momentLocalizer(moment);


const Calendar = () => {

    const isMobile = useIsMobile();

    return (
        <PageContainer title="Calendar page" description="This is Calendar page">
            <Card>
                <CardPreview>
                    <BigCalendar
                        selectable
                        defaultView="month"
                        localizer={localizer}
                        step={60}
                        timeslots={1}
                        style={{
                            height: isMobile
                                ? 'calc(100dvh - 156px)'
                                : 'calc(100dvh - 96px)',
                            width: isMobile ? '90vw' : 'unset',
                        }}

                    />
                </CardPreview>
            </Card>
        </PageContainer>
    );
};

export default Calendar;
