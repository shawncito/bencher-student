import React, { useEffect, useState, useContext } from 'react';
import HeaderHome from '@/components/layouts/HeaderHome/HeaderHome';
import BackButton from './BackButton';
import CardPass from './CardPass';
import { store } from '@/store';

const ViewPass = () => {
  const { state } = useContext(store);
  const { passStudent } = state.ui;
  const [pass, setPass] = useState<any>(null);
  const pathParts = location.pathname.split('/');
  const passId = pathParts[2];

  useEffect(() => {
    if (passStudent && passStudent.length > 0) { // Verificar que passStudent no sea undefined ni esté vacío
      const foundPass = passStudent.find((pass: any) => pass.id === passId);
      setPass(foundPass);
    }
  }, [passStudent, passId]);


  if (!pass) {
    return <div>Pass not found</div>; // Manejar el caso en que no se encuentre el pass
  }

  return (
    <div>
      <HeaderHome />
      <BackButton image="/images/arrow.png" />
      <CardPass pass={pass} />
    </div>
  );
};

export default ViewPass;
