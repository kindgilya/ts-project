import React from "react";
import {
  Card,
  Space,
  Typography,
  Progress,
  Row,
  Col,
  Tag,
  Tooltip,
  Button,
  Avatar,
} from "antd";
import { BankTwoTone, UserOutlined } from "@ant-design/icons";
import type { TScooter } from "../../types";
import { useUpdateScooterMutation } from "../../services/api/skutersApi";
import { toast } from "react-toastify";
import { useGetUserByIdQuery } from "../../services/api/usersApi";
const { Title, Text } = Typography;

type TProps = {
  scooter: TScooter;
};

const ScooterCard = ({ scooter }: TProps) => {
  const isAvailable = scooter.userId === null;

  const { data: user, isLoading: isUserLoading } = useGetUserByIdQuery(
    scooter.userId,
    { skip: scooter.userId === null },
  );
  // Форматируем числа для читаемости
  const fmt = (v: number) => v.toLocaleString("ru-RU");

  const [updateScooter, { isLoading, isSuccess, isError, error }] =
    useUpdateScooterMutation();

  const updateSkooterHandler = async (key: string, value: any) => {
    try {
      await updateScooter({ ...scooter, [key]: value });
    } catch (error) {}
  };

  if (isError && error.status === "FETCH_ERROR") {
    toast.error("Ошибка запроса к серверу");
  }

  if (isError && error.status === 404) {
    toast.error("Не могу выполнить операцию");
  }

  if (isSuccess) {
    toast.success("успешно");
  }

  return (
    <Card
      size="small"
      hoverable
      style={{
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        overflow: "hidden",
        borderRadius: "12px",
        backgroundColor: scooter.isBlock ? "#e4e4e4" : "#fff",
      }}
      bodyStyle={{ padding: "16px" }}
    >
      {/* Заголовок: ID, тип, статус */}
      <Row gutter={12} align="middle" style={{ marginBottom: 16 }}>
        <Col xs={24} sm={16}>
          <Space orientation="vertical">
            <Title level={5} style={{ margin: 0, fontWeight: 600 }}>
              Самокат #{scooter.id} (тип {scooter.type})
            </Title>
            <Text type={isAvailable ? "success" : "warning"}>
              <Tag color={isAvailable ? "green" : "orange"}>
                {isAvailable ? "Свободен" : "Занят"}
              </Tag>
            </Text>
          </Space>
        </Col>

        {/* Индикатор батареи (крупно справа) */}
        <Col xs={24} sm={8}>
          <div style={{ textAlign: "right" }}>
            <Tooltip title={`Заряд: ${scooter.battery}%`}>
              <Progress
                percent={scooter.battery}
                strokeColor={scooter.battery > 20 ? "#52c41a" : "#ff4d4f"}
                strokeWidth={8}
                showInfo={false}
                style={{ margin: 0, height: 8 }}
              />
            </Tooltip>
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
              <Text type="secondary" style={{ fontSize: 12 }}>
                Макс. скорость
              </Text>
              <Title level={4} style={{ margin: 0, color: "#1890ff" }}>
                {fmt(scooter.technicalSpecs.maxSpeed)} км/ч
              </Title>
            </Space>
          </Col>
          <Col xs={8} sm={6}>
            <Space orientation="vertical" style={{ alignItems: "center" }}>
              <Text type="secondary" style={{ fontSize: 12 }}>
                Запас хода
              </Text>
              <Title level={4} style={{ margin: 0, color: "#52c41a" }}>
                {fmt(scooter.technicalSpecs.range)} км
              </Title>
            </Space>
          </Col>
          <Col xs={8} sm={6}>
            <Space orientation="vertical" style={{ alignItems: "center" }}>
              <Text type="secondary" style={{ fontSize: 12 }}>
                Мощность мотора
              </Text>
              <Title level={4} style={{ margin: 0, color: "#fa8c16" }}>
                <BankTwoTone style={{ fontSize: 14, marginRight: 4 }} />
                {fmt(scooter.technicalSpecs.motorPower)} Вт
              </Title>
            </Space>
          </Col>
        </Row>
      </div>

      {/* Технические характеристики сеткой */}
      <Row gutter={[8, 8]}>
        <Col xs={12} sm={6}>
          <Text type="secondary" style={{ fontSize: 12, display: "block" }}>
            Вес
          </Text>
          <Text strong>{fmt(scooter.technicalSpecs.weight)} кг</Text>
        </Col>
        <Col xs={12} sm={6}>
          <Text type="secondary" style={{ fontSize: 12, display: "block" }}>
            Размер колёс
          </Text>
          <Text strong>{fmt(scooter.technicalSpecs.wheelSize)}"</Text>
        </Col>
        <Col xs={12} sm={6}>
          <Text type="secondary" style={{ fontSize: 12, display: "block" }}>
            Нагрузка
          </Text>
          <Text strong>{fmt(scooter.technicalSpecs.loadLimit)} кг</Text>
        </Col>
        <Col xs={12} sm={6}>
          <Text type="secondary" style={{ fontSize: 12, display: "block" }}>
            Ёмкость АКБ
          </Text>
          <Text strong>{fmt(scooter.technicalSpecs.batteryCapacity)} мАч</Text>
        </Col>
        <Col xs={12} sm={6}>
          <Text type="secondary" style={{ fontSize: 12, display: "block" }}>
            Время зарядки
          </Text>
          <Text strong>{fmt(scooter.technicalSpecs.chargingTime)} ч</Text>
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
        <Text type="secondary" style={{ fontSize: 12 }}>
          <BankTwoTone style={{ marginRight: 4 }} />
          Координаты: {scooter.coordinates.join(", ")}
        </Text>
      </div>

      {/* Пользователь, который едет сейчас */}
      <div
        style={{
          marginTop: 16,
          borderTop: "1px dashed #d9d9d9",
          paddingTop: 12,
        }}
      >
        <Text
          type="secondary"
          style={{ fontSize: 12, display: "block", marginBottom: 8 }}
        >
          Кто едет сейчас
        </Text>
        {!isAvailable && !user && isUserLoading && (
          <Text type="secondary" style={{ fontSize: 13 }}>
            Загружаю данные пользователя…
          </Text>
        )}
        {isAvailable && (
          <Space size={8} align="center">
            <Avatar
              size="small"
              icon={<UserOutlined />}
              style={{ backgroundColor: "#d9d9d9" }}
            />
            <Text type="secondary" style={{ fontSize: 13 }}>
              Самокат свободен — прокат ещё не оформлен
            </Text>
          </Space>
        )}
        {user && (
          <Space size={8} align="center">
            <Avatar
              size="small"
              src={user.avatarUrl}
              icon={<UserOutlined />}
              style={{ backgroundColor: "#1890ff" }}
            >
              {user.fullName.charAt(0)}
            </Avatar>
            <Text style={{ fontSize: 13 }}>
              <Text strong>{user.fullName}</Text>
              <Text type="secondary" style={{ marginLeft: 8 }}>
                {user.phone}
              </Text>
            </Text>
            <Tag color="blue">в аренде</Tag>
          </Space>
        )}
      </div>

      <div
        style={{
          marginTop: 16,
          borderTop: "1px dashed #d9d9d9",
          paddingTop: 12,
        }}
      >
        <Space orientation="horizontal">
          <Button
            color="default"
            variant="solid"
            disabled={isLoading}
            onClick={() => {
              toast.warning(
                `На скутере #${scooter.id} операция ${scooter.isBlock ? "unblock" : "block"} выполняется`,
              );
              updateSkooterHandler("isBlock", !scooter.isBlock);
            }}
          >
            {scooter.isBlock && "unblock"}
            {!scooter.isBlock && "block"}
          </Button>
          <Button
            color="danger"
            variant="solid"
            disabled={isLoading}
            onClick={() => {
              toast.warning(
                `На скутере #${scooter.id} операция stop выполняется`,
              );
              updateSkooterHandler("isActive", false);
            }}
          >
            stop
          </Button>
          <Button
            color="lime"
            variant="solid"
            disabled={isLoading}
            onClick={() => {
              toast.warning(
                `На скутере #${scooter.id} операция start выполняется`,
              );
              updateSkooterHandler("isActive", true);
            }}
          >
            start
          </Button>
        </Space>
      </div>
      {scooter.isBlock && "заблокировано"}
      {!scooter.isBlock && "не заблокировано"}
      {scooter.isActive && "  старт"}
      {!scooter.isActive && "  стоп"}
    </Card>
  );
};

export default ScooterCard;
