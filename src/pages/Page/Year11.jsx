import React, { useState } from "react";
// 세로선, 수직선 컴포넌트 때문에 css import
import styled, {css} from "styled-components";
import {useLocation, useNavigate, Outlet} from "react-router-dom";
// 텍스트 컴포넌트
import Text from "../../components/common/text/Text";
import Button from "../../components/common/button/Button";
import Line from "../../components/common/line/Line";
import Card from "../../components/common/card/Card";
import members11 from "../../mock/members11";

// 전체 구성원들이 들어가는 박스
const Box = styled.div`
    margin-top: 82px;
    display: flex;
    flex-direction: column;
`

// 운영진 두 카드 전부 들어가는 박스
const ManagementBox = styled.div`
    display: flex;
    gap: 21px;
    margin-top: 47px;
`

// 대표/부대표명이랑 카드 같이 들어가는 컴포넌트
const ManagementCard = styled.div`
    display: flex;
    flex-direction: column;
    gap: 21px;
`

// 카드들 포함하는 박스
const Boxes = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 21px;
`

// 역할명 텍스트 감싸는 박스
const RoleLabel = styled.div`
    margin-bottom: 12px;
`

// 운영진/아기사자 각 섹션 묶는 박스
const Section = styled.div`
    margin-bottom: 60px;
`

// 대표/부대표 카드 배치
function LabeledCard({ label, member }) {
  return (
    <ManagementCard>
      <RoleLabel>
        <Text $variant="t5">{label}</Text>
      </RoleLabel>
      <Card name={member.name} info={member.info} image={member.image} />
    </ManagementCard>
  );
}

// PO / FRONTEND / BACKEND 등 역할별 카드 배치
function RoleSection({ role, members }) {
  return (
    <div style={{ marginTop: "40px" }}>
      <RoleLabel>
        <Text $variant="t5">{role}</Text>
      </RoleLabel>
      <Boxes>
        {members.map((m, i) => (
          <Card key={i} name={m.name} info={m.info} image={m.image} />
        ))}
      </Boxes>
    </div>
  );
}

export default function Year11() {
  const { 운영진, 아기사자 } = members11;

  const mgmtRoles = Object.keys(운영진).filter(
    (key) => key !== "대표" && key !== "부대표"
  );
  const juniorRoles = Object.keys(아기사자);

  return (
    <div>
        <Box>
            {/* ── 운영진 ── */}
            <Section>
                <Text $variant="t2">운영진</Text>
                <ManagementBox>
                    <LabeledCard label="대표" member={운영진.대표[0]} />
                    <LabeledCard label="부대표" member={운영진.부대표[0]} />
                </ManagementBox>
                {mgmtRoles.map((role) => (
                    <RoleSection key={role} role={role} members={운영진[role]} />
                ))}
            </Section>

            {/* ── 아기사자 ── */}
            <Section>
                <Text $variant="t2">아기사자</Text>
                {juniorRoles.map((role) => (
                    <RoleSection key={role} role={role} members={아기사자[role]} />
                ))}
            </Section>
        </Box>
    </div>
  );
}