import React from "react";
import styled from "styled-components";

const TEXT_STYLE = {
    t1 : {
        fontSize: "36px",
        fontWeight: "700"
    },
    t2: {
        fontSize: "30px",
        fontWeight: "700"
    },
    t3: {
        fontSize: "22px",
        fontWeight: "700"
    },
    t4: {
        fontSize: "24px",
        fontWeight: "600"
    },
    t5: {
        fontSize: "18px",
        fontWeight: "600"
    },
    t6: {
        fontSize: "18px",
        fontWeight: "500"
    },
    t7: {
        fontSize: "16px",
        fontWeight: "500"
    }
}

const Text = styled.div`
    font-family: Pretendard;
    white-space: nowrap;

    // 클릭되는 텍스트와 아닌 텍스트 구분
    cursor: ${({ $canClick }) => ($canClick ? "pointer" : "inherit")};

    // t1은 기본값
    font-size: ${ ({ $variant = "t1"}) => TEXT_STYLE[$variant].fontSize };
    font-weight: ${ ({ $variant = "t1" }) => TEXT_STYLE[$variant].fontWeight };
`

export default Text;