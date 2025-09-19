import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { store } from '@/store';
import { cn } from '@/lib/utils';
import { Avatar, AvatarImage } from '@/components/ui/avatar';

interface ImageHeaderProps {
  children?: React.ReactNode;
}

const ImageHeader = ({ children }: ImageHeaderProps) => {
  const navigate = useNavigate();
  const { state } = useContext(store);
  const imagen_perfil = state.user.student.image;

  const handleRoute = () => {
    navigate(`/profile`);
  };

  return (
    <div className={cn('mt-1 mr-51 mb-1')}>
      <Avatar className="w-10 h-10 rounded-full">
        <AvatarImage
          onClick={handleRoute}
          src={imagen_perfil}
          alt="header"
          className="object-cover w-full h-full rounded-full"
        />
      </Avatar>
      {children}
    </div>
  );
};

export default ImageHeader;
