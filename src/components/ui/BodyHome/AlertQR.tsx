import React, { useContext, useRef } from 'react';
import { store } from '@/store';
import { cn } from '@/lib/utils';
import {
    Dialog,
    DialogPortal,
    DialogOverlay,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import QRCode from 'react-qr-code';
import html2canvas from 'html2canvas'; 

interface AlertQRProps {
    children?: React.ReactNode;
    show: boolean;
    onClose: () => void;
}

const AlertQR = ({ children, show, onClose }: AlertQRProps) => {
    const { state } = useContext(store);
    const student = state.user.student;
    const qrCodeRef = useRef<HTMLDivElement>(null);

    const handleDownload = async () => {
        if (qrCodeRef.current) {
            const canvas = await html2canvas(qrCodeRef.current); 
            const link = document.createElement('a');
            link.href = canvas.toDataURL('image/png'); 
            link.download = 'qr_code.png'; 
            link.click();
        }
    };

    return (
        <div className={cn('')}>
            <Dialog open={show} onOpenChange={onClose}>
                <DialogPortal>
                    <DialogOverlay className="fixed inset-0 bg-black opacity-50" />
                    <DialogContent className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-md shadow-lg">
                        <DialogDescription>
                            <div ref={qrCodeRef} className="mx-auto flex justify-center">
                                <QRCode value={String(student.id)} size={200} />
                            </div>
                        </DialogDescription>
                        <DialogFooter className='flex flex-row justify-center items-center gap-8'>
                            <Button className='bg-white font-ibm-plex-mono font-bold' onClick={handleDownload}>
                                Descargar
                            </Button>
                            <DialogClose asChild>
                                <Button className='bg-secondary font-ibm-plex-mono font-bold' onClick={onClose}>
                                    Cerrar
                                </Button>
                            </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </DialogPortal>
            </Dialog>
            {children}
        </div>
    );
};

export default AlertQR;
