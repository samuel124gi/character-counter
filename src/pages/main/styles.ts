import styled from "@emotion/styled";
import colors from "../../styles/colors";
interface lineProps {
  width: string;
}
export const MainContainer = styled.div`
  background: ${colors.primary01};
  padding: 50px 0px;
`;

export const InnerContainer = styled.div`
  width: 1000px;
  max-width: 1000px;
  margin: 0px auto;
  display: flex;
  flex-direction: column;
  gap: 48px;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Heading = styled.h1`
  font-size: 64px;
  letter-spacing: -1px;
  font-weight: bold;
  color: ${colors.secondary03};
  text-align: center;
`;

export const TextBox = styled.textarea`
  height: 200px;
  cursor: pointer;
  width: 100%;
  border-radius: 12px;
  padding: 20px;
  font-size: 20px;
  border: none;
  outline: none;
  line-height: 140%;
  background: ${colors.primary02};
  color: ${colors.secondary02};
  letter-spacing: -1px;
  &::placeholder {
    font-size: 20px;
    color: ${colors.secondary02};
    line-height: 140%;
    letter-spacing: -1px;
  }
`;
export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

export const FlexContainer = styled.div`
  display: flex;
  gap: 5px;
  color: ${colors.secondary02};
  align-items: center;
  align-items: center;
`;
export const BottomContainer = styled.div`
  display: flex;
  justify-content: space-between;
  color: ${colors.secondary02};
  align-items: center;
`;

export const InputContainer = styled.div`
  display: flex;
  gap: 30px;
  color: ${colors.secondary02};
  align-items: center;
`;
export const CardsContainer = styled.div`
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fill, minmax(319px, 1fr));
`;
export const TotalContainer = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  display: flex;
  justify-content: center;
  background-color: ${colors.secondary04};
  padding-left: 20px;
  height: 150px;
  border-radius: 12px;
  gap: 8px;
  overflow: hidden;
`;

export const WordsContainer = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  display: flex;
  justify-content: center;
  background-color: ${colors.secondary06};
  padding-left: 20px;
  height: 150px;
  border-radius: 12px;
  gap: 8px;
  overflow: hidden;
`;
export const SentenceContainer = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  display: flex;
  justify-content: center;
  background-color: ${colors.secondary07};
  padding-left: 20px;
  height: 150px;
  border-radius: 12px;
  gap: 8px;
  overflow: hidden;
`;
export const ImageContainer = styled.div`
  position: absolute;
  right: 0;
`;

export const Count = styled.h1`
  font-size: 64px;
  font-weight: bold;
  letter-spacing: -1px;
  line-height: 100%;
  color: ${colors.primary01};
`;

export const Label = styled.p`
  font-size: 20px;
  font-weight: 400;
  letter-spacing: -0.6px;
  line-height: 140%;
  color: ${colors.primary01};
`;

export const CharactersInfo = styled.div`
  display: flex;
  gap: 20px;
  flex-direction: column;
`;

export const FooterHeading = styled.p`
  font-size: 24px;
  line-height: 130%;
  letter-spacing: -1px;
  font-weight: 400;
  color: ${colors.secondary02};
`;
export const FooterText = styled.p`
  font-size: 16px;
  line-height: 130%;
  letter-spacing: -0.6px;
  font-weight: 400;
  color: ${colors.secondary02};
`;

export const LastContainer = styled.div`
  display: flex;
  gap: 24px;
  flex-direction: column;
`;

export const LettersContainer = styled.div`
  width: 100%;
  display: flex;
  gap: 8px;
  flex-direction: column;
`;
export const EachLettersContainer = styled.div`
  width: 100%;
  display: flex;
  gap: 8px;
  align-items: center;
`;
export const FullLine = styled.div`
  width: 100%;
  height: 12px;
  position: relative;
`;
export const ProgressLine = styled.div<lineProps>`
  background: ${colors.secondary04};
  border-radius: 8px;
  height: 100%;
  position: absolute;
  width: ${(props) => props.width};
  max-width: 1000px;
`;
export const Letters = styled.p`
  font-size: 16px;
  line-height: 130%;
  letter-spacing: -0.6px;
  font-weight: 300;
  color: ${colors.secondary02};
  width: 20px;
`;
export const Error = styled.p`
  font-size: 16px;
  line-height: 130%;
  letter-spacing: -0.6px;
  font-weight: 300;
  color: ${colors.secondary07};
`;
