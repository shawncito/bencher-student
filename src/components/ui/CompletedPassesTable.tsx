import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { store } from '@/store';
import extractPassInfo from '@/lib/extractPassInfo';

const CompletedPassesTable = () => {
  const navigate = useNavigate();
  const { state } = useContext(store);
  const passStudent = state.ui.passStudent
  const filteredPasses = passStudent.filter((pass) => pass.status === 'approved');
  const parsedPassData = filteredPasses.map((pass) => extractPassInfo(pass))

  const handleRoute = (id: string) => {
    navigate(`/pass/${id}`);
  };

  return (
    <div className="w-full shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] border-2 border-black">
      <table className="w-full table-fixed">
        <thead>
          <tr className="bg-[#99A9FF] border-b-2 border-black text-black font-black">
            <th className="px-4 py-2">Fecha</th>
            <th className="px-4 py-2">Salida</th>
            <th className="px-4 py-2">Entrada</th>
            <th className="px-4 py-2">Tipo</th>
          </tr>
        </thead>
        <tbody>
          {parsedPassData.map((pass) => (
            <tr
              key={pass.id}
              className="bg-[#99A9FF] border-b-2 border-black text-black"
              onClick={() => handleRoute(pass.id)}
            >
              <td className="px-4 py-2">{pass.date}</td>
              <td className="px-4 py-2">{pass.exitHour}</td>
              <td className="px-4 py-2">{pass.entryHour}</td>
              <td className="px-4 py-2">{pass.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CompletedPassesTable;
