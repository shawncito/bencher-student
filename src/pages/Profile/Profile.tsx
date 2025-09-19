import React, { useState, useCallback, useMemo } from 'react';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { store } from '@/store';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { useGetRoomByStudentId } from '@/hooks/roomHooks';
import { calculateAge } from '@/lib/utils';

const Profile: React.FC = () => {
  const { state } = useContext(store);
  const [colorIndex, setColorIndex] = useState(0);
  const [showDialog, setShowDialog] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const { student, sessionUser } = state.user;
  const { room } = useGetRoomByStudentId(student.room_id);

  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(`/`);
  };
  const residenceMap = {
    'hogar_de_varones': 'Hogar de Varones',
    'hogar_de_señoritas': 'Hogar de Señoritas'
  };

  const residence = room?.residence ? (residenceMap[room.residence as keyof typeof residenceMap] || '') : '';
  const colors = useMemo(() => ['#ffdd00', '#FF6B6B', '#4ECDC4', '#DDA0DD', '#FFA07A', '#98FB98', '#5D3FD3', '#FF1493'], []);

  const patterns = useMemo(() => [
    'bg-pattern-grid',
    'bg-pattern-stripes',
    'bg-pattern-dots',
    'bg-pattern-checkers',
    'bg-pattern-graph',
    'bg-pattern-dot-grid',
    'bg-pattern-bold-stripes',
    'bg-pattern-zigzag',
    'bg-pattern-triangles',
    'bg-pattern-crosses',
    'bg-pattern-squares',
    'bg-pattern-diamonds',
    'bg-pattern-bricks'
  ], []);

  const randomPattern = useMemo(() => patterns[Math.floor(Math.random() * patterns.length)], [patterns]);

  const handleImageClick = useCallback(() => {
    setIsClicked(true);
    setColorIndex((prevIndex) => {
      if (prevIndex === colors.length - 1) {
        setShowDialog(true);
        return prevIndex;
      }
      return (prevIndex + 1) % colors.length;
    });
  }, [colors]);

  const handleCloseDialog = () => {
    setShowDialog(false);
    setColorIndex(0);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-white">
      {/* Yellow card background */}
      <div className="relative bg-white border border-black shadow-lg">
        <div
          className={`absolute top-0 h-[328px] rounded-b-[60px] shadow-[8px_10px_0px_-5px_rgba(0,0,0,1)] -ml-1 transition-colors duration-500 ease-in-out ${randomPattern}`}
          style={{
            width: 'calc(100% + 8px)',
            backgroundColor: colors[colorIndex],
            backgroundBlendMode: 'overlay'
          }}
        />
      </div>

      {/* Content container */}
      <div className="relative z-10 p-7">

        <div className="flex flex-col gap-20">
          <div>
            {/* Header */}
            <div className="flex flex-col gap-3">
              <h1 className="text-3xl font-normal font-righteous">STAMP</h1>
              <button
                className="relative flex items-center justify-center bg-white border rounded-full w-8 h-8 shadow-[2px_2px_0px_-1px_rgba(0,0,0,1)]"
                onClick={handleGoBack}
              >
                <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                </svg>
              </button>
            </div>

            {/* Profile Section */}
            <div className="flex flex-col items-center gap-4">
              <div className="overflow-hidden bg-white rounded-full w-20 h-20 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <Avatar className="w-full h-full rounded-full">
                  <AvatarImage src={student.image} alt="Profile" className="object-cover w-full h-full" />
                </Avatar>
              </div>
              <h2 className="text-xl font-bold font-ibm-plex-mono">{student.first_name}&nbsp;{student.last_name}</h2>
              <p className="text-lg font-light font-dm-sans">
                {residence}
              </p>
            </div>
          </div>
          <div>
            {/* Info grid */}
            <div className="flex flex-col gap-8 text-center">
              <div className="flex w-full justify-evenly">
                <div className="flex flex-col items-center justify-end w-1/3">
                  <span className="text-sm font-light leading-6 text-center font-dm-sans">Cuarto</span>
                  <span className="text-2xl font-bold text-center font-dm-sans">{room?.room_number}</span>
                </div>
                <div className="flex flex-col items-center justify-end w-1/3">
                  <span className="text-sm font-light leading-6 text-center font-dm-sans">Exento Cultos</span>
                  <span className="text-2xl font-bold text-center font-dm-sans">{student?.is_exempt ? 'Si' : 'No'}</span>
                </div>
                <div className="flex flex-col items-center justify-end w-1/3">
                  <span className="text-sm font-light leading-6 text-center font-dm-sans">Aprobacion Automática</span>
                  <span className="text-2xl font-bold text-center font-dm-sans">{student?.can_request_pass ? 'Si' : 'No'}</span>
                </div>
              </div>
              <div className="w-full">
                <h3 className="text-xs font-normal text-left font-ibm-plex-mono">INFORMACIÓN PERSONAL</h3>
                <table className="w-full border-collapse table-fixed font-ibm-plex-mono">
                  <tbody>
                    <tr className="border-b border-black">
                      <td className="py-4 text-sm font-normal text-left">email</td>
                      <td className="py-4 text-sm font-bold text-right break-words">{sessionUser?.user?.email}</td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="py-4 text-sm font-normal text-left">teléfono</td>
                      <td className="py-4 text-sm font-bold text-right break-words">+{student?.phone_number}</td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="py-4 text-sm font-normal text-left">
                        fecha de<br />nacimiento
                      </td>
                      <td className="py-4 text-sm font-bold text-right break-words">
                        {student?.birth_date}<br />
                        <span className="text-xs text-gray-500">({student.birth_date ? calculateAge(student?.birth_date) : ''})</span>
                      </td>
                    </tr>
                  </tbody>
                  </table>
              </div>
              <div>
                <div className="flex flex-col items-center justify-center">
                  <div className="flex items-center">
                    <h3 className="text-xs font-normal uppercase font-ibm-plex-mono">IFL</h3>
                  </div>
                  <div
                    onClick={handleImageClick}
                    className={`cursor-pointer p-2 rounded-full transition-all duration-500 ease-in-out ${isClicked ? 'shadow-md' : ''}`}
                    style={{
                      backgroundColor: isClicked ? colors[colorIndex] : 'white',
                    }}
                  >
                    <img src="ifl_logo_light.png" alt="ISC Functional Lab Logo" className="w-28 h-28" />
                  </div>
                </div>
              </div>
            </div>
            {/* Surprise */}
            <Dialog open={showDialog} onOpenChange={handleCloseDialog}>
              <DialogPortal>
                <DialogOverlay className="fixed inset-0 bg-black opacity-50" />
                <DialogContent className="fixed p-6 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-md shadow-lg top-1/2 left-1/2">
                  <DialogDescription>
                    <div className="flex justify-center w-full gap-4 mx-auto font-dm-sans">
                      <div className='flex flex-col items-center'>
                        <img src="ifl_logo_light.png" alt="ISC Functional Lab Logo" className="w-28 h-28" />
                        <div className="text-center">
                          <div>Estructura de Datos</div>
                          <div>ISC 2025</div>
                        </div>
                      </div>
                      <div className="font-ibm-plex-mono">
                        <h3 className='text-lg'>Nuestros links</h3>
                        <ul className='list-disc'>
                          <li>
                            <a href="https://github.com/JexonMG" target="_blank" rel="noopener noreferrer" className="mr-2 text-blue-500 hover:underline">
                              Jexon
                            </a>
                          </li>
                            <li>
                              <a href="https://github.com/valeriaysl" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                                Valeria
                              </a>
                            </li>

                        </ul>
                      </div>
                    </div>
                  </DialogDescription>
                  <DialogFooter className='flex flex-row items-center justify-center gap-8'>
                    <DialogClose asChild>
                      <Button className='font-bold bg-secondary font-ibm-plex-mono' onClick={handleCloseDialog}>
                        Cerrar
                      </Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </DialogPortal>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
