import { useEffect, useState } from "react";
import _ from "lodash";

import {
  InputContainer,
  Container,
  FlexContainer,
  Header,
  Heading,
  InnerContainer,
  TextBox,
  MainContainer,
  BottomContainer,
  TotalContainer,
  Count,
  Label,
  WordsContainer,
  SentenceContainer,
  CardsContainer,
  ImageContainer,
  CharactersInfo,
  FooterHeading,
  FooterText,
  LastContainer,
  FullLine,
  LettersContainer,
  ProgressLine,
  EachLettersContainer,
  Letters,
  Error,
} from "./styles";
import Logo from "../../assets/icons/logo-dark-theme.svg";
import Theme from "../../assets/icons/icon-sun.svg";
import Input from "../../components/Input";
import TotalLogo from "../../assets/icons/total-logo.svg";
import SentenceLogo from "../../assets/icons/sentence-logo.svg";
import WordLogo from "../../assets/icons/word-logo.svg";
import ErrorIcon from "../../assets/icons/icon-info.svg";
const Main = () => {
  const [value, setValue] = useState("");
  const [count, setCount] = useState(0);
  const [sentence, setSentence] = useState(0);
  const [letters, setLetters] = useState<{ letter: string; count: number }[]>(
    []
  );

  useEffect(() => {
    const spaceCount = value.split(" ").length - 1;
    setCount(spaceCount);
    const sentenceCount = value.split(".").length - 1;
    setSentence(sentenceCount);
    const letter = value.toLowerCase().replace(/[^a-z]/g, "");
    const oneletter = _.uniq(letter.split(""));
    const data = oneletter.map((l) => {
      const count = letter.split(l).length - 1;
      return { letter: l, count };
    });
    setLetters(data);
  }, [value]);
  return (
    <MainContainer>
      <InnerContainer>
        <Header>
          <Logo />
          <Theme />
        </Header>
        <Heading>
          Analyze your text <br /> in real-time.
        </Heading>
        <Container>
          <TextBox
            value={value}
            onChange={(e) => {
              if (e.target.value.length <= 300) {
                setValue(e.target.value);
              }
            }}
          />
          {value.length > 300 && (
            <FlexContainer>
              <ErrorIcon />
              <Error>Limit reached! Your text exceeds 300</Error>
            </FlexContainer>
          )}
          <BottomContainer>
            <InputContainer>
              <FlexContainer>
                <Input type="checkbox" />
                Exclude Spaces
              </FlexContainer>
              <FlexContainer>
                <Input type="checkbox" />
                Set Character Limit
              </FlexContainer>
              <Input type="number" placeholder="300" />
            </InputContainer>
            Approx. reading time: 0 minute
          </BottomContainer>
        </Container>
        <LastContainer>
          <CardsContainer>
            <TotalContainer>
              <Count>{value.length}</Count>
              <Label>Total Characters</Label>
              <ImageContainer>
                <TotalLogo />
              </ImageContainer>
            </TotalContainer>
            <WordsContainer>
              <Count>{count}</Count>
              <Label>Word Count</Label>
              <ImageContainer>
                <WordLogo />
              </ImageContainer>
            </WordsContainer>
            <SentenceContainer>
              <Count>{sentence}</Count>
              <Label>Sentence Count</Label>
              <ImageContainer>
                <SentenceLogo />
              </ImageContainer>
            </SentenceContainer>
          </CardsContainer>
          <CharactersInfo>
            <FooterHeading>Letter Density</FooterHeading>
            {value.length === 0 ? (
              <FooterText>
                No characters found. Start typing to see letter density.
              </FooterText>
            ) : (
              <LettersContainer>
                {letters.map((letter) => {
                  return (
                    <EachLettersContainer key={letter.letter}>
                      <Letters>{letter.letter}</Letters>
                      <FullLine>
                        <ProgressLine
                          width={`${letter.count * 5}px`}
                        ></ProgressLine>
                      </FullLine>
                    </EachLettersContainer>
                  );
                })}
              </LettersContainer>
            )}
          </CharactersInfo>
        </LastContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default Main;
