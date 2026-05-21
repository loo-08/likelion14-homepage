import React, { useState } from "react";
// 세로선, 수직선 컴포넌트 때문에 css import
import styled, {css} from "styled-components";
import {useLocation, useNavigate, Outlet} from "react-router-dom";
// 텍스트 컴포넌트
import Text from "../../components/common/text/Text";
import Button from "../../components/common/button/Button";
import Line from "../../components/common/line/Line";

// 상단 구성원, 설명, 기수 고르는 영역 포함 컴포넌트
const TopBox = styled.div`
    display: flex;
    flex-direction: column;
    gap: 17px;
    margin: 57px 84px 45px 57px;
    padding: 0px 28px;
`

// 네 모서리에 박힐 공통 사각형 점 스타일
const CornerDot = styled.div`
  position: absolute;
  width: 6px;   /* 점의 가로 크기 */
  height: 6px;  /* 점의 세로 크기 */
  background-color: #000000; /* 점 색상 */
`;

// 구성원 박스 태그
const MemberBox = styled.div`
    position: relative; /* 모서리 점들의 기준점이 됨 */
    display: inline-flex; /* 글자 크기에 맞게 가로가 자동으로 잡히도록 설정 */
    width: 128px;
    height: 59px;
    padding: 8px 18px;
    border: 1px solid #000000; /* 겉 테두리 선 */
    justify-content: center;
    align-items: center;

    /* 3. 각 모서리 점들의 위치 지정 */
    .top-left {
        top: -4px;
        left: -4px;
    }
    .top-right {
        top: -4px;
        right: -4px;
    }
    .bottom-left {
        bottom: -4px;
        left: -4px;
    }
    .bottom-right {
        bottom: -4px;
        right: -4px;
    }
`

// 기수 버튼들 포함 컴포넌트
const YearBox = styled.div`
    display: flex;
    justify-content: space-between;
    gap: 18px;
    margin-right: auto;
    margin-top: 59px;
`

// 기수 버튼 컴포넌트(근데 버튼 컴포넌트 따로 만들어놓고 가져올 건지도 생각 그럴 거면 .(Button) 해주기)
const YearButton = styled(Button)`
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 9px 23px;

    background: ${ ({ $isActive }) => ($isActive ? "#C6E400" : "transparent") };
    outline: ${({ $isActive }) => ($isActive ? "2px solid #1A1A1A" : "1px #1A1A1A solid")};
    cursor: pointer;
`

const Line2 = styled(Line)`
    width: calc(100% - 114px);
    margin: 0 auto;
`

export default function Members(){
    // 기본값으로 첫 번째 값인 "14기" 넣어둠
    const [activeYear, setActiveYear] = useState("14기");
    // 버튼 리스트 데이터
    const years = ["14기", "13기", "12기", "11기"];

    const {pathname} = useLocation(); // 현재 페이지 경로 불러오기
    const navigate = useNavigate(); // 페이지 이동시키는 함수

    return (
        <div>
            <TopBox>
                <MemberBox>
                    <CornerDot className="top-left" />
                    <CornerDot className="top-right" />
                    <CornerDot className="bottom-left" />
                    <CornerDot className="bottom-right" />
                    <Text $variant = "t1">구성원</Text>
                </MemberBox>
                
                <Text $variant = "t6">서경대학교 멋쟁이사자처럼의 구성원들을 살펴보세요.</Text>
    
                <YearBox>
                    {years.map((year) => (
                        <YearButton
                            key={year}
                            buttonName={year}
                            /* 현재 상자에 담긴 기수(activeYear)와 이 버튼의 이름(year)이 같으면 true를 전달 */
                            $isActive={activeYear === year}
                            /* 버튼을 누르면 이 버튼의 기수 이름으로 상자(state) 내용을 업데이트 */
                            onClick={() => {setActiveYear(year); navigate(`/members/${year}`); }}
                        />
                    ))}
                </YearBox>

                
            </TopBox>

            <Line2 $variant = "horizontal" />

            <div style={{ padding: "0 85px" }}> 
                <Outlet />
            </div>
        </div>
    )
}