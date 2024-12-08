import { ComponentProps, FC } from 'react';
import { Button } from '../ui/button';
import { useNavigate } from 'react-router-dom';

type Props = ComponentProps<typeof Button> & {
  to: string;
};

const NavigateButton: FC<Props> = ({ to, ...props }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(to);
  };

  return (
    <Button {...props} onClick={handleClick}>
      {props.children}
    </Button>
  );
};

export { NavigateButton };
