import React from 'react';
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogContent, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface CustomDialogProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  description?: string;
  closeButtonText?: string;
  additionalButtons?: React.ReactNode;
  overlayClassName?: string;
  contentClassName?: string;
  footerClassName?: string;
}

const CustomDialog: React.FC<CustomDialogProps> = ({
  isOpen,
  onClose,
  children,
  title,
  description,
  closeButtonText = 'Cerrar',
  additionalButtons,
  overlayClassName = 'fixed inset-0 bg-black opacity-50',
  contentClassName = 'fixed p-6 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-md shadow-lg top-1/2 left-1/2',
  footerClassName = 'flex flex-row items-center justify-center gap-8',
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogPortal>
        <DialogOverlay className={overlayClassName} />
        <DialogContent className={contentClassName}>
          {title && <DialogTitle>{title}</DialogTitle>}
          <DialogDescription>
            {description}
            {children}
          </DialogDescription>
          <DialogFooter className={footerClassName}>
            {additionalButtons}
            <DialogClose asChild>
              <Button className='font-bold bg-secondary font-ibm-plex-mono' onClick={onClose}>
                {closeButtonText}
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
};

export default CustomDialog;