'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { DayPicker } from 'react-day-picker';
import { cn } from '@/lib/utils';
function Calendar({ className, classNames, selected, onSelect, ...props }) {
    return (_jsx(DayPicker, { mode: "single", selected: selected, onSelect: (range) => onSelect?.(range), showOutsideDays: true, weekStartsOn: 0, className: cn(className, 'bg-[#8aaaea] rounded-base p-2 shadow-light border-2 border-border' // Main calendar styling
        ), classNames: {
            months: 'flex flex-col space-y-2', // Month styling
            month: 'space-y-2',
            caption: 'flex justify-center text-text pt-1 relative items-center',
            caption_label: 'text-sm font-bold', // Month title styling
            nav: 'flex items-center justify-between px-4', // Navigation buttons
            nav_button: 'h-6 w-6 bg-transparent p-0', // Navigation button size
            table: 'w-full border-collapse',
            head_row: 'grid grid-cols-7', // 7 columns for the week
            head_cell: 'text-center text-text rounded-base font-base text-sm', // Styling for weekday labels (Su, Mo, etc.)
            row: 'grid grid-cols-7 gap-1', // Ensure 7 days per row with a little gap
            cell: 'h-10 w-10 text-center text-sm p-0 relative rounded-base', // Day cell size
            day: 'h-10 w-10 p-0 text-center text-sm font-base rounded-base aria-selected:bg-black aria-selected:text-white', // Styling for each day
            day_selected: '!bg-black text-white rounded-base', // Styling for the selected day
            day_today: 'bg-white text-text', // Styling for today's date
            day_outside: 'text-black opacity-50', // Styling for days outside the current month
            day_disabled: 'opacity-50 rounded-base',
            day_range_middle: 'aria-selected:bg-white aria-selected:text-black',
            day_hidden: 'invisible',
            ...classNames,
        }, ...props }));
}
Calendar.displayName = 'Calendar';
export { Calendar };
