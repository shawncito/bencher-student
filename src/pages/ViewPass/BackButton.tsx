import { useNavigate } from "react-router-dom";

interface BackButtonProps {
  image?: string;
}

const BackButton = ({ image }: BackButtonProps) => {
  const navigate = useNavigate();

  const handleReturn = () => {
    navigate('/');
  }
  return (
    <div onClick={handleReturn} className="flex items-center mt-4 mb-4 ml-8 mr-8 default-styles">
        <button className="flex items-center justify-start w-8 h-8 rounded-full">
          {image && <img src={image} alt="back arrow" className="object-cover w-5 h-5" />}
        </button>
        <div className='text-base font-ibm-plex-mono'>
          volver
        </div>
    </div>
  );
};

export default BackButton;
