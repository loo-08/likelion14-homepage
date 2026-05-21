import React from "react";
import styled from "styled-components";

const LINE_STYLE = {
    vertical: {
        width: "1px",
        height: "76px"
    },
    horizontal: {
        width: "100%",
        height: "1px"
    },
}

const Line = styled.div`
    background-color: #1A1A1A;

    /* "horinzontal"은 기본값 속성임 */
    width: ${ ({ $variant = "horizontal"}) => LINE_STYLE[$variant].width };
    height: ${ ({ $variant = "horizontal" }) => LINE_STYLE[$variant].height };
`

export default Line;