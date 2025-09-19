import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="max-h-screen px-20">
      <div className="flex flex-col justify-center align-middle font-ibm-plex-mono">
        <h1>Error 404</h1>
        <p>La página que estás buscando no existe.</p>
        <Button className='mt-4' onClick={() => navigate('/')}>Volver</Button>
      </div>
    </div>
  );
};

export default NotFoundPage;
