import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { store } from '@/store';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import CreatePassModal from './CreatePassModal';
const CardImage = ({ card_images, children }) => {
    const navigate = useNavigate();
    const { state, dispatch } = useContext(store);
    const { passStudent } = state.ui; // Added showSpecialOnly
    const { permit_states } = state.ui;
    const DailyPasses = passStudent.filter((pass) => pass.type === 'daily');
    const FilteredPassByTime = DailyPasses.sort((a, b) => new Date(b.requested_timestamp).getTime() - new Date(a.requested_timestamp).getTime());
    const NewPass = FilteredPassByTime[0];
    const ShowSleep = state.ui.showSleep;
    const [passRoute, setPassRoute] = useState('');
    const [image, setImage] = useState(card_images[0]);
    const [filterClass, setFilterClass] = useState('');
    const [indicator, setIndicator] = useState('');
    const [showSettings, setShowSettings] = useState(false);
    const now = new Date();
    const hours = now.getHours();
    // UseEffect to handle the card image and brightness for sleep mode
    useEffect(() => {
        if (hours >= 23) {
            setImage(card_images[2]);
            setFilterClass('brightness-100 contrast-50 opacity-80');
            dispatch({ type: 'SET_SLEEP', payload: true });
        }
        else {
            setImage(card_images[0]);
            setFilterClass('');
            dispatch({ type: 'SET_SLEEP', payload: false });
        }
    }, [hours]);
    // Red filter and text change logic for special permissions
    useEffect(() => {
        if (permit_states.state === 'blocked') {
            setFilterClass('brightness-50 contrast-70 opacity-90 sepia-100 hue-rotate-30 saturate-150'); // Red filter
            setIndicator('bg-red-500');
        }
        else {
            setIndicator('bg-green-500');
        }
    }, [permit_states]);
    useEffect(() => {
        if (ShowSleep === true) {
            setShowSettings(false);
        }
    }, [ShowSleep]);
    useEffect(() => {
        if (NewPass?.status === 'in_review' && NewPass?.type === 'daily' || NewPass?.status === 'active' && NewPass?.type === 'daily') {
            setPassRoute(NewPass.id);
            setImage(card_images[1]);
        }
    }, [NewPass]);
    const handleRouteOrShowSettings = () => {
        if (ShowSleep === true) {
            setShowSettings(false);
        }
        else if (NewPass?.status === 'in_review' && NewPass?.type === 'daily' || NewPass?.status === 'active' && NewPass?.type === 'daily') {
            navigate(`/pass/${passRoute}`);
        }
        else {
            handleShowSettings();
        }
    };
    const handleShowSettings = () => {
        setShowSettings(!showSettings);
    };
    const handleCloseSettings = () => {
        setShowSettings(false);
    };
    return (_jsxs("div", { className: cn(''), children: [_jsx(Card, { onClick: handleRouteOrShowSettings, className: cn('shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]'), children: _jsx("img", { src: image, alt: "image", className: cn('w-full object-cover', filterClass) }) }), showSettings && _jsx(CreatePassModal, { show: showSettings, onClose: handleCloseSettings }), children] }));
};
export default CardImage;
