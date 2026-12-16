import {
  LoaderContainer,
  BallOne,
  BallTwo,
  BallThree,
  BallFour,
  BallShadowOne,
  BallShadowTwo,
  BallShadowThree,
  BallShadowFour,
} from './Atoms';

interface LoaderProps {
  isInherit?: boolean;
}

const Loader = ({ isInherit }: LoaderProps) => (
  <LoaderContainer isInherit={isInherit}>
    <BallOne />
    <BallTwo />
    <BallThree />
    <BallFour />
    <BallShadowOne />
    <BallShadowTwo />
    <BallShadowThree />
    <BallShadowFour />
  </LoaderContainer>
);

export default Loader;
