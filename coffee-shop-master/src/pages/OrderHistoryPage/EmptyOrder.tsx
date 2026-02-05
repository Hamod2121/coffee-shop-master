import { useNavigate } from 'react-router-dom';
import ButtonFilled from '@/components/shared/button/ButtonFilled';
import { useModal } from '@/hooks/useModal';

export default function EmptyOrder() {
  // Router
  const navigate = useNavigate();
  // Modal Provider
  const { closeCartModal } = useModal();

  const handleContinueClick = () => {
    navigate('/products');
    closeCartModal();
  };

  return (
    <div className="h-full flex flex-col justify-center items-center text-center">
      <img
        src="/images/empty-folder.png"
        className="w-1/2 md:w-1/3"
        alt="Empty Folder"
      />
   <h3 className="text-white text-2xl font-bold mb-4">
</h3>

<pre className="text-white text-sm font-medium mb-4">
  {`لايوجد لديك طلبات حالية`}
</pre>

<ButtonFilled
  onClick={handleContinueClick}
  className="bg-white !text-black px-6 py-2 rounded-lg font-medium hover:bg-gray-200"
>
  اطلب الان
</ButtonFilled>



    </div>
  );
}
