import React from "react";
// 세로선, 수직선 컴포넌트 때문에 css import
import styled from "styled-components";
import {useLocation, useNavigate} from "react-router-dom";
import skuIcon from "../../assets/icons/sku_icon.svg";
// 선 컴포넌트
import Line from "../common/line/Line";
// 텍스트 컴포넌트
import Text from "../common/text/Text";

{/* 이거 진짜 row인지 확인해봐야 함 */}
const HeadContainer = styled.div`
    display: flex;
    height: 76px;
`

// sku 멋사 로고와 '멋쟁이사자처럼 서경대학교' 같이 포함하는 컴포넌트
{/* 이거 진짜 space-between인지 확인해봐야 함 */}
const LogoBox = styled.div`
    display: flex;
    justify-content: space-between;
    gap: 16px;
    align-items: center;
    cursor: pointer;
    padding: 16px 56px;
`

// sku 멋사 로고 컴포넌트
const LogoImage = styled.img`
    width: 46px;
    height: 46px;
    cursor: pointer;
`;

// 남은 공간 컴포넌트
const Blank = styled.div`
    display: flex;
    flex: 1;
`

// PagesBox, LoginBox 포함 컴포넌트(추후에 이름 변경 필요)
const RightBox = styled.div`
    margin-left: auto;
`

// 지원하기, 프로젝트, 구성원 포함 컴포넌트
const PagesBox = styled.div`
    display: flex;
    justify-content: space-between;
    width: 616px;
    gap: 61.5px;
    align-items: center;
    padding: 0 62px;
`

// 로그인/가입하기 포함 컴포넌트
const LoginBox = styled.div`
    display: flex;
    width: 204px;
    justify-content: center;
    align-items: center;
`

export default function Header() {
    const navigate = useNavigate();

    return (
        <div>
            <HeadContainer>
                <LogoBox onClick={() => navigate("/")}>
                    <LogoImage src={skuIcon} />
                    <Text $variant = "t3" >멋쟁이사자처럼 서경대학교</Text>
                </LogoBox>

                <Line $variant = "vertical" />

                <Blank />

                <Line $variant = "vertical" />

                <PagesBox>
                    <Text $variant = "t5" $canClick onClick={() => navigate("/recruit")}>지원하기</Text>
                    <Text $variant = "t5" $canClick onClick={() => navigate("/project")}>프로젝트</Text>
                    {/* 여기도 그냥 가만히 있게 하는 건지 아니면 /members로 옮기게 해야 하는 건지 */}
                    <Text $variant = "t5" $canClick onClick={() => navigate("/members")}>구성원</Text>
                </PagesBox>

                <Line $variant = "vertical" />

                <LoginBox>
                    <Text $variant = "t5" $canClick onClick={() => navigate("/login")}>로그인/회원가입</Text>
                </LoginBox>
            </HeadContainer>
            <Line $variant = "horizontal" />
        </div>
    );
};