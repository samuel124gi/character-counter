import { InputVariant } from "../../types/component";
import { StyledInput } from "./styles";

interface InputProps {
  type: InputVariant;
  placeholder?: string;
}
const Input = ({ type, placeholder }: InputProps) => {
  return <StyledInput type={type} placeholder={placeholder}></StyledInput>;
};

export default Input;
