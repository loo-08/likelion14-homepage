import React from "react";
import styled from "styled-components";
import Text from "../text/Text";
import rectangle from "../../../assets/images/rectangle2.svg";
console.log(rectangle);
// Card 컴포넌트 스타일
const CardContainer = styled.div`
    display: flex;
    flex-direction: column;
`

// 이미지 박스
const ImageBox = styled.div`
    width: 236px;
    height: 216px;
    background-image: url(${rectangle});
    background-size: cover;
    background-position: center;
`

// 하단 박스의 이름, 학번 포함 박스
const MiniBox = styled.div`
    width: 236px;
    height: 92px;
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 18px 24px;
    background-color: #F8FBE7;
    outline: 2px #1A1A1A solid;
`

function Card({ name, info, image }) {
  return (
    <CardContainer>
      <ImageBox src={image ?? rectangle} alt={name} />
      <MiniBox>
        <Text $variant="t3">{name}</Text>
        <Text $variant="t7">{info}</Text>
      </MiniBox>
    </CardContainer>
  );
}

export default Card;