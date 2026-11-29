import React from "react";
import { Card, Space, Row, Col } from "antd";
// import { BankTwoTone } from "@ant-design/icons";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

const SkutersCardSkeleton = () => {
  return (
    <SkeletonTheme baseColor="#7e7e7e" highlightColor="#444">
      <Card
        size="small"
        hoverable
        style={{
          transition: "transform 0.25s ease, box-shadow 0.25s ease",
          overflow: "hidden",
          borderRadius: "12px",
        }}
        bodyStyle={{ padding: "16px" }}
      >
        {/* Заголовок: ID, тип, статус */}
        <Row gutter={12} align="middle" style={{ marginBottom: 16 }}>
          <Col xs={24} sm={16}>
            <Space orientation="vertical">
              <Skeleton />
              <Skeleton />
            </Space>
          </Col>

          {/* Индикатор батареи (крупно справа) */}
          <Col xs={24} sm={8}>
            <div style={{ textAlign: "right" }}>
              <Skeleton />
            </div>
          </Col>
        </Row>

        {/* Основные характеристики: скорость, запас хода, мощность */}
        <div
          style={{
            marginBottom: 16,
            padding: "8px 0",
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          <Row gutter={16} justify="space-between">
            <Col xs={8} sm={6}>
              <Space orientation="vertical" style={{ alignItems: "center" }}>
                <Skeleton />
                <Skeleton />
              </Space>
            </Col>
            <Col xs={8} sm={6}>
              <Space orientation="vertical" style={{ alignItems: "center" }}>
                <Skeleton />
                <Skeleton />
              </Space>
            </Col>
            <Col xs={8} sm={6}>
              <Space orientation="vertical" style={{ alignItems: "center" }}>
                <Skeleton />
                <Skeleton />
              </Space>
            </Col>
          </Row>
        </div>

        {/* Технические характеристики сеткой */}
        <Row gutter={[8, 8]}>
          <Col xs={12} sm={6}>
            <Skeleton />
            <Skeleton />
          </Col>
          <Col xs={12} sm={6}>
            <Skeleton />
            <Skeleton />
          </Col>
          <Col xs={12} sm={6}>
            <Skeleton />
            <Skeleton />
          </Col>
          <Col xs={12} sm={6}>
            <Skeleton />
            <Skeleton />
          </Col>
          <Col xs={12} sm={6}>
            <Skeleton />
            <Skeleton />
          </Col>
        </Row>

        {/* Координаты (компактно внизу) */}
        <div
          style={{
            marginTop: 16,
            borderTop: "1px dashed #d9d9d9",
            paddingTop: 12,
          }}
        >
          <Skeleton />
        </div>
        <div
          style={{
            marginTop: 16,
            borderTop: "1px dashed #d9d9d9",
            paddingTop: 12,
          }}
        >
          <Space orientation="horizontal">
            <Skeleton />
            <Skeleton />
            <Skeleton />
          </Space>
        </div>
      </Card>
    </SkeletonTheme>
  );
};

export default SkutersCardSkeleton;
