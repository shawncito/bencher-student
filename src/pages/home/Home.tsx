import HeaderHome from '@/components/layouts/HeaderHome/HeaderHome';
import BodyHome from '@/components/layouts/BodyHome/BodyHome';
import { Toaster } from '@/components/ui/toaster';
import useFetchPermitStates from '@/hooks/getPermit_States';
interface HomeProps {
  children?: React.ReactNode;
}

const Home = ({ children }: HomeProps) => {
  useFetchPermitStates('hogar_de_varones');
  return (
    <div className={'flex-col gap-4 bg-white'}>
      <Toaster/>
      <HeaderHome />
      <BodyHome />
      {children}
    </div>
  );
};

export default Home;
