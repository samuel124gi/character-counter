import styled from "@emotion/styled";
import { InputVariant } from "../../types/component";
import colors from "../../styles/colors";

export const StyledInput = styled.input<{ type: InputVariant }>`
  cursor: pointer;
  ${({ type }) =>
    type === "checkbox" &&
    `
  appearance: none;
  width: 16px;
  height: 16px;
  background-color: transparent;
  border-radius: 4px;
  border: 1px solid ${colors.secondary02};
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  &:checked {
    background-color: ${colors.secondary05};
    border: none;
  }
  &:checked::after {
    content: "✓";
    position: absolute;
    color: ${colors.primary01};
    font-size: 14px;
    font-weight: bold;
  }

  `}
  ${({ type }) =>
    type === "number" &&
    `
  border-radius: 6px;
  height: 29px;
  text-align: center;
  padding:12px 4px;
  border: 1px solid ${colors.secondary01};
  width: 55px;
  background: transparent;
  color: ${colors.white};
    font-size: 16px;
    font-weight: bold;
    letter-spacing:-0.6px;
    placeholder::{
    color: ${colors.white};
    font-size: 16px;
    font-weight: bold;
    letter-spacing:-0.6px;
    }
  `}
`;
